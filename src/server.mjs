import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LEAGUES, LEAGUE_BY_ID } from './leagues.mjs';
import {
  fetchLeagueData,
  fetchEventOdds,
  fetchOddsBatch,
  fetchMatchH2H,
} from './flashscore.mjs';
import {
  buildLeagueStats,
  predictFixture,
  evaluateFixtureValue,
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

async function readJsonBody(req) {
  const chunks = [];
  let totalBytes = 0;
  for await (const chunk of req) {
    totalBytes += chunk.length;
    if (totalBytes > 512 * 1024) {
      throw new Error('Request body too large');
    }
    chunks.push(chunk);
  }
  if (chunks.length === 0) return {};
  return JSON.parse(Buffer.concat(chunks).toString('utf-8'));
}

/**
 * Load all domestic leagues and build a global team strength pool for UEFA cross-referencing.
 */
async function buildDomesticPool(forceRefresh = false) {
  const domesticLeagues = LEAGUES.filter((l) => !l.isUefa);
  const settled = await Promise.allSettled(
    domesticLeagues.map((l) => fetchLeagueData(l.id, { forceRefresh })),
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

/**
 * Compute fixtures + predictions for one or all leagues.
 */
async function getFixturesWithPredictions({
  leagueId = 'all',
  days = 7,
  forceRefresh = false,
}) {
  const targetLeagues =
    leagueId === 'all'
      ? LEAGUES
      : LEAGUE_BY_ID.has(leagueId)
        ? [LEAGUE_BY_ID.get(leagueId)]
        : null;

  if (!targetLeagues) {
    throw new Error(`Unknown league id: ${leagueId}`);
  }

  const needsDomesticPool =
    leagueId === 'all' || targetLeagues.some((l) => l.isUefa);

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
    const settled = await Promise.allSettled(
      missingLeagues.map((l) => fetchLeagueData(l.id, { forceRefresh })),
    );
    for (const item of settled) {
      if (item.status !== 'fulfilled') continue;
      const data = item.value;
      const stats = buildLeagueStats(data.results);
      leagueEntries.set(data.league.id, { data, stats });
    }
  }

  const now = Date.now();
  const maxTs =
    days === 'all' ? Infinity : now + Number(days) * 24 * 60 * 60 * 1000;
  const minTs = now - 3 * 60 * 60 * 1000; // include matches kicking off recently / live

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
        league.isUefa ? domesticPool : null,
      );
      allFixtures.push({
        ...fixture,
        prediction: {
          xgHome: prediction.xgHome,
          xgAway: prediction.xgAway,
          xgTotal: prediction.xgTotal,
          topScores: prediction.topScores,
          probs: prediction.probs,
          fairOdds: prediction.fairOdds,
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
        // Keep raw prediction stats only transiently if evaluating odds
        _rawPrediction: prediction,
      });
    }
  }

  allFixtures.sort((a, b) => a.kickoffTs - b.kickoffTs);

  // Build standings when a single league is selected
  let standings = null;
  let leagueMeta = null;
  if (leagueId !== 'all' && leagueEntries.has(leagueId)) {
    const built = buildLeagueStandingsPayload(leagueEntries.get(leagueId));
    standings = built.standings;
    leagueMeta = built.leagueMeta;
  }

  return {
    fixtures: allFixtures,
    standings,
    leagueMeta,
    errors,
    fetchedAt: Date.now(),
  };
}

/**
 * Strip internal helper properties before serializing fixtures to client.
 */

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

