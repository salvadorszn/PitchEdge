import { LEAGUES, LEAGUE_BY_ID } from './leagues.mjs';
import { fetchLeagueData, fetchMatchH2H } from './flashscore.mjs';
import {
  buildLeagueStats,
  predictFixture,
  buildMultiAccumulator,
} from './analytics.mjs';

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
      );
      allFixtures.push({
        ...fixture,
        prediction: {
          xgHome: prediction.xgHome,
          xgAway: prediction.xgAway,
          xgTotal: prediction.xgTotal,
          topScores: prediction.topScores,
          probs: prediction.probs,
          sampleQuality: prediction.sampleQuality,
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
        },
      });
    }
  }

  allFixtures.sort((a, b) => a.kickoffTs - b.kickoffTs);

  let standings = null;
  let leagueMeta = null;
  if (targetLeagues.length === 1 && leagueEntries.has(targetLeagues[0].id)) {
    const built = buildLeagueStandingsPayload(leagueEntries.get(targetLeagues[0].id));
    standings = built.standings;
    leagueMeta = built.leagueMeta;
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
    standings,
    leagueMeta,
    activeLeagues,
    errors,
    fetchedAt: Date.now(),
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
    const seedOffset = Math.max(0, Number(searchParams.get('seed') || 0));
    const excludeParam = searchParams.get('exclude') || '';
    const excludeEventIds = excludeParam
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const result = await getFixturesWithPredictions({
      leagueId: league,
      days,
      forceRefresh,
    });

    const accumulator = buildMultiAccumulator(result.fixtures, {
      count,
      risk,
      excludeEventIds,
      seedOffset,
    });

    return sendJson(
      res,
      200,
      {
        accumulator,
        fixtures: result.fixtures,
        activeLeagues: result.activeLeagues,
        errors: result.errors,
        fetchedAt: result.fetchedAt,
      },
      getCacheHeader(300),
    );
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
