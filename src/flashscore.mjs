import { LEAGUE_BY_ID } from './leagues.mjs';

const FLASHSCORE_IMAGE_BASE = 'https://static.flashscore.com/res/image/data/';

const CACHE_TTL_MS = 5 * 60 * 1000;
const leagueCache = new Map();
const leagueInFlight = new Map();
const h2hCache = new Map();
const h2hInFlight = new Map();
const oddsCache = new Map();
const oddsInFlight = new Map();

export const PT_BOOKMAKERS = new Map([
  [545, 'Betano.pt'],
  [447, 'Betclic.pt'],
]);

function isAllowedBookmaker(bookmakerId, bookmakerName, region = 'pt', allowedSet = null) {
  if (allowedSet && allowedSet.size > 0) {
    return allowedSet.has(String(bookmakerId));
  }
  if (region === 'global') return true;
  if (PT_BOOKMAKERS.has(bookmakerId)) return true;
  const lower = (bookmakerName || '').toLowerCase();
  return lower.includes('betano') || lower.includes('betclic');
}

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

function addFairProbabilities(outcomesObj, keys) {
  const validKeys = keys.filter((k) => outcomesObj[k] && outcomesObj[k].avgOdds > 1.0);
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
    outcomesObj[k].impliedBestProb = Number((1 / outcomesObj[k].bestOdds).toFixed(4));
  }
  return Number(marginPct.toFixed(2));
}

function formatLineKey(num) {
  if (!Number.isFinite(num)) return null;
  const cleaned = Number(num.toFixed(2));
  if (cleaned === 0) return '0';
  return cleaned > 0 ? `+${cleaned}` : `${cleaned}`;
}

/**
 * Normalize Flashscore GraphQL `findOddsByEventId` response into structured markets
 * and a flat `byKey` lookup matching PitchEdge market keys.
 */
