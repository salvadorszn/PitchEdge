import { LEAGUE_BY_ID } from './leagues.mjs';

const FLASHSCORE_IMAGE_BASE = 'https://static.flashscore.com/res/image/data/';
const FLASHSCORE_ODDS_GRAPHQL = 'https://global.ds.lsapp.eu/odds/pq_graphql';

const CACHE_TTL_MS = 5 * 60 * 1000;
const leagueCache = new Map();
const leagueInFlight = new Map();
const oddsCache = new Map();
const oddsInFlight = new Map();
const h2hCache = new Map();
const h2hInFlight = new Map();

const DEFAULT_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
  Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
  'Accept-Language': 'en-US,en;q=0.9',
};

const ODDS_HEADERS = {
  'User-Agent': DEFAULT_HEADERS['User-Agent'],
  Origin: 'https://www.flashscore.pt',
  Referer: 'https://www.flashscore.pt/',
  Accept: 'application/json',
};

// Flashscore Portugal (projectId=20, geoIpCode=PT) bookmaker IDs: Betano.pt (545) & Betclic.pt (447)
export const ALLOWED_BOOKMAKER_IDS = new Set([545, 447]);

export function isAllowedBookmaker(bookmakerId, bookmakerName = '') {
  if (ALLOWED_BOOKMAKER_IDS.has(Number(bookmakerId))) return true;
  return /^(betano|betclic)\b/i.test(String(bookmakerName || '').trim());
}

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

const VALID_SCOPES = ['FULL_TIME', 'FIRST_HALF', 'SECOND_HALF'];

function formatHandicapLine(num) {
  if (!Number.isFinite(num)) return null;
  if (num === 0) return '0';
  const cleaned = Number(num.toFixed(2));
  return cleaned > 0 ? `+${cleaned}` : `${cleaned}`;
}

