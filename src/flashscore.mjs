import { LEAGUE_BY_ID } from './leagues.mjs';

const FLASHSCORE_IMAGE_BASE = 'https://static.flashscore.com/res/image/data/';
const FLASHSCORE_ODDS_GRAPHQL = 'https://global.ds.lsapp.eu/odds/pq_graphql';

const CACHE_TTL_MS = 5 * 60 * 1000;
const leagueCache = new Map();
const leagueInFlight = new Map();
const oddsCache = new Map();
const oddsInFlight = new Map();

const DEFAULT_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
  Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
  'Accept-Language': 'en-US,en;q=0.9',
};

const ODDS_HEADERS = {
  'User-Agent': DEFAULT_HEADERS['User-Agent'],
  Origin: 'https://www.flashscore.com',
  Referer: 'https://www.flashscore.com/',
  Accept: 'application/json',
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
      bookmakerIds: fields.MW
        ? fields.MW.split('|').filter(Boolean)
        : [],
      flashscoreMatchUrl: `https://www.flashscore.com/match/${eventId}/#/match-summary`,
      flashscoreOddsUrl: `https://www.flashscore.com/match/${eventId}/#/odds-comparison/1x2-odds/full-time`,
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

/**
 * Summarize a list of bookmaker quotes into best odds, avg odds, opening move.
 */
function summarizeQuotes(quotes) {
  const valid = quotes.filter((q) => Number.isFinite(q.value) && q.value > 1.0);
  if (valid.length === 0) return null;

  let best = valid[0];
  let sumValue = 0;
  let sumOpening = 0;
  let openingCount = 0;

  for (const q of valid) {
    if (q.value > best.value) best = q;
    sumValue += q.value;
    if (Number.isFinite(q.opening) && q.opening > 1.0) {
      sumOpening += q.opening;
      openingCount += 1;
    }
  }

  const avgOdds = sumValue / valid.length;
  const avgOpening = openingCount > 0 ? sumOpening / openingCount : null;
  const movePct =
    avgOpening && avgOpening > 1.0
      ? ((avgOdds - avgOpening) / avgOpening) * 100
      : 0;

  return {
    bestOdds: Number(best.value.toFixed(2)),
    bestBookmaker: best.bookmakerName,
    bestBookmakerId: best.bookmakerId,
    bestOpening: best.opening ? Number(best.opening.toFixed(2)) : null,
    avgOdds: Number(avgOdds.toFixed(2)),
    avgOpening: avgOpening ? Number(avgOpening.toFixed(2)) : null,
    movePct: Number(movePct.toFixed(2)),
    bookmakerCount: valid.length,
    quotes: valid
      .slice()
      .sort((a, b) => b.value - a.value)
      .map((q) => ({
        bookmakerId: q.bookmakerId,
        bookmakerName: q.bookmakerName,
        odds: Number(q.value.toFixed(2)),
        opening: q.opening ? Number(q.opening.toFixed(2)) : null,
      })),
  };
}

/**
 * Normalize complete market outcomes into de-vigged fair market probabilities.
 */
function addFairProbabilities(outcomesObj, keys) {
  const validKeys = keys.filter(
    (k) => outcomesObj[k] && outcomesObj[k].avgOdds > 1.0,
  );
  if (validKeys.length !== keys.length) return null;

  const rawProbs = {};
  let sumRaw = 0;
  for (const k of keys) {
    const p = 1 / outcomesObj[k].avgOdds;
    rawProbs[k] = p;
    sumRaw += p;
  }

  const marginPct = (sumRaw - 1) * 100;
  for (const k of keys) {
    outcomesObj[k].marketFairProb = Number((rawProbs[k] / sumRaw).toFixed(4));
    outcomesObj[k].impliedBestProb = Number(
      (1 / outcomesObj[k].bestOdds).toFixed(4),
    );
  }
  return Number(marginPct.toFixed(2));
}

/**
 * Parse the Flashscore GraphQL `findOddsByEventId` payload into clean markets.
 */
export function normalizeOddsPayload(payload, homeParticipantId, awayParticipantId) {
  const root = payload?.data?.findOddsByEventId;
  if (!root || !Array.isArray(root.odds) || root.odds.length === 0) {
    return {
      available: false,
      bookmakerCount: 0,
      markets: {},
    };
  }

  const bookmakerNames = new Map();
  for (const bm of root.settings?.bookmakers || []) {
    if (bm?.bookmaker?.id) {
      bookmakerNames.set(bm.bookmaker.id, bm.bookmaker.name);
    }
  }

  const getBmName = (id) => bookmakerNames.get(id) || `Bookmaker #${id}`;

  const buckets = {
    '1x2': { '1': [], X: [], '2': [] },
    '1x2_1h': { '1': [], X: [], '2': [] },
    btts: { yes: [], no: [] },
    doubleChance: { '1X': [], '12': [], X2: [] },
    dnb: { '1': [], '2': [] },
    overUnder: {}, // keyed by handicap line e.g. '2.5' -> { over: [], under: [] }
  };

  const activeBookmakerIds = new Set();

  for (const block of root.odds) {
    const bmId = block.bookmakerId;
    const bmName = getBmName(bmId);
    const items = block.odds || [];

    if (
      block.bettingType === 'HOME_DRAW_AWAY' &&
      (block.bettingScope === 'FULL_TIME' || block.bettingScope === 'FIRST_HALF')
    ) {
      const target =
        block.bettingScope === 'FULL_TIME' ? buckets['1x2'] : buckets['1x2_1h'];
      for (const item of items) {
        if (item.active === false) continue;
        const val = Number(item.value);
        const opening = item.opening ? Number(item.opening) : null;
        if (!Number.isFinite(val) || val <= 1.0) continue;
        activeBookmakerIds.add(bmId);

        if (item.eventParticipantId === homeParticipantId) {
          target['1'].push({ bookmakerId: bmId, bookmakerName: bmName, value: val, opening });
        } else if (item.eventParticipantId === awayParticipantId) {
          target['2'].push({ bookmakerId: bmId, bookmakerName: bmName, value: val, opening });
        } else if (item.eventParticipantId === null) {
          target.X.push({ bookmakerId: bmId, bookmakerName: bmName, value: val, opening });
        }
      }
    } else if (
      block.bettingType === 'BOTH_TEAMS_TO_SCORE' &&
      block.bettingScope === 'FULL_TIME'
    ) {
      for (const item of items) {
        if (item.active === false) continue;
        const val = Number(item.value);
        const opening = item.opening ? Number(item.opening) : null;
        if (!Number.isFinite(val) || val <= 1.0) continue;
        if (item.bothTeamsToScore === true) {
          buckets.btts.yes.push({ bookmakerId: bmId, bookmakerName: bmName, value: val, opening });
        } else if (item.bothTeamsToScore === false) {
          buckets.btts.no.push({ bookmakerId: bmId, bookmakerName: bmName, value: val, opening });
        }
      }
    } else if (
      block.bettingType === 'DOUBLE_CHANCE' &&
      block.bettingScope === 'FULL_TIME'
    ) {
      for (const item of items) {
        if (item.active === false) continue;
        const val = Number(item.value);
        const opening = item.opening ? Number(item.opening) : null;
        if (!Number.isFinite(val) || val <= 1.0) continue;
        if (item.eventParticipantId === homeParticipantId) {
          buckets.doubleChance['1X'].push({ bookmakerId: bmId, bookmakerName: bmName, value: val, opening });
        } else if (item.eventParticipantId === awayParticipantId) {
          buckets.doubleChance.X2.push({ bookmakerId: bmId, bookmakerName: bmName, value: val, opening });
        } else if (item.eventParticipantId === null) {
          buckets.doubleChance['12'].push({ bookmakerId: bmId, bookmakerName: bmName, value: val, opening });
        }
      }
    } else if (
      block.bettingType === 'DRAW_NO_BET' &&
      block.bettingScope === 'FULL_TIME'
    ) {
      for (const item of items) {
        if (item.active === false) continue;
        const val = Number(item.value);
        const opening = item.opening ? Number(item.opening) : null;
        if (!Number.isFinite(val) || val <= 1.0) continue;
        if (item.eventParticipantId === homeParticipantId) {
          buckets.dnb['1'].push({ bookmakerId: bmId, bookmakerName: bmName, value: val, opening });
        } else if (item.eventParticipantId === awayParticipantId) {
          buckets.dnb['2'].push({ bookmakerId: bmId, bookmakerName: bmName, value: val, opening });
        }
      }
    } else if (
      block.bettingType === 'OVER_UNDER' &&
      block.bettingScope === 'FULL_TIME'
    ) {
      for (const item of items) {
        if (item.active === false) continue;
        const line = item.handicap?.value;
        if (!line) continue;
        const val = Number(item.value);
        const opening = item.opening ? Number(item.opening) : null;
        if (!Number.isFinite(val) || val <= 1.0) continue;
        if (!buckets.overUnder[line]) {
          buckets.overUnder[line] = { over: [], under: [] };
        }
        if (item.selection === 'OVER') {
          buckets.overUnder[line].over.push({ bookmakerId: bmId, bookmakerName: bmName, value: val, opening });
        } else if (item.selection === 'UNDER') {
          buckets.overUnder[line].under.push({ bookmakerId: bmId, bookmakerName: bmName, value: val, opening });
        }
      }
    }
  }

  const m1x2 = {
    '1': summarizeQuotes(buckets['1x2']['1']),
    X: summarizeQuotes(buckets['1x2'].X),
    '2': summarizeQuotes(buckets['1x2']['2']),
  };
  const m1x2Margin = addFairProbabilities(m1x2, ['1', 'X', '2']);

  const m1x2_1h = {
    '1': summarizeQuotes(buckets['1x2_1h']['1']),
    X: summarizeQuotes(buckets['1x2_1h'].X),
    '2': summarizeQuotes(buckets['1x2_1h']['2']),
  };
  addFairProbabilities(m1x2_1h, ['1', 'X', '2']);

  const mbtts = {
    yes: summarizeQuotes(buckets.btts.yes),
    no: summarizeQuotes(buckets.btts.no),
  };
  const bttsMargin = addFairProbabilities(mbtts, ['yes', 'no']);

  const mdc = {
    '1X': summarizeQuotes(buckets.doubleChance['1X']),
    '12': summarizeQuotes(buckets.doubleChance['12']),
    X2: summarizeQuotes(buckets.doubleChance.X2),
  };
  for (const k of ['1X', '12', 'X2']) {
    if (mdc[k]) {
      mdc[k].impliedBestProb = Number((1 / mdc[k].bestOdds).toFixed(4));
    }
  }
  if (m1x2['1']?.marketFairProb && m1x2.X?.marketFairProb && m1x2['2']?.marketFairProb) {
    if (mdc['1X']) {
      mdc['1X'].marketFairProb = Number(
        (m1x2['1'].marketFairProb + m1x2.X.marketFairProb).toFixed(4),
      );
    }
    if (mdc['12']) {
      mdc['12'].marketFairProb = Number(
        (m1x2['1'].marketFairProb + m1x2['2'].marketFairProb).toFixed(4),
      );
    }
    if (mdc.X2) {
      mdc.X2.marketFairProb = Number(
        (m1x2.X.marketFairProb + m1x2['2'].marketFairProb).toFixed(4),
      );
    }
  }

  const mdnb = {
    '1': summarizeQuotes(buckets.dnb['1']),
    '2': summarizeQuotes(buckets.dnb['2']),
  };
  const dnbMargin = addFairProbabilities(mdnb, ['1', '2']);

  const overUnder = {};
  for (const [line, sides] of Object.entries(buckets.overUnder)) {
    if (!['0.5', '1.5', '2.5', '3.5', '4.5'].includes(line)) continue;
    const ouObj = {
      over: summarizeQuotes(sides.over),
      under: summarizeQuotes(sides.under),
    };
    const margin = addFairProbabilities(ouObj, ['over', 'under']);
    if (ouObj.over || ouObj.under) {
      overUnder[line] = { ...ouObj, marginPct: margin };
    }
  }

  return {
    available: Boolean(m1x2['1'] || overUnder['2.5'] || mbtts.yes),
    bookmakerCount: activeBookmakerIds.size,
    markets: {
      '1x2': { ...m1x2, marginPct: m1x2Margin },
      '1x2_1h': m1x2_1h,
      btts: { ...mbtts, marginPct: bttsMargin },
      doubleChance: mdc,
      dnb: { ...mdnb, marginPct: dnbMargin },
      overUnder,
    },
  };
}

/**
 * Fetch Flashscore odds for a single eventId (cached).
 */
export async function fetchEventOdds(
  eventId,
  homeParticipantId,
  awayParticipantId,
  { forceRefresh = false } = {},
) {
  const cacheKey = `${eventId}:${homeParticipantId}:${awayParticipantId}`;
  const cached = oddsCache.get(cacheKey);
  if (!forceRefresh && cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    return cached.data;
  }

  if (!forceRefresh && oddsInFlight.has(cacheKey)) {
    return oddsInFlight.get(cacheKey);
  }

  const promise = (async () => {
    const url = `${FLASHSCORE_ODDS_GRAPHQL}?_hash=oce&eventId=${encodeURIComponent(
      eventId,
    )}&projectId=2&geoIpCode=GB&geoIpSubdivisionCode=`;
    const res = await fetch(url, { headers: ODDS_HEADERS });
    if (!res.ok) {
      return { available: false, bookmakerCount: 0, markets: {}, error: `HTTP ${res.status}` };
    }
    const json = await res.json();
    const normalized = normalizeOddsPayload(
      json,
      homeParticipantId,
      awayParticipantId,
    );
    oddsCache.set(cacheKey, { fetchedAt: Date.now(), data: normalized });
    return normalized;
  })();

  oddsInFlight.set(cacheKey, promise);
  try {
    return await promise;
  } finally {
    oddsInFlight.delete(cacheKey);
  }
}

/**
 * Fetch odds for multiple fixtures with bounded concurrency.
 */
export async function fetchOddsBatch(items, concurrency = 6) {
  const results = new Map();
  let index = 0;

  async function worker() {
    while (index < items.length) {
      const current = items[index++];
      try {
        const odds = await fetchEventOdds(
          current.eventId,
          current.homeParticipantId,
          current.awayParticipantId,
        );
        results.set(current.eventId, odds);
      } catch (err) {
        results.set(current.eventId, {
          available: false,
          bookmakerCount: 0,
          markets: {},
          error: err.message,
        });
      }
    }
  }

  const workers = Array.from(
    { length: Math.min(concurrency, items.length) },
    () => worker(),
  );
  await Promise.all(workers);
  return results;
}
