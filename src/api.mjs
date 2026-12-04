import { LEAGUES, LEAGUE_BY_ID } from './leagues.mjs';
import { fetchLeagueData, fetchMatchH2H, fetchEventOdds, fetchBatchOdds } from './flashscore.mjs';
import {
  buildLeagueStats,
  predictFixture,
  buildMultiAccumulator,
  evaluateMarketOutcome,
  computeLeagueTrends,
  computeLeagueBacktest,
  aggregateBacktestReports,
  computeDailyHighlights,
  computeTeamLastMatchMap,
  computeFixtureContextTags,
} from './analytics.mjs';

const BACKTEST_TTL_MS = 5 * 60 * 1000;
let cachedBacktest = null;

export function sendJson(res, status, payload, cacheControl = 'no-store') {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': cacheControl,
  });
  res.end(body);
}

async function mapWithConcurrency(items, concurrency, fn) {
  const results = new Array(items.length);
  let index = 0;
  async function worker() {
    while (index < items.length) {
      const i = index++;
      try {
        results[i] = { status: 'fulfilled', value: await fn(items[i]) };
      } catch (err) {
        results[i] = { status: 'rejected', reason: err };
      }
    }
  }
  await Promise.all(
    Array.from({ length: Math.min(concurrency, items.length) }, () => worker()),
  );
  return results;
}

/**
 * Load all domestic leagues and build a global team strength pool for UEFA and Cup cross-referencing.
 */
async function buildDomesticPool(forceRefresh = false) {
  const domesticLeagues = LEAGUES.filter((l) => l.isDomesticLeague);
  const settled = await mapWithConcurrency(
    domesticLeagues,
    8,
    (l) => fetchLeagueData(l.id, { forceRefresh }),
  );
  const pool = new Map();
  const statsByLeague = new Map();

  for (const item of settled) {
    if (item.status !== 'fulfilled') continue;
    const data = item.value;
    const stats = buildLeagueStats(data.results);
    statsByLeague.set(data.league.id, { data, stats });
    for (const [teamId, teamObj] of stats.teams.entries()) {
      pool.set(teamId, teamObj);
    }
  }
  return { pool, statsByLeague };
}

function formatStandingsRows(standings) {
  return standings.map((t) => ({
    rank: t.rank,
    id: t.id,
    name: t.name,
    shortName: t.shortName,
    logo: t.logo,
    overall: t.overall,
    home: t.home,
    away: t.away,
    form: t.form.slice(0, 5),
  }));
}

function buildLeagueStandingsPayload(entry) {
  return {
    leagueMeta: {
      ...entry.data.league,
      matchCount: entry.stats.matchCount,
      leagueAvgHomeGoals: entry.stats.leagueAvgHomeGoals,
      leagueAvgAwayGoals: entry.stats.leagueAvgAwayGoals,
      trends: computeLeagueTrends(entry.data.results),
    },
    standings: formatStandingsRows(entry.stats.standings),
  };
}

/**
 * Compute end timestamp for calendar day window:
 * days = 0 -> end of today; days = 1..7 -> end of today + N days; 'all' -> Infinity.
 */
function getWindowBounds(daysParam) {
  const now = new Date();
  const minTs = now.getTime() - 30 * 60 * 1000;
  if (daysParam === 'all') {
    return { minTs, maxTs: Infinity };
  }
  const dNum = Math.max(0, Math.min(7, Number(daysParam)));
  const safeDays = Number.isFinite(dNum) ? dNum : 2;
  const endOfDay = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + safeDays,
    23,
    59,
    59,
    999,
  ).getTime();
  return { minTs, maxTs: endOfDay };
}

/**
 * Compute fixtures + statistical predictions for one, multiple, or all competitions.
 */
