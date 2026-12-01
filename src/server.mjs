import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LEAGUES, LEAGUE_BY_ID } from './leagues.mjs';
import { fetchLeagueData, fetchMatchH2H } from './flashscore.mjs';
import {
  buildLeagueStats,
  predictFixture,
  buildMultiAccumulator,
} from './analytics.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, '..', 'public');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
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
 * days = 0 -> end of today; days = 1..4 -> end of today + N days; 'all' -> Infinity.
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
 * Compute fixtures + statistical predictions for one or all leagues.
 */
async function getFixturesWithPredictions({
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

  // Compute competitions that have >= 1 match in the next 7 days when all leagues were inspected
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

async function handleApi(req, res, urlObj) {
  const { pathname, searchParams } = urlObj;

  if (pathname === '/api/health' && req.method === 'GET') {
    return sendJson(res, 200, { ok: true, time: new Date().toISOString() });
  }

  if (pathname === '/api/leagues' && req.method === 'GET') {
    return sendJson(res, 200, { leagues: LEAGUES });
  }

  if (pathname === '/api/fixtures' && req.method === 'GET') {
    const league = searchParams.get('league') || 'all';
    const days = searchParams.get('days') ?? '2';
    const forceRefresh = searchParams.get('refresh') === '1';

    const result = await getFixturesWithPredictions({
      leagueId: league,
      days,
      forceRefresh,
    });

    return sendJson(res, 200, result);
  }

  if (pathname === '/api/accumulator' && req.method === 'GET') {
    const league = searchParams.get('league') || 'all';
    const days = searchParams.get('days') ?? '2';
    const count = Number(searchParams.get('count') || 5);
    const risk = searchParams.get('risk') || 'medium';
    const seedOffset = Math.max(0, Number(searchParams.get('seed') || 0));
    const forceRefresh = searchParams.get('refresh') === '1';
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

    return sendJson(res, 200, {
      accumulator,
      fixtures: result.fixtures,
      activeLeagues: result.activeLeagues,
      errors: result.errors,
      fetchedAt: result.fetchedAt,
    });
  }

  if (pathname.startsWith('/api/match/') && req.method === 'GET') {
    const eventId = decodeURIComponent(pathname.slice('/api/match/'.length));
    const leagueId = searchParams.get('leagueId') || 'all';
    const forceRefresh = searchParams.get('refresh') === '1';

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

    return sendJson(res, 200, {
      eventId,
      fixture: matchedFixture,
      h2h,
      standings,
      leagueMeta,
      domesticStandings,
    });
  }

  return sendJson(res, 404, { error: 'API endpoint not found' });
}

async function handleStatic(res, pathname) {
  const relPath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const fullPath = path.resolve(PUBLIC_DIR, relPath);
  if (!fullPath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  try {
    const stat = await fs.stat(fullPath);
    if (!stat.isFile()) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = path.extname(fullPath);
    const content = await fs.readFile(fullPath);
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
    });
    res.end(content);
  } catch {
    res.writeHead(404);
    res.end('Not found');
  }
}

export function createServer() {
  return http.createServer(async (req, res) => {
    try {
      const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
      if (urlObj.pathname.startsWith('/api/')) {
        await handleApi(req, res, urlObj);
      } else {
        await handleStatic(res, urlObj.pathname);
      }
    } catch (err) {
      console.error('Server error:', err);
      if (!res.headersSent) {
        sendJson(res, 500, { error: err.message || 'Internal Server Error' });
      } else {
        res.end();
      }
    }
  });
}

const isMain =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const port = Number(process.env.PORT) || 3000;
  const server = createServer();
  server.listen(port, '127.0.0.1', () => {
    console.log(`PitchEdge Accumulator Hub running at http://127.0.0.1:${port}`);
  });
}