/**
 * Build standings + leagueMeta payload for one league entry.
 */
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
function sanitizeFixture(f) {
  const { _rawPrediction, ...rest } = f;
  return rest;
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
    const daysParam = searchParams.get('days') || '7';
    const days = daysParam === 'all' ? 'all' : Math.max(1, Number(daysParam) || 7);
    const forceRefresh = searchParams.get('refresh') === '1';

    const result = await getFixturesWithPredictions({
      leagueId: league,
      days,
      forceRefresh,
    });

    return sendJson(res, 200, {
      fixtures: result.fixtures.map(sanitizeFixture),
      standings: result.standings,
      leagueMeta: result.leagueMeta,
      errors: result.errors,
      fetchedAt: result.fetchedAt,
    });
  }

  if (pathname === '/api/odds/batch' && req.method === 'POST') {
    const body = await readJsonBody(req);
    const items = Array.isArray(body.items) ? body.items.slice(0, 40) : [];
    if (items.length === 0) {
      return sendJson(res, 200, { oddsByEvent: {} });
    }

    const oddsMap = await fetchOddsBatch(
      items.map((it) => ({
        eventId: it.eventId,
        homeParticipantId: it.homeParticipantId || '',
        awayParticipantId: it.awayParticipantId || '',
      })),
      8,
    );

    const oddsByEvent = {};
    for (const it of items) {
      const odds = oddsMap.get(it.eventId);
      if (!odds) continue;

      // Re-run lightweight value evaluation using client-supplied or server-reconstructed probs
      let value = null;
      if (it.probs) {
        const fakePrediction = {
          probs: it.probs,
          homeStats: it.homeSummary || null,
          awayStats: it.awaySummary || null,
        };
        const fakeFixture = {
          home: { name: it.homeName || 'Home', shortName: it.homeShort || 'HOM' },
          away: { name: it.awayName || 'Away', shortName: it.awayShort || 'AWY' },
        };
        value = evaluateFixtureValue(fakeFixture, fakePrediction, odds);
      }

      // Trim full per-bookmaker quotes in batch mode to keep payload super fast
      const compactMarkets = {};
      if (odds.available) {
        compactMarkets['1x2'] = {};
        for (const k of ['1', 'X', '2']) {
          const q = odds.markets['1x2']?.[k];
          if (q) {
            const { quotes, ...summary } = q;
            compactMarkets['1x2'][k] = summary;
          }
        }
        compactMarkets['1x2'].marginPct = odds.markets['1x2']?.marginPct;

        if (odds.markets.btts) {
          compactMarkets.btts = { marginPct: odds.markets.btts.marginPct };
          for (const k of ['yes', 'no']) {
            const q = odds.markets.btts[k];
            if (q) {
              const { quotes, ...summary } = q;
              compactMarkets.btts[k] = summary;
            }
          }
        }

        if (odds.markets.overUnder) {
          compactMarkets.overUnder = {};
          for (const [line, obj] of Object.entries(odds.markets.overUnder)) {
            compactMarkets.overUnder[line] = { marginPct: obj.marginPct };
            for (const side of ['over', 'under']) {
              if (obj[side]) {
                const { quotes, ...summary } = obj[side];
                compactMarkets.overUnder[line][side] = summary;
              }
            }
          }
        }

        if (odds.markets.doubleChance) {
          compactMarkets.doubleChance = {};
          for (const k of ['1X', '12', 'X2']) {
            const q = odds.markets.doubleChance[k];
            if (q) {
              const { quotes, ...summary } = q;
              compactMarkets.doubleChance[k] = summary;
            }
          }
        }

        if (odds.markets.dnb) {
          compactMarkets.dnb = { marginPct: odds.markets.dnb.marginPct };
          for (const k of ['1', '2']) {
            const q = odds.markets.dnb[k];
            if (q) {
              const { quotes, ...summary } = q;
              compactMarkets.dnb[k] = summary;
            }
          }
        }
      }

      oddsByEvent[it.eventId] = {
        available: odds.available,
        bookmakerCount: odds.bookmakerCount,
        markets: compactMarkets,
        value,
      };
    }

    return sendJson(res, 200, { oddsByEvent });
  }

  if (pathname.startsWith('/api/odds/') && req.method === 'GET') {
    const eventId = decodeURIComponent(pathname.slice('/api/odds/'.length));
    const leagueId = searchParams.get('leagueId');
    const forceRefresh = searchParams.get('refresh') === '1';

    let homeParticipantId = searchParams.get('homeParticipantId') || '';
    let awayParticipantId = searchParams.get('awayParticipantId') || '';
    let matchedFixture = null;
    let prediction = null;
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
      matchedFixture = result.fixtures.find((f) => f.eventId === eventId);
      if (matchedFixture) {
        homeParticipantId = matchedFixture.home.participantId;
        awayParticipantId = matchedFixture.away.participantId;
        prediction = matchedFixture._rawPrediction;

        if (LEAGUE_BY_ID.get(leagueId)?.isUefa) {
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
    }

    const [odds, h2h] = await Promise.all([
      fetchEventOdds(
        eventId,
        homeParticipantId,
        awayParticipantId,
        { forceRefresh },
      ),
      fetchMatchH2H(eventId, { forceRefresh }),
    ]);

    const value =
      matchedFixture && prediction
        ? evaluateFixtureValue(matchedFixture, prediction, odds)
        : null;

    return sendJson(res, 200, {
      eventId,
      odds,
      value,
      fixture: matchedFixture ? sanitizeFixture(matchedFixture) : null,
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

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const port = Number(process.env.PORT) || 3000;
  const server = createServer();
  server.listen(port, '127.0.0.1', () => {
    console.log(`PitchEdge Football Betting Hub running at http://127.0.0.1:${port}`);
  });
}