export function normalizeOddsPayload(
  payload,
  homeParticipantId,
  awayParticipantId,
  { region = 'pt', allowedBookmakerIds = null } = {},
) {
  const allowedSet =
    Array.isArray(allowedBookmakerIds) && allowedBookmakerIds.length > 0
      ? new Set(allowedBookmakerIds.map(String))
      : null;
  const root = payload?.data?.findOddsByEventId;
  if (!root || !Array.isArray(root.odds) || root.odds.length === 0) {
    return {
      available: false,
      region,
      bookmakerCount: 0,
      bookmakers: [],
      byKey: {},
      scopes: {},
    };
  }

  const bookmakerNames = new Map();
  for (const bm of root.settings?.bookmakers || []) {
    if (bm?.bookmaker?.id) {
      bookmakerNames.set(bm.bookmaker.id, bm.bookmaker.name);
    }
  }
  const getBmName = (id) =>
    PT_BOOKMAKERS.get(id) || bookmakerNames.get(id) || `Bookmaker #${id}`;

  const createBucket = () => ({
    '1x2': { '1': [], X: [], '2': [] },
    btts: { yes: [], no: [] },
    doubleChance: { '1X': [], '12': [], X2: [] },
    dnb: { '1': [], '2': [] },
    overUnder: {},
    asianHandicap: {},
  });

  const buckets = {
    FULL_TIME: createBucket(),
    FIRST_HALF: createBucket(),
  };
  const activeBookmakers = new Map();

  for (const block of root.odds) {
    const bmId = block.bookmakerId;
    const bmName = getBmName(bmId);
    if (!isAllowedBookmaker(bmId, bmName, region, allowedSet)) continue;
    if (block.bettingScope !== 'FULL_TIME' && block.bettingScope !== 'FIRST_HALF') continue;

    const sb = buckets[block.bettingScope];
    const items = block.odds || [];

    const pushQuote = (arr, item) => {
      if (item.active === false) return false;
      const val = Number(item.value);
      const opening = item.opening ? Number(item.opening) : null;
      if (!Number.isFinite(val) || val <= 1.0) return false;
      activeBookmakers.set(bmId, bmName);
      arr.push({ bookmakerId: bmId, bookmakerName: bmName, value: val, opening });
      return true;
    };

    if (block.bettingType === 'HOME_DRAW_AWAY') {
      for (const item of items) {
        if (item.eventParticipantId === homeParticipantId) pushQuote(sb['1x2']['1'], item);
        else if (item.eventParticipantId === awayParticipantId) pushQuote(sb['1x2']['2'], item);
        else if (item.eventParticipantId === null) pushQuote(sb['1x2'].X, item);
      }
    } else if (block.bettingType === 'BOTH_TEAMS_TO_SCORE') {
      for (const item of items) {
        if (item.bothTeamsToScore === true) pushQuote(sb.btts.yes, item);
        else if (item.bothTeamsToScore === false) pushQuote(sb.btts.no, item);
      }
    } else if (block.bettingType === 'DOUBLE_CHANCE') {
      for (const item of items) {
        if (item.eventParticipantId === homeParticipantId) pushQuote(sb.doubleChance['1X'], item);
        else if (item.eventParticipantId === awayParticipantId) pushQuote(sb.doubleChance.X2, item);
        else if (item.eventParticipantId === null) pushQuote(sb.doubleChance['12'], item);
      }
    } else if (block.bettingType === 'DRAW_NO_BET') {
      for (const item of items) {
        if (item.eventParticipantId === homeParticipantId) pushQuote(sb.dnb['1'], item);
        else if (item.eventParticipantId === awayParticipantId) pushQuote(sb.dnb['2'], item);
      }
    } else if (block.bettingType === 'OVER_UNDER') {
      for (const item of items) {
        const line = item.handicap?.value;
        if (!line) continue;
        if (!sb.overUnder[line]) sb.overUnder[line] = { over: [], under: [] };
        if (item.selection === 'OVER') pushQuote(sb.overUnder[line].over, item);
        else if (item.selection === 'UNDER') pushQuote(sb.overUnder[line].under, item);
      }
    } else if (block.bettingType === 'ASIAN_HANDICAP') {
      for (const item of items) {
        const rawLine = Number(item.handicap?.value);
        if (!Number.isFinite(rawLine)) continue;
        const isHome = item.eventParticipantId === homeParticipantId;
        const isAway = item.eventParticipantId === awayParticipantId;
        if (!isHome && !isAway) continue;
        const homeLine = isHome ? rawLine : -rawLine;
        const lineStr = formatLineKey(homeLine);
        if (!lineStr) continue;
        if (!sb.asianHandicap[lineStr]) sb.asianHandicap[lineStr] = { home: [], away: [] };
        if (isHome) pushQuote(sb.asianHandicap[lineStr].home, item);
        else pushQuote(sb.asianHandicap[lineStr].away, item);
      }
    }
  }

  const finalizeScope = (sb) => {
    const out = {};
    const oneXTwo = {
      '1': summarizeQuotes(sb['1x2']['1']),
      X: summarizeQuotes(sb['1x2'].X),
      '2': summarizeQuotes(sb['1x2']['2']),
    };
    if (oneXTwo['1'] && oneXTwo.X && oneXTwo['2']) {
      addFairProbabilities(oneXTwo, ['1', 'X', '2']);
      out['1x2'] = oneXTwo;
    }

    const btts = {
      yes: summarizeQuotes(sb.btts.yes),
      no: summarizeQuotes(sb.btts.no),
    };
    if (btts.yes && btts.no) {
      addFairProbabilities(btts, ['yes', 'no']);
      out.btts = btts;
    }

    const dc = {
      '1X': summarizeQuotes(sb.doubleChance['1X']),
      '12': summarizeQuotes(sb.doubleChance['12']),
      X2: summarizeQuotes(sb.doubleChance.X2),
    };
    if (dc['1X'] || dc.X2) {
      out.doubleChance = dc;
    }

    const dnb = {
      '1': summarizeQuotes(sb.dnb['1']),
      '2': summarizeQuotes(sb.dnb['2']),
    };
    if (dnb['1'] && dnb['2']) {
      addFairProbabilities(dnb, ['1', '2']);
      out.dnb = dnb;
    }

    const ou = {};
    for (const [line, pair] of Object.entries(sb.overUnder)) {
      const over = summarizeQuotes(pair.over);
      const under = summarizeQuotes(pair.under);
      if (over && under) {
        const obj = { over, under };
        addFairProbabilities(obj, ['over', 'under']);
        ou[line] = obj;
      }
    }
    if (Object.keys(ou).length > 0) out.overUnder = ou;

    const ah = {};
    for (const [line, pair] of Object.entries(sb.asianHandicap)) {
      const home = summarizeQuotes(pair.home);
      const away = summarizeQuotes(pair.away);
      if (home && away) {
        const obj = { home, away };
        addFairProbabilities(obj, ['home', 'away']);
        ah[line] = obj;
      }
    }
    if (Object.keys(ah).length > 0) out.asianHandicap = ah;

    return out;
  };

  const scopes = {
    FULL_TIME: finalizeScope(buckets.FULL_TIME),
    FIRST_HALF: finalizeScope(buckets.FIRST_HALF),
  };

  const ft = scopes.FULL_TIME;
  const fh = scopes.FIRST_HALF;
  const byKey = {};

  if (ft['1x2']) {
    byKey['1x2:1'] = ft['1x2']['1'];
    byKey['1x2:X'] = ft['1x2'].X;
    byKey['1x2:2'] = ft['1x2']['2'];
  }
  if (ft.doubleChance) {
    if (ft.doubleChance['1X']) byKey['dc:1X'] = ft.doubleChance['1X'];
    if (ft.doubleChance.X2) byKey['dc:X2'] = ft.doubleChance.X2;
    if (ft.doubleChance['12']) byKey['dc:12'] = ft.doubleChance['12'];
  }
  if (ft.dnb) {
    byKey['dnb:1'] = ft.dnb['1'];
    byKey['dnb:2'] = ft.dnb['2'];
  }
  if (ft.btts) {
    byKey['btts:yes'] = ft.btts.yes;
    byKey['btts:no'] = ft.btts.no;
  }
  if (ft.overUnder) {
    if (ft.overUnder['1.5']) {
      byKey['ou:over15'] = ft.overUnder['1.5'].over;
      byKey['ou:under15'] = ft.overUnder['1.5'].under;
    }
    if (ft.overUnder['2.5']) {
      byKey['ou:over25'] = ft.overUnder['2.5'].over;
      byKey['ou:under25'] = ft.overUnder['2.5'].under;
    }
    if (ft.overUnder['3.5']) {
      byKey['ou:over35'] = ft.overUnder['3.5'].over;
      byKey['ou:under35'] = ft.overUnder['3.5'].under;
    }
  }
  if (ft.asianHandicap) {
    if (ft.asianHandicap['-0.5']) {
      byKey['ah:home_-0.5'] = ft.asianHandicap['-0.5'].home;
      byKey['ah:away_+0.5'] = ft.asianHandicap['-0.5'].away;
    }
    if (ft.asianHandicap['+0.5']) {
      byKey['ah:home_+0.5'] = ft.asianHandicap['+0.5'].home;
      byKey['ah:away_-0.5'] = ft.asianHandicap['+0.5'].away;
    }
    if (ft.asianHandicap['-1']) {
      byKey['ah:home_-1.0'] = ft.asianHandicap['-1'].home;
      byKey['ah:away_+1.0'] = ft.asianHandicap['-1'].away;
    }
    if (ft.asianHandicap['-1.5']) {
      byKey['ah:home_-1.5'] = ft.asianHandicap['-1.5'].home;
      byKey['ah:away_+1.5'] = ft.asianHandicap['-1.5'].away;
    }
  }
  if (fh['1x2']) {
    byKey['ht:1'] = fh['1x2']['1'];
    byKey['ht:X'] = fh['1x2'].X;
    byKey['ht:2'] = fh['1x2']['2'];
  }
  if (fh.overUnder) {
    if (fh.overUnder['0.5']) {
      byKey['ht:over05'] = fh.overUnder['0.5'].over;
    }
    if (fh.overUnder['1.5']) {
      byKey['ht:over15'] = fh.overUnder['1.5'].over;
      byKey['ht:under15'] = fh.overUnder['1.5'].under;
    }
  }

  return {
    available: Object.keys(byKey).length > 0,
    region,
    bookmakerCount: activeBookmakers.size,
    bookmakers: [...activeBookmakers.entries()].map(([id, name]) => ({ id, name })),
    byKey,
    scopes,
  };
}

