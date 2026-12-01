import { LEAGUE_BY_ID } from './leagues.mjs';

const FLASHSCORE_IMAGE_BASE = 'https://static.flashscore.com/res/image/data/';

const CACHE_TTL_MS = 5 * 60 * 1000;
const leagueCache = new Map();
const leagueInFlight = new Map();
const h2hCache = new Map();
const h2hInFlight = new Map();

const DEFAULT_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
  Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
  'Accept-Language': 'en-US,en;q=0.9',
};

/**
 * Extract the raw feed string from a Flashscore initialFeeds script block.
 */
function extractFeedBlock(html, feedNames) {
  for (const name of feedNames) {
    const patterns = [
      `initialFeeds['${name}']`,
      `initialFeeds["${name}"]`,
    ];
    for (const marker of patterns) {
      const idx = html.indexOf(marker);
      if (idx === -1) continue;
      const dataStart = html.indexOf('data:', idx);
      if (dataStart === -1) continue;
      const tickStart = html.indexOf('`', dataStart);
      if (tickStart === -1) continue;
      const tickEnd = html.indexOf('`', tickStart + 1);
      if (tickEnd === -1) continue;
      return html.slice(tickStart + 1, tickEnd);
    }
  }
  return '';
}

/**
 * Parse a Flashscore tilde-delimited feed string into structured match records.
 */
export function parseFlashscoreFeed(rawFeed, leagueMeta) {
  if (!rawFeed) return [];
  const chunks = rawFeed.split('~');
  let currentStage = leagueMeta.name;
  let currentStageCountry = leagueMeta.country;
  const matches = [];

  for (const chunk of chunks) {
    if (!chunk) continue;
    const fields = {};
    for (const part of chunk.split('¬')) {
      const sep = part.indexOf('÷');
      if (sep === -1) continue;
      const key = part.slice(0, sep);
      const val = part.slice(sep + 1);
      fields[key] = val;
    }

    if (fields.ZA) {
      currentStage = fields.ZA;
      currentStageCountry = fields.ZY || leagueMeta.country;
      continue;
    }

    if (!fields.AA) continue;

    const timestamp = Number(fields.AD);
    if (!Number.isFinite(timestamp) || timestamp <= 0) continue;

    const homeGoals =
      fields.AG !== undefined && fields.AG !== '' ? Number(fields.AG) : null;
    const awayGoals =
      fields.AH !== undefined && fields.AH !== '' ? Number(fields.AH) : null;
    const homeHtGoals =
      fields.BC !== undefined && fields.BC !== '' ? Number(fields.BC) : null;
    const awayHtGoals =
      fields.BD !== undefined && fields.BD !== '' ? Number(fields.BD) : null;

    const eventId = fields.AA;
    matches.push({
      eventId,
      leagueId: leagueMeta.id,
      leagueName: leagueMeta.name,
      leagueShort: leagueMeta.shortName,
      leagueFlag: leagueMeta.flag,
      leagueAccent: leagueMeta.accent,
      isUefa: Boolean(leagueMeta.isUefa),
      stage: currentStage,
      country: currentStageCountry,
      round: fields.ER || '',
      kickoffTs: timestamp * 1000,
      kickoffIso: new Date(timestamp * 1000).toISOString(),
      statusCode: fields.AB || '1',
      isQualification: /qualif/i.test(currentStage),
      home: {
        id: fields.PX || fields.JA || fields.AE,
        participantId: fields.JA || '',
        name: fields.AE || fields.FH || 'Home',
        shortName: fields.WM || (fields.AE || '').slice(0, 3).toUpperCase(),
        logo: fields.OA ? `${FLASHSCORE_IMAGE_BASE}${fields.OA}` : null,
      },
      away: {
        id: fields.PY || fields.JB || fields.AF,
        participantId: fields.JB || '',
        name: fields.AF || fields.FK || 'Away',
        shortName: fields.WN || (fields.AF || '').slice(0, 3).toUpperCase(),
        logo: fields.OB ? `${FLASHSCORE_IMAGE_BASE}${fields.OB}` : null,
      },
      score:
        homeGoals !== null && awayGoals !== null
          ? {
              home: homeGoals,
              away: awayGoals,
              homeHt: homeHtGoals,
              awayHt: awayHtGoals,
            }
          : null,
      flashscoreMatchUrl: `https://www.flashscore.com/match/${eventId}/#/match-summary`,
    });
  }

  return matches;
}

/**
 * Fetch and parse fixtures + results for a single league (cached).
 */
export async function fetchLeagueData(leagueId, { forceRefresh = false } = {}) {
  const league = LEAGUE_BY_ID.get(leagueId);
  if (!league) {
    throw new Error(`Unknown league: ${leagueId}`);
  }

  const cached = leagueCache.get(leagueId);
  if (!forceRefresh && cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    return cached.data;
  }

  if (!forceRefresh && leagueInFlight.has(leagueId)) {
    return leagueInFlight.get(leagueId);
  }

  const promise = (async () => {
    const res = await fetch(league.fixturesUrl, { headers: DEFAULT_HEADERS });
    if (!res.ok) {
      throw new Error(`Flashscore returned ${res.status} for ${league.name}`);
    }
    const html = await res.text();
    const rawFixtures = extractFeedBlock(html, ['fixtures', 'summary-fixtures']);
    const rawResults = extractFeedBlock(html, ['results', 'summary-results']);

    const fixtures = parseFlashscoreFeed(rawFixtures, league)
      .filter((m) => m.statusCode === '1' || m.statusCode === '2')
      .sort((a, b) => a.kickoffTs - b.kickoffTs);

    const results = parseFlashscoreFeed(rawResults, league)
      .filter((m) => m.score !== null && m.statusCode === '3')
      .sort((a, b) => b.kickoffTs - a.kickoffTs);

    const data = {
      league,
      fixtures,
      results,
      fetchedAt: Date.now(),
    };

    leagueCache.set(leagueId, { fetchedAt: Date.now(), data });
    return data;
  })();

  leagueInFlight.set(leagueId, promise);
  try {
    return await promise;
  } finally {
    leagueInFlight.delete(leagueId);
  }
}