export async function getFixturesWithPredictions({
  leagueId = 'all',
  days = '2',
  forceRefresh = false,
}) {
  let targetLeagues = null;
  if (!leagueId || leagueId === 'all') {
    targetLeagues = LEAGUES;
  } else {
    const requestedIds = leagueId
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const matched = requestedIds.map((id) => LEAGUE_BY_ID.get(id)).filter(Boolean);
    if (matched.length > 0) {
      targetLeagues = matched;
    }
  }

  if (!targetLeagues) {
    throw new Error(`Unknown league id: ${leagueId}`);
  }

  const needsDomesticPool =
    targetLeagues.length === LEAGUES.length ||
    targetLeagues.some((l) => l.isUefa || l.isCup);

  let domesticPool = null;
  const leagueEntries = new Map();

  if (needsDomesticPool) {
    const { pool, statsByLeague } = await buildDomesticPool(forceRefresh);
    domesticPool = pool;
    for (const [id, val] of statsByLeague.entries()) {
      leagueEntries.set(id, val);
    }
  }

  const missingLeagues = targetLeagues.filter((l) => !leagueEntries.has(l.id));
  if (missingLeagues.length > 0) {
    const settled = await mapWithConcurrency(
      missingLeagues,
      8,
      (l) => fetchLeagueData(l.id, { forceRefresh }),
    );
    for (const item of settled) {
      if (item.status !== 'fulfilled') continue;
      const data = item.value;
      const stats = buildLeagueStats(data.results);
      leagueEntries.set(data.league.id, { data, stats });
    }
  }

  const { minTs, maxTs } = getWindowBounds(days);
  const { minTs: min7d, maxTs: max7d } = getWindowBounds(7);
  const lastMatchMap = computeTeamLastMatchMap(
    [...leagueEntries.values()].map((e) => e.data.results),
  );
  const allFixtures = [];
  const errors = [];

  for (const league of targetLeagues) {
    const entry = leagueEntries.get(league.id);
    if (!entry) {
      errors.push({ leagueId: league.id, error: 'Failed to load Flashscore feed' });
      continue;
    }

    const { data, stats } = entry;
    for (const fixture of data.fixtures) {
      if (fixture.kickoffTs < minTs || fixture.kickoffTs > maxTs) continue;
      const prediction = predictFixture(
        fixture,
        stats,
        league.isUefa || league.isCup ? domesticPool : null,
        { lastMatchMap },
      );
      const enrichedPred = {
        xgHome: prediction.xgHome,
        xgAway: prediction.xgAway,
        xgTotal: prediction.xgTotal,
        htXgHome: prediction.htXgHome,
        htXgAway: prediction.htXgAway,
        topScores: prediction.topScores,
        probs: prediction.probs,
        sampleQuality: prediction.sampleQuality,
        restDays: prediction.restDays,
        homeForm: prediction.homeStats?.form?.slice(0, 5) || [],
        awayForm: prediction.awayStats?.form?.slice(0, 5) || [],
        homeSummary: prediction.homeStats
          ? {
              rank: prediction.homeStats.rank,
              overall: prediction.homeStats.overall,
              home: prediction.homeStats.home,
            }
          : null,
        awaySummary: prediction.awayStats
          ? {
              rank: prediction.awayStats.rank,
              overall: prediction.awayStats.overall,
              away: prediction.awayStats.away,
            }
          : null,
      };
      enrichedPred.contextTags = computeFixtureContextTags({
        ...fixture,
        prediction: enrichedPred,
      });

      allFixtures.push({
        ...fixture,
        isCup: Boolean(league.isCup),
        isInternational: Boolean(league.isInternational),
        prediction: enrichedPred,
      });
    }
  }

  allFixtures.sort((a, b) => a.kickoffTs - b.kickoffTs);

  let standings = null;
  let leagueMeta = null;
  let backtest = null;
  if (targetLeagues.length === 1 && leagueEntries.has(targetLeagues[0].id)) {
    const entry = leagueEntries.get(targetLeagues[0].id);
    const built = buildLeagueStandingsPayload(entry);
    standings = built.standings;
    leagueMeta = built.leagueMeta;
    backtest = computeLeagueBacktest(entry.data.results);
  }

  let activeLeagues = null;
  if (!leagueId || leagueId === 'all') {
    activeLeagues = [];
    for (const league of LEAGUES) {
      const entry = leagueEntries.get(league.id);
      if (!entry) continue;
      const count7d = entry.data.fixtures.filter(
        (f) => f.kickoffTs >= min7d && f.kickoffTs <= max7d,
      ).length;
      if (count7d > 0) {
        activeLeagues.push({ ...league, count7d });
      }
    }
  }

  return {
    fixtures: allFixtures,
    highlights: computeDailyHighlights(allFixtures),
    standings,
    leagueMeta,
    backtest,
    activeLeagues,
    errors,
    fetchedAt: Date.now(),
  };
}