function createEmptyScopeBucket() {
  return {
    '1x2': { '1': [], X: [], '2': [] },
    btts: { yes: [], no: [] },
    doubleChance: { '1X': [], '12': [], X2: [] },
    dnb: { '1': [], '2': [] },
    overUnder: {},
    asianHandicap: {},
    europeanHandicap: {},
    halfFullTime: {},
    oddEven: { odd: [], even: [] },
    correctScore: {},
  };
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
      scopes: {},
    };
  }

  const bookmakerNames = new Map();
  for (const bm of root.settings?.bookmakers || []) {
    if (bm?.bookmaker?.id) {
      bookmakerNames.set(bm.bookmaker.id, bm.bookmaker.name);
    }
  }

  const getBmName = (id) => bookmakerNames.get(id) || `Bookmaker #${id}`;

  const scopeBuckets = {
    FULL_TIME: createEmptyScopeBucket(),
    FIRST_HALF: createEmptyScopeBucket(),
    SECOND_HALF: createEmptyScopeBucket(),
  };

  const activeBookmakerIds = new Set();

  for (const block of root.odds) {
    const bmId = block.bookmakerId;
    const bmName = getBmName(bmId);
    if (!isAllowedBookmaker(bmId, bmName)) continue;
    if (!VALID_SCOPES.includes(block.bettingScope)) continue;
    const sb = scopeBuckets[block.bettingScope];
    const items = block.odds || [];

    if (block.bettingType === 'HOME_DRAW_AWAY') {
      for (const item of items) {
        if (item.active === false) continue;
        const val = Number(item.value);
        const opening = item.opening ? Number(item.opening) : null;
        if (!Number.isFinite(val) || val <= 1.0) continue;
        activeBookmakerIds.add(bmId);

        if (item.eventParticipantId === homeParticipantId) {
          sb['1x2']['1'].push({ bookmakerId: bmId, bookmakerName: bmName, value: val, opening });
        } else if (item.eventParticipantId === awayParticipantId) {
          sb['1x2']['2'].push({ bookmakerId: bmId, bookmakerName: bmName, value: val, opening });
        } else if (item.eventParticipantId === null) {
          sb['1x2'].X.push({ bookmakerId: bmId, bookmakerName: bmName, value: val, opening });
        }
      }
    } else if (block.bettingType === 'BOTH_TEAMS_TO_SCORE') {
      for (const item of items) {
        if (item.active === false) continue;
        const val = Number(item.value);
        const opening = item.opening ? Number(item.opening) : null;
        if (!Number.isFinite(val) || val <= 1.0) continue;
        if (item.bothTeamsToScore === true) {
          activeBookmakerIds.add(bmId);
          sb.btts.yes.push({ bookmakerId: bmId, bookmakerName: bmName, value: val, opening });
        } else if (item.bothTeamsToScore === false) {
          activeBookmakerIds.add(bmId);
          sb.btts.no.push({ bookmakerId: bmId, bookmakerName: bmName, value: val, opening });
        }
      }
    } else if (block.bettingType === 'DOUBLE_CHANCE') {
      for (const item of items) {
        if (item.active === false) continue;
        const val = Number(item.value);
        const opening = item.opening ? Number(item.opening) : null;
        if (!Number.isFinite(val) || val <= 1.0) continue;
        if (item.eventParticipantId === homeParticipantId) {
          activeBookmakerIds.add(bmId);
          sb.doubleChance['1X'].push({ bookmakerId: bmId, bookmakerName: bmName, value: val, opening });
        } else if (item.eventParticipantId === awayParticipantId) {
          activeBookmakerIds.add(bmId);
          sb.doubleChance.X2.push({ bookmakerId: bmId, bookmakerName: bmName, value: val, opening });
        } else if (item.eventParticipantId === null) {
          activeBookmakerIds.add(bmId);
          sb.doubleChance['12'].push({ bookmakerId: bmId, bookmakerName: bmName, value: val, opening });
        }
      }
    } else if (block.bettingType === 'DRAW_NO_BET') {
      for (const item of items) {
        if (item.active === false) continue;
        const val = Number(item.value);
        const opening = item.opening ? Number(item.opening) : null;
        if (!Number.isFinite(val) || val <= 1.0) continue;
        if (item.eventParticipantId === homeParticipantId) {
          activeBookmakerIds.add(bmId);
          sb.dnb['1'].push({ bookmakerId: bmId, bookmakerName: bmName, value: val, opening });
        } else if (item.eventParticipantId === awayParticipantId) {
          activeBookmakerIds.add(bmId);
          sb.dnb['2'].push({ bookmakerId: bmId, bookmakerName: bmName, value: val, opening });
        }
      }
    } else if (block.bettingType === 'OVER_UNDER') {
      for (const item of items) {
        if (item.active === false) continue;
        const line = item.handicap?.value;
        if (!line) continue;
        const val = Number(item.value);
        const opening = item.opening ? Number(item.opening) : null;
        if (!Number.isFinite(val) || val <= 1.0) continue;
        if (!sb.overUnder[line]) {
          sb.overUnder[line] = { over: [], under: [] };
        }
        if (item.selection === 'OVER') {
          activeBookmakerIds.add(bmId);
          sb.overUnder[line].over.push({ bookmakerId: bmId, bookmakerName: bmName, value: val, opening });
        } else if (item.selection === 'UNDER') {
          activeBookmakerIds.add(bmId);
          sb.overUnder[line].under.push({ bookmakerId: bmId, bookmakerName: bmName, value: val, opening });
        }
      }
    } else if (block.bettingType === 'ASIAN_HANDICAP') {
      for (const item of items) {
        if (item.active === false) continue;
        const rawH = Number(item.handicap?.value);
        if (!Number.isFinite(rawH)) continue;
        const val = Number(item.value);
        const opening = item.opening ? Number(item.opening) : null;
        if (!Number.isFinite(val) || val <= 1.0) continue;
        const isHome = item.eventParticipantId === homeParticipantId;
        const isAway = item.eventParticipantId === awayParticipantId;
        if (!isHome && !isAway) continue;
        const homeLine = formatHandicapLine(isHome ? rawH : -rawH);
        if (!homeLine) continue;
        if (!sb.asianHandicap[homeLine]) {
          sb.asianHandicap[homeLine] = { home: [], away: [] };
        }
        activeBookmakerIds.add(bmId);
        sb.asianHandicap[homeLine][isHome ? 'home' : 'away'].push({
          bookmakerId: bmId,
          bookmakerName: bmName,
          value: val,
          opening,
        });
      }
    } else if (block.bettingType === 'EUROPEAN_HANDICAP') {
      for (const item of items) {
        if (item.active === false) continue;
        const rawH = Number(item.handicap?.value);
        if (!Number.isFinite(rawH)) continue;
        const val = Number(item.value);
        const opening = item.opening ? Number(item.opening) : null;
        if (!Number.isFinite(val) || val <= 1.0) continue;
        const isHome = item.eventParticipantId === homeParticipantId;
        const isAway = item.eventParticipantId === awayParticipantId;
        const isDraw = item.eventParticipantId === null;
        if (!isHome && !isAway && !isDraw) continue;
        const homeLine = formatHandicapLine(isAway ? -rawH : rawH);
        if (!homeLine) continue;
        if (!sb.europeanHandicap[homeLine]) {
          sb.europeanHandicap[homeLine] = { '1': [], X: [], '2': [] };
        }
        activeBookmakerIds.add(bmId);
        const key = isHome ? '1' : isDraw ? 'X' : '2';
        sb.europeanHandicap[homeLine][key].push({
          bookmakerId: bmId,
          bookmakerName: bmName,
          value: val,
          opening,
        });
      }
    } else if (block.bettingType === 'HALF_FULL_TIME') {
      for (const item of items) {
        if (item.active === false || !item.winner) continue;
        const val = Number(item.value);
        const opening = item.opening ? Number(item.opening) : null;
        if (!Number.isFinite(val) || val <= 1.0) continue;
        if (!sb.halfFullTime[item.winner]) sb.halfFullTime[item.winner] = [];
        activeBookmakerIds.add(bmId);
        sb.halfFullTime[item.winner].push({
          bookmakerId: bmId,
          bookmakerName: bmName,
          value: val,
          opening,
        });
      }
    } else if (block.bettingType === 'ODD_OR_EVEN') {
      for (const item of items) {
        if (item.active === false) continue;
        const val = Number(item.value);
        const opening = item.opening ? Number(item.opening) : null;
        if (!Number.isFinite(val) || val <= 1.0) continue;
        if (item.selection === 'ODD') {
          activeBookmakerIds.add(bmId);
          sb.oddEven.odd.push({ bookmakerId: bmId, bookmakerName: bmName, value: val, opening });
        } else if (item.selection === 'EVEN') {
          activeBookmakerIds.add(bmId);
          sb.oddEven.even.push({ bookmakerId: bmId, bookmakerName: bmName, value: val, opening });
        }
      }
    } else if (block.bettingType === 'CORRECT_SCORE') {
      for (const item of items) {
        if (item.active === false || !item.score) continue;
        const val = Number(item.value);
        const opening = item.opening ? Number(item.opening) : null;
        if (!Number.isFinite(val) || val <= 1.0) continue;
        if (!sb.correctScore[item.score]) sb.correctScore[item.score] = [];
        activeBookmakerIds.add(bmId);
        sb.correctScore[item.score].push({
          bookmakerId: bmId,
          bookmakerName: bmName,
          value: val,
          opening,
        });
      }
    }
  }

  function finalizeScope(sb) {
    const m1x2 = {
      '1': summarizeQuotes(sb['1x2']['1']),
      X: summarizeQuotes(sb['1x2'].X),
      '2': summarizeQuotes(sb['1x2']['2']),
    };
    const m1x2Margin = addFairProbabilities(m1x2, ['1', 'X', '2']);

    const mbtts = {
      yes: summarizeQuotes(sb.btts.yes),
      no: summarizeQuotes(sb.btts.no),
    };
    const bttsMargin = addFairProbabilities(mbtts, ['yes', 'no']);

    const mdc = {
      '1X': summarizeQuotes(sb.doubleChance['1X']),
      '12': summarizeQuotes(sb.doubleChance['12']),
      X2: summarizeQuotes(sb.doubleChance.X2),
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
      '1': summarizeQuotes(sb.dnb['1']),
      '2': summarizeQuotes(sb.dnb['2']),
    };
    const dnbMargin = addFairProbabilities(mdnb, ['1', '2']);

    const overUnder = {};
    const sortedOuLines = Object.keys(sb.overUnder).sort((a, b) => Number(a) - Number(b));
    for (const line of sortedOuLines) {
      const sides = sb.overUnder[line];
      const ouObj = {
        over: summarizeQuotes(sides.over),
        under: summarizeQuotes(sides.under),
      };
      const margin = addFairProbabilities(ouObj, ['over', 'under']);
      if (ouObj.over || ouObj.under) {
        overUnder[line] = { ...ouObj, marginPct: margin };
      }
    }

    const asianHandicap = {};
    for (const line of Object.keys(sb.asianHandicap).sort((a, b) => Number(a) - Number(b))) {
      const sides = sb.asianHandicap[line];
      const ahObj = {
        home: summarizeQuotes(sides.home),
        away: summarizeQuotes(sides.away),
      };
      if (ahObj.home || ahObj.away) {
        asianHandicap[line] = ahObj;
      }
    }

    const europeanHandicap = {};
    for (const line of Object.keys(sb.europeanHandicap).sort((a, b) => Number(a) - Number(b))) {
      const sides = sb.europeanHandicap[line];
      const ehObj = {
        '1': summarizeQuotes(sides['1']),
        X: summarizeQuotes(sides.X),
        '2': summarizeQuotes(sides['2']),
      };
      if (ehObj['1'] || ehObj.X || ehObj['2']) {
        europeanHandicap[line] = ehObj;
      }
    }

    const halfFullTime = {};
    const hftOrder = ['1/1', 'X/1', '2/1', '1/X', 'X/X', '2/X', '1/2', 'X/2', '2/2'];
    for (const code of hftOrder) {
      const q = summarizeQuotes(sb.halfFullTime[code] || []);
      if (q) halfFullTime[code] = q;
    }

    const oddEven = {
      odd: summarizeQuotes(sb.oddEven.odd),
      even: summarizeQuotes(sb.oddEven.even),
    };

    const correctScore = {};
    const scoreKeys = Object.keys(sb.correctScore).sort((a, b) => {
      const [ah, aa] = a.split(':').map(Number);
      const [bh, ba] = b.split(':').map(Number);
      return (ah + aa) - (bh + ba) || ah - bh || aa - ba;
    });
    for (const sc of scoreKeys) {
      const q = summarizeQuotes(sb.correctScore[sc]);
      if (q) correctScore[sc] = q;
    }

    return {
      '1x2': { ...m1x2, marginPct: m1x2Margin },
      overUnder,
      btts: { ...mbtts, marginPct: bttsMargin },
      doubleChance: mdc,
      dnb: { ...mdnb, marginPct: dnbMargin },
      asianHandicap,
      europeanHandicap,
      halfFullTime,
      oddEven,
      correctScore,
    };
  }

  const scopes = {
    FULL_TIME: finalizeScope(scopeBuckets.FULL_TIME),
    FIRST_HALF: finalizeScope(scopeBuckets.FIRST_HALF),
    SECOND_HALF: finalizeScope(scopeBuckets.SECOND_HALF),
  };

  const ft = scopes.FULL_TIME;
  const fh = scopes.FIRST_HALF;
  const ftOverUnderCompact = {};
  for (const line of ['0.5', '1.5', '2.5', '3.5', '4.5']) {
    if (ft.overUnder[line]) {
      ftOverUnderCompact[line] = ft.overUnder[line];
    }
  }

  return {
    available: Boolean(ft['1x2']?.['1'] || ft.overUnder?.['2.5'] || ft.btts?.yes),
    bookmakerCount: activeBookmakerIds.size,
    markets: {
      '1x2': ft['1x2'],
      '1x2_1h': fh['1x2'],
      btts: ft.btts,
      doubleChance: ft.doubleChance,
      dnb: ft.dnb,
      overUnder: ftOverUnderCompact,
    },
    scopes,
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
    )}&projectId=20&geoIpCode=PT&geoIpSubdivisionCode=`;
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
      result: (fields.WIS || '').toUpperCase(), // W, D, L or ''
      venue: fields.KS || '', // home, away or ''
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