function parseH2HBlockMatches(blockText, limit = 10) {
  const matches = [];
  const chunks = blockText.split('~KC÷').slice(1);
  for (const chunk of chunks) {
    if (matches.length >= limit) break;
    const body = chunk.split('~')[0];
    const fields = {};
    for (const part of (`KC÷${body}`).split('¬')) {
      const sep = part.indexOf('÷');
      if (sep === -1) continue;
      fields[part.slice(0, sep)] = part.slice(sep + 1);
    }

    const ts = Number(fields.KC);
    if (!Number.isFinite(ts) || ts <= 0) continue;

    const homeGoals =
      fields.KU !== undefined && fields.KU !== '' ? Number(fields.KU) : null;
    const awayGoals =
      fields.KT !== undefined && fields.KT !== '' ? Number(fields.KT) : null;
    if (homeGoals === null || awayGoals === null) continue;

    const rawHome = fields.FH || (fields.KJ || '').replace(/^\*/, '');
    const rawAway = fields.FK || (fields.KK || '').replace(/^\*/, '');
    const homeStarred = (fields.KJ || '').startsWith('*');
    const awayStarred = (fields.KK || '').startsWith('*');

    matches.push({
      eventId: fields.KP || '',
      kickoffTs: ts * 1000,
      kickoffIso: new Date(ts * 1000).toISOString(),
      competition: fields.KF || '',
      country: fields.KH || '',
      leagueShort: fields.KI || '',
      homeName: rawHome || 'Home',
      awayName: rawAway || 'Away',
      homeLogo: fields.EC ? `${FLASHSCORE_IMAGE_BASE}${fields.EC}` : null,
      awayLogo: fields.ED ? `${FLASHSCORE_IMAGE_BASE}${fields.ED}` : null,
      homeGoals,
      awayGoals,
      result: (fields.WIS || '').toUpperCase(),
      venue: fields.KS || '',
      focusSide: homeStarred ? 'home' : awayStarred ? 'away' : '',
    });
  }
  return matches;
}

/**
 * Parse Flashscore H2H feed (`df_hh_1_<eventId>`) into overall/venue recent matches and H2H.
 */
export function parseH2HFeed(rawFeed) {
  const empty = {
    overall: { homeLast: [], awayLast: [], h2h: [] },
    venue: { homeLast: [], awayLast: [], h2h: [] },
  };
  if (!rawFeed || rawFeed.length < 10) return empty;

  const sections = rawFeed.split('~KA÷').slice(1);
  sections.forEach((sec, secIdx) => {
    const blocks = sec.split('~KB÷').slice(1);
    const nonH2hBlocks = [];
    let h2hMatches = [];

    for (const block of blocks) {
      const title = (block.split('¬')[0] || '').trim();
      const parsed = parseH2HBlockMatches(block, 10);
      if (/head-to-head/i.test(title)) {
        if (h2hMatches.length === 0) h2hMatches = parsed;
      } else {
        nonH2hBlocks.push(parsed);
      }
    }

    if (secIdx === 0) {
      empty.overall.homeLast = nonH2hBlocks[0] || [];
      empty.overall.awayLast = nonH2hBlocks[1] || [];
      empty.overall.h2h = h2hMatches;
    } else if (secIdx === 1) {
      empty.venue.homeLast = nonH2hBlocks[0] || [];
      if (h2hMatches.length > 0) empty.venue.h2h = h2hMatches;
    } else if (secIdx === 2) {
      empty.venue.awayLast = nonH2hBlocks[0] || [];
    }
  });

  return empty;
}

/**
 * Fetch Flashscore H2H and recent matches across all competitions for an eventId (cached).
 */
export async function fetchMatchH2H(eventId, { forceRefresh = false } = {}) {
  const cached = h2hCache.get(eventId);
  if (!forceRefresh && cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    return cached.data;
  }

  if (!forceRefresh && h2hInFlight.has(eventId)) {
    return h2hInFlight.get(eventId);
  }

  const promise = (async () => {
    try {
      const url = `https://local-global.flashscore.ninja/2/x/feed/df_hh_1_${encodeURIComponent(eventId)}`;
      const res = await fetch(url, {
        headers: {
          'x-fsign': 'SW9D1eZo',
          'User-Agent': DEFAULT_HEADERS['User-Agent'],
          Referer: 'https://www.flashscore.com/',
        },
      });
      if (!res.ok) {
        return parseH2HFeed('');
      }
      const raw = await res.text();
      const parsed = parseH2HFeed(raw);
      h2hCache.set(eventId, { fetchedAt: Date.now(), data: parsed });
      return parsed;
    } catch {
      return parseH2HFeed('');
    }
  })();

  h2hInFlight.set(eventId, promise);
  try {
    return await promise;
  } finally {
    h2hInFlight.delete(eventId);
  }
}