async function getGlobalBacktestReport(forceRefresh = false) {
  if (
    !forceRefresh &&
    cachedBacktest &&
    Date.now() - cachedBacktest.generatedAt < BACKTEST_TTL_MS
  ) {
    return cachedBacktest;
  }

  const { statsByLeague } = await buildDomesticPool(forceRefresh);
  const perLeague = [];
  const rawReports = [];

  for (const [, entry] of statsByLeague.entries()) {
    const league = entry.data.league;
    const results = entry.data.results || [];
    const backtest = computeLeagueBacktest(results);
    const trends = computeLeagueTrends(results);
    rawReports.push(backtest);
    if (backtest.evaluatedMatches > 0 || trends.matchCount > 0) {
      perLeague.push({
        league,
        trends,
        backtest,
      });
    }
  }

  const summary = aggregateBacktestReports(rawReports);
  cachedBacktest = {
    summary,
    leagues: perLeague,
    generatedAt: Date.now(),
  };
  return cachedBacktest;
}

async function getTeamProfilePayload(teamId, leagueId, forceRefresh = false) {
  const { pool, statsByLeague } = await buildDomesticPool(forceRefresh);
  const extraIds = LEAGUES.filter((l) => l.isUefa).map((l) => l.id);
  if (leagueId && LEAGUE_BY_ID.has(leagueId) && !statsByLeague.has(leagueId)) {
    extraIds.push(leagueId);
  }
  const uniqueExtra = [...new Set(extraIds)];
  const extraSettled = await mapWithConcurrency(uniqueExtra, 6, (id) =>
    fetchLeagueData(id, { forceRefresh }),
  );

  const allEntries = new Map(statsByLeague);
  for (const item of extraSettled) {
    if (item.status !== 'fulfilled') continue;
    const data = item.value;
    const stats = buildLeagueStats(data.results);
    allEntries.set(data.league.id, { data, stats });
  }

  let primaryEntry = null;
  let primaryTeam = null;
  if (leagueId && allEntries.has(leagueId)) {
    const e = allEntries.get(leagueId);
    if (e.stats.teams.has(teamId)) {
      primaryEntry = e;
      primaryTeam = e.stats.teams.get(teamId);
    }
  }
  if (!primaryTeam) {
    for (const [, entry] of statsByLeague.entries()) {
      if (entry.stats.teams.has(teamId)) {
        primaryEntry = entry;
        primaryTeam = entry.stats.teams.get(teamId);
        break;
      }
    }
  }
  if (!primaryTeam) {
    for (const [, entry] of allEntries.entries()) {
      if (entry.stats.teams.has(teamId)) {
        primaryEntry = entry;
        primaryTeam = entry.stats.teams.get(teamId);
        break;
      }
    }
  }
  if (!primaryTeam || !primaryEntry) {
    return null;
  }

  const nowMin = Date.now() - 30 * 60 * 1000;
  const recentMatches = [];
  const upcomingFixtures = [];
  const seenRecent = new Set();
  const seenUpcoming = new Set();

  for (const [, entry] of allEntries.entries()) {
    const { data, stats } = entry;
    for (const m of data.results || []) {
      if (!m.score) continue;
      if (m.home.id !== teamId && m.away.id !== teamId) continue;
      if (seenRecent.has(m.eventId)) continue;
      seenRecent.add(m.eventId);
      recentMatches.push(m);
    }
    for (const fx of data.fixtures || []) {
      if (fx.kickoffTs < nowMin) continue;
      if (fx.home.id !== teamId && fx.away.id !== teamId) continue;
      if (seenUpcoming.has(fx.eventId)) continue;
      seenUpcoming.add(fx.eventId);
      const prediction = predictFixture(
        fx,
        stats,
        data.league.isUefa || data.league.isCup ? pool : null,
      );
      upcomingFixtures.push({
        ...fx,
        prediction: {
          xgHome: prediction.xgHome,
          xgAway: prediction.xgAway,
          xgTotal: prediction.xgTotal,
          topScores: prediction.topScores,
          probs: prediction.probs,
          sampleQuality: prediction.sampleQuality,
          homeForm: prediction.homeStats?.form?.slice(0, 5) || [],
          awayForm: prediction.awayStats?.form?.slice(0, 5) || [],
        },
      });
    }
  }

  recentMatches.sort((a, b) => b.kickoffTs - a.kickoffTs);
  upcomingFixtures.sort((a, b) => a.kickoffTs - b.kickoffTs);

  // Team HT/FT tendencies from finished matches
  let htCount = 0;
  let htScored = 0;
  let htConceded = 0;
  let htLeading = 0;
  let htDraw = 0;
  let htTrailing = 0;
  for (const m of recentMatches) {
    if (!Number.isFinite(m.score?.homeHt) || !Number.isFinite(m.score?.awayHt)) continue;
    htCount += 1;
    const isHome = m.home.id === teamId;
    const gfHt = isHome ? m.score.homeHt : m.score.awayHt;
    const gaHt = isHome ? m.score.awayHt : m.score.homeHt;
    if (gfHt > 0) htScored += 1;
    if (gaHt > 0) htConceded += 1;
    if (gfHt > gaHt) htLeading += 1;
    else if (gfHt === gaHt) htDraw += 1;
    else htTrailing += 1;
  }

  const pct = (v) => (htCount ? Math.round((v / htCount) * 100) : 0);

  return {
    team: {
      id: primaryTeam.id,
      name: primaryTeam.name,
      shortName: primaryTeam.shortName,
      logo: primaryTeam.logo,
      rank: primaryTeam.rank,
      overall: primaryTeam.overall,
      home: primaryTeam.home,
      away: primaryTeam.away,
      form: primaryTeam.form.slice(0, 6),
      ratings: primaryTeam.ratings,
    },
    leagueMeta: {
      ...primaryEntry.data.league,
      matchCount: primaryEntry.stats.matchCount,
      leagueAvgHomeGoals: primaryEntry.stats.leagueAvgHomeGoals,
      leagueAvgAwayGoals: primaryEntry.stats.leagueAvgAwayGoals,
    },
    htStats: {
      htCount,
      htScoredPct: pct(htScored),
      htConcededPct: pct(htConceded),
      htLeadingPct: pct(htLeading),
      htDrawPct: pct(htDraw),
      htTrailingPct: pct(htTrailing),
    },
    recentMatches: recentMatches.slice(0, 12),
    upcomingFixtures,
  };
}