/**
 * Fetch and normalize Flashscore odds for a single eventId (5m TTL cache).
 */
export async function fetchEventOdds(
  eventId,
  homeParticipantId = '',
  awayParticipantId = '',
  { forceRefresh = false, region = 'pt', allowedBookmakerIds = null } = {},
) {
  const safeRegion = region === 'global' ? 'global' : 'pt';
  const bmKey =
    Array.isArray(allowedBookmakerIds) && allowedBookmakerIds.length > 0
      ? allowedBookmakerIds.map(String).sort().join(',')
      : 'all';
  const cacheKey = `${eventId}:${safeRegion}:${bmKey}`;
  const cached = oddsCache.get(cacheKey);
  if (!forceRefresh && cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    return cached.data;
  }
  if (!forceRefresh && oddsInFlight.has(cacheKey)) {
    return oddsInFlight.get(cacheKey);
  }

  const promise = (async () => {
    try {
      const projectParams =
        safeRegion === 'pt'
          ? 'projectId=20&geoIpCode=PT&geoIpSubdivisionCode=PT11'
          : 'projectId=2&geoIpCode=GB&geoIpSubdivisionCode=';
      const url = `https://global.ds.lsapp.eu/odds/pq_graphql?_hash=oce&eventId=${encodeURIComponent(eventId)}&${projectParams}`;
      const res = await fetch(url, {
        headers: {
          'User-Agent': DEFAULT_HEADERS['User-Agent'],
          Origin: 'https://www.flashscore.com',
          Referer: 'https://www.flashscore.com/',
        },
        signal: AbortSignal.timeout(5500),
      });
      if (!res.ok) {
        return {
          available: false,
          region: safeRegion,
          bookmakerCount: 0,
          bookmakers: [],
          byKey: {},
          scopes: {},
        };
      }
      const payload = await res.json();
      const normalized = normalizeOddsPayload(
        payload,
        homeParticipantId,
        awayParticipantId,
        { region: safeRegion, allowedBookmakerIds },
      );
      oddsCache.set(cacheKey, { fetchedAt: Date.now(), data: normalized });
      return normalized;
    } catch {
      return {
        available: false,
        region: safeRegion,
        bookmakerCount: 0,
        bookmakers: [],
        byKey: {},
        scopes: {},
      };
    }
  })();

  oddsInFlight.set(cacheKey, promise);
  try {
    return await promise;
  } finally {
    oddsInFlight.delete(cacheKey);
  }
}

/**
 * Batch-fetch Flashscore odds for multiple events with bounded concurrency.
 */
export async function fetchBatchOdds(
  items,
  { concurrency = 6, forceRefresh = false, region = 'pt', allowedBookmakerIds = null } = {},
) {
  const results = new Map();
  let idx = 0;
  async function worker() {
    while (idx < items.length) {
      const item = items[idx++];
      if (!item?.eventId) continue;
      const odds = await fetchEventOdds(
        item.eventId,
        item.homeParticipantId || item.home?.participantId || '',
        item.awayParticipantId || item.away?.participantId || '',
        { forceRefresh, region, allowedBookmakerIds },
      );
      results.set(item.eventId, odds);
    }
  }
  await Promise.all(
    Array.from({ length: Math.min(concurrency, Math.max(1, items.length)) }, () => worker()),
  );
  return results;
}