/**
 * Shared REST API router for both the local HTTP server and Vercel Serverless Functions.
 */
export async function handleApi(req, res, urlObj, { cdnCache = false } = {}) {
  const { pathname, searchParams } = urlObj;
  const forceRefresh = searchParams.get('refresh') === '1';

  const getCacheHeader = (maxAgeSec) =>
    cdnCache && !forceRefresh
      ? `public, s-maxage=${maxAgeSec}, stale-while-revalidate=120`
      : 'no-store';

  if (pathname === '/api/health' && req.method === 'GET') {
    return sendJson(res, 200, { ok: true, time: new Date().toISOString() }, 'no-store');
  }

  if (pathname === '/api/leagues' && req.method === 'GET') {
    return sendJson(res, 200, { leagues: LEAGUES }, getCacheHeader(3600));
  }

  if (pathname === '/api/fixtures' && req.method === 'GET') {
    const league = searchParams.get('league') || 'all';
    const days = searchParams.get('days') ?? '2';

    const result = await getFixturesWithPredictions({
      leagueId: league,
      days,
      forceRefresh,
    });

    return sendJson(res, 200, result, getCacheHeader(300));
  }

  if (pathname === '/api/accumulator' && req.method === 'GET') {
    const league = searchParams.get('league') || 'all';
    const days = searchParams.get('days') ?? '2';
    const count = Number(searchParams.get('count') || 5);
    const risk = searchParams.get('risk') || 'medium';
    const targetMode = searchParams.get('targetMode') || 'count';
    const targetOdd = Number(searchParams.get('targetOdd') || 4.0);
    const seedOffset = Math.max(0, Number(searchParams.get('seed') || 0));
    const marketFocus = searchParams.get('marketFocus') || 'all';
    const minQuality = searchParams.get('minQuality') || 'all';
    const staggered = searchParams.get('staggered') === '1';
    const maxPerLeague = Number(searchParams.get('maxPerLeague') || 0) || null;
    const excludeCupsIntl = searchParams.get('excludeCupsIntl') === '1';
    const withOdds = searchParams.get('withOdds') === '1';
    const oddsRegion = searchParams.get('oddsRegion') === 'global' ? 'global' : 'pt';
    const minEdgeRaw = searchParams.get('minEdgePct');
    const minEdgePct = minEdgeRaw !== null && minEdgeRaw !== '' ? Number(minEdgeRaw) : null;
    const blendWeight = searchParams.get('blendWeight') !== null ? Number(searchParams.get('blendWeight')) : 0.35;

    const splitCsv = (str) =>
      (str || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    const excludeEventIds = splitCsv(searchParams.get('exclude'));
    const excludeTeamIds = splitCsv(searchParams.get('excludeTeams'));
    const excludeLeagueIds = splitCsv(searchParams.get('excludeLeagues'));
    const allowedBookmakerIds = splitCsv(searchParams.get('bookmakers'));

    const result = await getFixturesWithPredictions({
      leagueId: league,
      days,
      forceRefresh,
    });

    if (withOdds && result.fixtures.length > 0) {
      const oddsCandidates = result.fixtures
        .filter((fx) => !excludeCupsIntl || (!fx.isCup && !fx.isInternational))
        .slice(0, 28);
      const oddsMap = await fetchBatchOdds(oddsCandidates, {
        concurrency: 6,
        forceRefresh,
        region: oddsRegion,
        allowedBookmakerIds: allowedBookmakerIds.length > 0 ? allowedBookmakerIds : null,
      });
      for (const fx of result.fixtures) {
        const od = oddsMap.get(fx.eventId);
        if (od?.available) {
          fx.odds = od;
        }
      }
    }

    const accumulator = buildMultiAccumulator(result.fixtures, {
      count,
      risk,
      targetMode,
      targetOdd,
      excludeEventIds,
      excludeTeamIds,
      excludeLeagueIds,
      excludeCupsIntl,
      maxPerLeague,
      minEdgePct: Number.isFinite(minEdgePct) ? minEdgePct : null,
      blendWeight: Number.isFinite(blendWeight) ? blendWeight : 0.35,
      seedOffset,
      marketFocus,
      minQuality,
      staggered,
    });

    return sendJson(
      res,
      200,
      {
        accumulator,
        fixtures: result.fixtures,
        highlights: result.highlights,
        activeLeagues: result.activeLeagues,
        errors: result.errors,
        fetchedAt: result.fetchedAt,
      },
      getCacheHeader(300),
    );
  }

  if (pathname === '/api/odds/batch' && req.method === 'GET') {
    const rawEvents = searchParams.get('events') || '';
    const region = searchParams.get('region') === 'global' ? 'global' : 'pt';
    const allowedBookmakerIds = (searchParams.get('bookmakers') || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const items = rawEvents
      .split(',')
      .map((token) => token.trim())
      .filter(Boolean)
      .slice(0, 30)
      .map((token) => {
        const [eventId, homeParticipantId = '', awayParticipantId = ''] = token.split(':');
        return { eventId, homeParticipantId, awayParticipantId };
      })
      .filter((it) => it.eventId);

    const oddsMap = await fetchBatchOdds(items, {
      concurrency: 6,
      forceRefresh,
      region,
      allowedBookmakerIds: allowedBookmakerIds.length > 0 ? allowedBookmakerIds : null,
    });
    const odds = {};
    for (const [id, val] of oddsMap.entries()) {
      odds[id] = val;
    }
    return sendJson(res, 200, { region, odds, fetchedAt: Date.now() }, getCacheHeader(300));
  }

  if (pathname.startsWith('/api/odds/') && req.method === 'GET') {
    const eventId = decodeURIComponent(pathname.slice('/api/odds/'.length));
    const homePid = searchParams.get('homePid') || '';
    const awayPid = searchParams.get('awayPid') || '';
    const region = searchParams.get('region') === 'global' ? 'global' : 'pt';
    const allowedBookmakerIds = (searchParams.get('bookmakers') || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const odds = await fetchEventOdds(eventId, homePid, awayPid, {
      forceRefresh,
      region,
      allowedBookmakerIds: allowedBookmakerIds.length > 0 ? allowedBookmakerIds : null,
    });
    return sendJson(res, 200, { eventId, region, odds }, getCacheHeader(300));
  }

  if (pathname === '/api/backtest' && req.method === 'GET') {
    const report = await getGlobalBacktestReport(forceRefresh);
    return sendJson(res, 200, report, getCacheHeader(300));
  }

  if (pathname.startsWith('/api/team/') && req.method === 'GET') {
    const teamId = decodeURIComponent(pathname.slice('/api/team/'.length));
    const leagueId = searchParams.get('leagueId') || '';
    const profile = await getTeamProfilePayload(teamId, leagueId, forceRefresh);
    if (!profile) {
      return sendJson(res, 404, { error: 'Team not found' }, 'no-store');
    }
    return sendJson(res, 200, profile, getCacheHeader(300));
  }

  if (pathname === '/api/check-results' && req.method === 'GET') {
    const rawItems = searchParams.get('items') || '';
    const parsedItems = rawItems
      .split(',')
      .map((entry) => entry.trim())
      .filter(Boolean)
      .map((entry) => {
        const [eventId, leagueId, key] = entry.split(':').map((s) => decodeURIComponent(s || ''));
        return { eventId, leagueId, key };
      })
      .filter((it) => it.eventId && it.leagueId);

    const leagueIds = [...new Set(parsedItems.map((it) => it.leagueId).filter((id) => LEAGUE_BY_ID.has(id)))];
    const settled = await mapWithConcurrency(leagueIds, 6, (id) =>
      fetchLeagueData(id, { forceRefresh }),
    );
    const byLeague = new Map();
    for (const item of settled) {
      if (item.status === 'fulfilled') {
        byLeague.set(item.value.league.id, item.value);
      }
    }

    const results = parsedItems.map((it) => {
      const data = byLeague.get(it.leagueId);
      const match =
        data?.results?.find((m) => m.eventId === it.eventId) ||
        data?.fixtures?.find((m) => m.eventId === it.eventId);
      if (!match || !match.score) {
        return {
          ...it,
          status: 'pending',
          score: null,
        };
      }
      const outcome = it.key
        ? evaluateMarketOutcome(it.key, match.score.home, match.score.away, {
            homeHt: match.score.homeHt,
            awayHt: match.score.awayHt,
          })
        : null;
      return {
        ...it,
        status: outcome || 'finished',
        score: {
          home: match.score.home,
          away: match.score.away,
          homeHt: match.score.homeHt ?? null,
          awayHt: match.score.awayHt ?? null,
        },
      };
    });

    return sendJson(res, 200, { results, checkedAt: Date.now() }, 'no-store');
  }

  if (pathname.startsWith('/api/match/') && req.method === 'GET') {
    const eventId = decodeURIComponent(pathname.slice('/api/match/'.length));
    const leagueId = searchParams.get('leagueId') || 'all';

    let matchedFixture = null;
    let standings = null;
    let leagueMeta = null;
    const domesticStandings = [];

    if (leagueId && LEAGUE_BY_ID.has(leagueId)) {
      const result = await getFixturesWithPredictions({
        leagueId,
        days: 'all',
        forceRefresh,
      });
      standings = result.standings;
      leagueMeta = result.leagueMeta;
      matchedFixture = result.fixtures.find((f) => f.eventId === eventId) || null;

      const leagueInfo = LEAGUE_BY_ID.get(leagueId);
      if (matchedFixture && (leagueInfo?.isUefa || leagueInfo?.isCup)) {
        const { statsByLeague } = await buildDomesticPool(forceRefresh);
        const seenLeagues = new Set();
        for (const [, entry] of statsByLeague.entries()) {
          const hasHome = entry.stats.teams.has(matchedFixture.home.id);
          const hasAway = entry.stats.teams.has(matchedFixture.away.id);
          if ((hasHome || hasAway) && !seenLeagues.has(entry.data.league.id)) {
            seenLeagues.add(entry.data.league.id);
            domesticStandings.push(buildLeagueStandingsPayload(entry));
          }
        }
      }
    }

    const h2h = await fetchMatchH2H(eventId, { forceRefresh });

    return sendJson(
      res,
      200,
      {
        eventId,
        fixture: matchedFixture,
        h2h,
        standings,
        leagueMeta,
        domesticStandings,
      },
      getCacheHeader(300),
    );
  }

  return sendJson(res, 404, { error: 'API endpoint not found' }, 'no-store');
}
