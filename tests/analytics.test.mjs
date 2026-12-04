import test from 'node:test';
import assert from 'node:assert/strict';
import { parseFlashscoreFeed, parseH2HFeed, normalizeOddsPayload } from '../src/flashscore.mjs';
import {
  buildLeagueStats,
  predictFixture,
  buildMultiAccumulator,
  evaluateMarketOutcome,
  evaluateMarketOdds,
  computeSystemCombinations,
  computeTeamLastMatchMap,
  computeLeagueTrends,
  computeLeagueBacktest,
  aggregateBacktestReports,
  computeDailyHighlights,
} from '../src/analytics.mjs';
import { LEAGUES } from '../src/leagues.mjs';

test('LEAGUES covers all domestic leagues, second divisions, cups, UEFA, and national team competitions', () => {
  assert.equal(LEAGUES.length, 36);
  const ids = new Set(LEAGUES.map((l) => l.id));
  for (const required of [
    'premier-league',
    'laliga',
    'bundesliga',
    'serie-a',
    'ligue-1',
    'liga-portugal',
    'eredivisie',
    'jupiler-pro-league',
    'austrian-bundesliga',
    'saudi-pro-league',
    'championship',
    'liga-portugal-2',
    'champions-league',
    'europa-league',
    'conference-league',
    'fa-cup',
    'efl-cup',
    'copa-del-rey',
    'dfb-pokal',
    'coppa-italia',
    'coupe-de-france',
    'taca-de-portugal',
    'taca-da-liga',
    'knvb-beker',
    'belgian-cup',
    'ofb-cup',
    'saudi-king-cup',
    'world-cup',
    'euro',
    'uefa-nations-league',
    'copa-america',
    'afcon',
    'asian-cup',
    'gold-cup',
    'concacaf-nations-league',
    'ofc-nations-cup',
  ]) {
    assert.ok(ids.has(required), `Missing league ${required}`);
  }
});

test('parseFlashscoreFeed extracts stage, fixture, and result fields', () => {
  const sampleFeed =
    'SA÷1¬~ZA÷EUROPE: Champions League - League phase¬ZY÷Europe¬' +
    '~AA÷abc12345¬AD÷1796155200¬AB÷3¬ER÷Round 5¬PX÷tHome¬JA÷pHome¬AE÷Arsenal¬WM÷ARS¬OA÷home.png¬PY÷tAway¬JB÷pAway¬AF÷Bayern¬WN÷BAY¬OB÷away.png¬AG÷2¬AH÷1¬BC÷1¬BD÷0¬MW÷16|625¬' +
    '~AA÷def67890¬AD÷1796241600¬AB÷1¬ER÷Round 6¬PX÷tHome¬JA÷pH2¬AE÷Arsenal¬WM÷ARS¬PY÷tAway¬JB÷pA2¬AF÷Bayern¬WN÷BAY¬MW÷16¬';

  const parsed = parseFlashscoreFeed(sampleFeed, {
    id: 'champions-league',
    name: 'UEFA Champions League',
    shortName: 'UCL',
    country: 'Europe',
    flag: '🇪🇺',
    accent: '#6366f1',
    isUefa: true,
  });

  assert.equal(parsed.length, 2);
  assert.equal(parsed[0].eventId, 'abc12345');
  assert.equal(parsed[0].score.home, 2);
  assert.equal(parsed[0].score.away, 1);
  assert.equal(parsed[0].isQualification, false);
  assert.equal(parsed[1].eventId, 'def67890');
  assert.equal(parsed[1].score, null);
  assert.equal(parsed[1].home.id, 'tHome');
  assert.equal(parsed[1].home.participantId, 'pH2');
});

test('parseH2HFeed extracts overall, venue, and head-to-head match records', () => {
  const sample =
    'SA÷1¬~KA÷Overall¬' +
    '~KB÷Last matches: Alpha¬~KC÷1795878000¬KP÷m1¬KF÷Premier League¬KI÷PL¬FH÷Alpha¬FK÷Gamma¬KU÷2¬KT÷1¬WIS÷w¬KS÷home¬' +
    '~KB÷Last matches: Beta¬~KC÷1795879000¬KP÷m2¬KF÷Premier League¬KI÷PL¬FH÷Delta¬FK÷Beta¬KU÷1¬KT÷1¬WIS÷d¬KS÷away¬' +
    '~KB÷Head-to-head matches¬~KC÷1767031200¬KP÷m3¬KF÷Championship¬KI÷CHA¬FH÷Alpha¬FK÷Beta¬KU÷3¬KT÷0¬' +
    '~KA÷Alpha - Home¬~KB÷Last matches: Alpha¬~KC÷1795273200¬KP÷m4¬KF÷Premier League¬KI÷PL¬FH÷Alpha¬FK÷Epsilon¬KU÷1¬KT÷0¬WIS÷w¬KS÷home¬' +
    '~KA÷Beta - Away¬~KB÷Last matches: Beta¬~KC÷1795273300¬KP÷m5¬KF÷Premier League¬KI÷PL¬FH÷Zeta¬FK÷Beta¬KU÷2¬KT÷0¬WIS÷l¬KS÷away¬';

  const parsed = parseH2HFeed(sample);
  assert.equal(parsed.overall.homeLast.length, 1);
  assert.equal(parsed.overall.homeLast[0].homeGoals, 2);
  assert.equal(parsed.overall.homeLast[0].result, 'W');
  assert.equal(parsed.overall.awayLast.length, 1);
  assert.equal(parsed.overall.awayLast[0].result, 'D');
  assert.equal(parsed.overall.h2h.length, 1);
  assert.equal(parsed.overall.h2h[0].competition, 'Championship');
  assert.equal(parsed.venue.homeLast.length, 1);
  assert.equal(parsed.venue.awayLast.length, 1);
});

test('Poisson model & buildMultiAccumulator select coherent legs across risk profiles without odds', () => {
  const mkRes = (id, hId, hName, aId, aName, hg, ag, daysAgo) => ({
    eventId: id,
    kickoffTs: Date.now() - daysAgo * 86400000,
    kickoffIso: new Date(Date.now() - daysAgo * 86400000).toISOString(),
    round: 'Round 1',
    isQualification: false,
    home: { id: hId, name: hName, shortName: hName.slice(0, 3).toUpperCase(), logo: null },
    away: { id: aId, name: aName, shortName: aName.slice(0, 3).toUpperCase(), logo: null },
    score: { home: hg, away: ag },
  });

  const results = [
    mkRes('r1', 't1', 'Alpha', 't2', 'Beta', 3, 1, 2),
    mkRes('r2', 't1', 'Alpha', 't3', 'Gamma', 2, 0, 9),
    mkRes('r3', 't4', 'Delta', 't2', 'Beta', 2, 1, 5),
    mkRes('r4', 't3', 'Gamma', 't2', 'Beta', 1, 0, 14),
    mkRes('r5', 't1', 'Alpha', 't4', 'Delta', 2, 1, 18),
    mkRes('r6', 't2', 'Beta', 't4', 'Delta', 0, 2, 22),
  ];

  const stats = buildLeagueStats(results);
  const mkFx = (eventId, hId, hName, aId, aName, offsetHours) => {
    const fx = {
      eventId,
      leagueId: 'premier-league',
      leagueName: 'Premier League',
      leagueShort: 'EPL',
      leagueFlag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
      country: 'England',
      round: 'Round 10',
      kickoffTs: Date.now() + offsetHours * 3600000,
      kickoffIso: new Date(Date.now() + offsetHours * 3600000).toISOString(),
      home: { id: hId, name: hName, shortName: hName.slice(0, 3).toUpperCase(), logo: null },
      away: { id: aId, name: aName, shortName: aName.slice(0, 3).toUpperCase(), logo: null },
    };
    fx.prediction = predictFixture(fx, stats);
    return fx;
  };

  const fixtures = [
    mkFx('f1', 't1', 'Alpha', 't2', 'Beta', 4),
    mkFx('f2', 't4', 'Delta', 't3', 'Gamma', 8),
    mkFx('f3', 't3', 'Gamma', 't2', 'Beta', 12),
    mkFx('f4', 't1', 'Alpha', 't4', 'Delta', 20),
    mkFx('f5', 't2', 'Beta', 't3', 'Gamma', 28),
  ];

  const lowAcca = buildMultiAccumulator(fixtures, { count: 3, risk: 'low' });
  const medAcca = buildMultiAccumulator(fixtures, { count: 3, risk: 'medium' });
  const highAcca = buildMultiAccumulator(fixtures, { count: 3, risk: 'high' });
  const vHighAcca = buildMultiAccumulator(fixtures, { count: 3, risk: 'very_high' });

  assert.equal(lowAcca.actualCount, 3);
  assert.equal(medAcca.actualCount, 3);
  assert.equal(highAcca.actualCount, 3);
  assert.equal(vHighAcca.actualCount, 3);

  assert.ok(lowAcca.avgLegProbPct > medAcca.avgLegProbPct);
  assert.ok(medAcca.avgLegProbPct > highAcca.avgLegProbPct);
  assert.ok(highAcca.avgLegProbPct > vHighAcca.avgLegProbPct);
  assert.ok(lowAcca.combinedWinProbPct > vHighAcca.combinedWinProbPct);

  // Exclusion and count clamping
  const excludedAcca = buildMultiAccumulator(fixtures, {
    count: 25,
    risk: 'medium',
    excludeEventIds: ['f1'],
  });
  assert.equal(excludedAcca.requestedCount, 20);
  assert.equal(excludedAcca.actualCount, 4);
  assert.ok(!excludedAcca.picks.some((p) => p.eventId === 'f1'));
});


test('Vercel api/index handler routes rewritten paths and sets CDN cache headers', async () => {
  const { default: handler } = await import('../api/index.js');

  const runMock = (url) =>
    new Promise((resolve) => {
      let statusCode = 0;
      let headers = {};
      let body = '';
      const req = { url, method: 'GET', headers: { host: 'pitchedge.vercel.app' } };
      const res = {
        headersSent: false,
        writeHead(s, h) {
          statusCode = s;
          headers = h || {};
          this.headersSent = true;
        },
        end(chunk = '') {
          body += chunk;
          resolve({ statusCode, headers, json: JSON.parse(body) });
        },
      };
      handler(req, res);
    });

  const health = await runMock('/api/index.js?__route=/api/health');
  assert.equal(health.statusCode, 200);
  assert.equal(health.json.ok, true);
  assert.equal(health.headers['Cache-Control'], 'no-store');

  const leagues = await runMock('/api/index.js?__route=/api/leagues');
  assert.equal(leagues.statusCode, 200);
  assert.equal(leagues.json.leagues.length, 36);
  assert.ok(leagues.headers['Cache-Control'].includes('s-maxage=3600'));
});

test('evaluateMarketOutcome settles 1X2, DC, DNB, O/U, and BTTS accurately', () => {
  assert.equal(evaluateMarketOutcome('1x2:1', 2, 1), 'won');
  assert.equal(evaluateMarketOutcome('1x2:X', 2, 2), 'won');
  assert.equal(evaluateMarketOutcome('1x2:2', 2, 1), 'lost');
  assert.equal(evaluateMarketOutcome('dc:1X', 1, 1), 'won');
  assert.equal(evaluateMarketOutcome('dc:X2', 2, 0), 'lost');
  assert.equal(evaluateMarketOutcome('dnb:1', 1, 1), 'push');
  assert.equal(evaluateMarketOutcome('dnb:2', 0, 2), 'won');
  assert.equal(evaluateMarketOutcome('ou:over25', 2, 1), 'won');
  assert.equal(evaluateMarketOutcome('ou:under25', 1, 1), 'won');
  assert.equal(evaluateMarketOutcome('ou:over35', 2, 1), 'lost');
  assert.equal(evaluateMarketOutcome('btts:yes', 1, 2), 'won');
  assert.equal(evaluateMarketOutcome('btts:no', 3, 0), 'won');
});

test('computeLeagueTrends, walk-forward backtest, smart filters, and daily highlights', () => {
  const results = [];
  const teams = [
    ['t1', 'Alpha'],
    ['t2', 'Beta'],
    ['t3', 'Gamma'],
    ['t4', 'Delta'],
  ];
  let idx = 0;
  for (let round = 1; round <= 8; round++) {
    for (let i = 0; i < teams.length; i++) {
      for (let j = 0; j < teams.length; j++) {
        if (i === j) continue;
        idx += 1;
        const hg = (i + round) % 3 === 0 ? 3 : 1;
        const ag = (j + round) % 2 === 0 ? 1 : 0;
        results.push({
          eventId: `m${idx}`,
          kickoffTs: Date.now() - (100 - idx) * 86400000,
          kickoffIso: new Date(Date.now() - (100 - idx) * 86400000).toISOString(),
          round: `Round ${round}`,
          isQualification: false,
          home: { id: teams[i][0], name: teams[i][1], shortName: teams[i][1].slice(0, 3).toUpperCase() },
          away: { id: teams[j][0], name: teams[j][1], shortName: teams[j][1].slice(0, 3).toUpperCase() },
          score: { home: hg, away: ag, homeHt: ag > hg ? 1 : 0, awayHt: ag > 0 ? 1 : 0 },
        });
      }
    }
  }

  const trends = computeLeagueTrends(results);
  assert.equal(trends.matchCount, results.length);
  assert.equal(trends.homeWinPct + trends.drawPct + trends.awayWinPct, 100);
  assert.equal(trends.htMatchCount, results.length);

  const bt = computeLeagueBacktest(results, { minPriorMatches: 12 });
  assert.ok(bt.evaluatedMatches > 0);
  assert.ok(bt.byRisk.low.settled > 0);
  const agg = aggregateBacktestReports([bt, bt]);
  assert.equal(agg.evaluatedMatches, bt.evaluatedMatches * 2);

  const stats = buildLeagueStats(results);
  const now = Date.now();
  const mkFx = (eventId, hIdx, aIdx, hoursAhead) => {
    const fx = {
      eventId,
      leagueId: 'premier-league',
      leagueName: 'Premier League',
      leagueShort: 'EPL',
      leagueFlag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
      country: 'England',
      round: 'Round 9',
      kickoffTs: now + hoursAhead * 3600000,
      kickoffIso: new Date(now + hoursAhead * 3600000).toISOString(),
      home: { id: teams[hIdx][0], name: teams[hIdx][1], shortName: teams[hIdx][1].slice(0, 3).toUpperCase() },
      away: { id: teams[aIdx][0], name: teams[aIdx][1], shortName: teams[aIdx][1].slice(0, 3).toUpperCase() },
    };
    fx.prediction = predictFixture(fx, stats);
    return fx;
  };

  const fixtures = [
    mkFx('u1', 0, 1, 2),
    mkFx('u2', 1, 2, 2.5),
    mkFx('u3', 2, 3, 5),
    mkFx('u4', 3, 0, 8),
  ];

  const goalsOnly = buildMultiAccumulator(fixtures, {
    count: 3,
    risk: 'medium',
    marketFocus: 'goals',
  });
  assert.ok(goalsOnly.picks.every((p) => p.key.startsWith('ou:') || p.key.startsWith('btts:')));

  const resultOnly = buildMultiAccumulator(fixtures, {
    count: 3,
    risk: 'medium',
    marketFocus: 'result',
  });
  assert.ok(
    resultOnly.picks.every(
      (p) => p.key.startsWith('1x2:') || p.key.startsWith('dc:') || p.key.startsWith('dnb:'),
    ),
  );

  const staggeredAcca = buildMultiAccumulator(fixtures, {
    count: 4,
    risk: 'medium',
    staggered: true,
  });
  // u1 (2h) and u2 (2.5h) overlap, so at most 3 non-overlapping picks
  assert.equal(staggeredAcca.actualCount, 3);

  const highlights = computeDailyHighlights(fixtures);
  assert.equal(highlights.length, 4);
  assert.equal(new Set(highlights.map((h) => h.fixture.eventId)).size, 4);
});

test('normalizeOddsPayload filters PT bookmakers and maps byKey + marketFairProb', () => {
  const payload = {
    data: {
      findOddsByEventId: {
        settings: {
          bookmakers: [
            { bookmaker: { id: 545, name: 'Betano.pt' } },
            { bookmaker: { id: 447, name: 'Betclic.pt' } },
            { bookmaker: { id: 16, name: 'bet365' } },
          ],
        },
        odds: [
          {
            bookmakerId: 545,
            bettingScope: 'FULL_TIME',
            bettingType: 'HOME_DRAW_AWAY',
            odds: [
              { eventParticipantId: 'pH', value: '2.00', opening: '2.20', active: true },
              { eventParticipantId: null, value: '3.40', opening: '3.40', active: true },
              { eventParticipantId: 'pA', value: '3.80', opening: '3.50', active: true },
            ],
          },
          {
            bookmakerId: 16,
            bettingScope: 'FULL_TIME',
            bettingType: 'HOME_DRAW_AWAY',
            odds: [
              { eventParticipantId: 'pH', value: '2.50', opening: '2.50', active: true },
              { eventParticipantId: null, value: '3.50', opening: '3.50', active: true },
              { eventParticipantId: 'pA', value: '3.00', opening: '3.00', active: true },
            ],
          },
          {
            bookmakerId: 447,
            bettingScope: 'FIRST_HALF',
            bettingType: 'OVER_UNDER',
            odds: [
              { handicap: { value: '0.5' }, selection: 'OVER', value: '1.42', active: true },
              { handicap: { value: '0.5' }, selection: 'UNDER', value: '2.75', active: true },
            ],
          },
        ],
      },
    },
  };

  const ptOnly = normalizeOddsPayload(payload, 'pH', 'pA', { region: 'pt' });
  assert.equal(ptOnly.available, true);
  assert.equal(ptOnly.bookmakerCount, 2);
  assert.equal(ptOnly.byKey['1x2:1'].bestOdds, 2.0);
  assert.equal(ptOnly.byKey['1x2:1'].bestBookmaker, 'Betano.pt');
  assert.ok(ptOnly.byKey['1x2:1'].movePct < 0);
  assert.ok(ptOnly.byKey['1x2:1'].marketFairProb > 0.45 && ptOnly.byKey['1x2:1'].marketFairProb < 0.55);
  assert.equal(ptOnly.byKey['ht:over05'].bestOdds, 1.42);

  const globalOdds = normalizeOddsPayload(payload, 'pH', 'pA', { region: 'global' });
  assert.equal(globalOdds.bookmakerCount, 3);
  assert.equal(globalOdds.byKey['1x2:1'].bestOdds, 2.5);

  const betanoOnly = normalizeOddsPayload(payload, 'pH', 'pA', {
    region: 'pt',
    allowedBookmakerIds: ['545'],
  });
  assert.equal(betanoOnly.bookmakerCount, 1);
  assert.equal(betanoOnly.byKey['1x2:1'].bestBookmaker, 'Betano.pt');
  assert.equal(betanoOnly.byKey['ht:over05'], undefined);
});

test('expanded markets, joint combos, rest days, targetOdd builder, system bets & backtest metrics', () => {
  const now = Date.now();
  const mkRes = (id, hId, hName, aId, aName, hg, ag, daysAgo, hHt = 1, aHt = 0) => ({
    eventId: id,
    kickoffTs: now - daysAgo * 86400000,
    kickoffIso: new Date(now - daysAgo * 86400000).toISOString(),
    round: 'Round 1',
    isQualification: false,
    home: { id: hId, name: hName, shortName: hName.slice(0, 3).toUpperCase(), logo: null },
    away: { id: aId, name: aName, shortName: aName.slice(0, 3).toUpperCase(), logo: null },
    score: { home: hg, away: ag, homeHt: hHt, awayHt: aHt },
  });

  const results = [];
  const teams = [['t1', 'Alpha'], ['t2', 'Beta'], ['t3', 'Gamma'], ['t4', 'Delta']];
  let idx = 0;
  for (let round = 1; round <= 6; round++) {
    for (let i = 0; i < teams.length; i++) {
      for (let j = 0; j < teams.length; j++) {
        if (i === j) continue;
        idx += 1;
        results.push(mkRes(`x${idx}`, teams[i][0], teams[i][1], teams[j][0], teams[j][1], i === 0 ? 2 : 1, j === 1 ? 0 : 1, 75 - idx));
      }
    }
  }
  const stats = buildLeagueStats(results);
  const lastMatchMap = computeTeamLastMatchMap([results]);

  const mkFx = (eventId, hIdx, aIdx, leagueId = 'premier-league', extra = {}) => {
    const fx = {
      eventId,
      leagueId,
      leagueName: leagueId,
      leagueShort: leagueId.slice(0, 3).toUpperCase(),
      leagueFlag: '⚽',
      country: 'England',
      round: 'Round 10',
      kickoffTs: now + 2 * 86400000,
      kickoffIso: new Date(now + 2 * 86400000).toISOString(),
      home: { id: teams[hIdx][0], name: teams[hIdx][1], shortName: teams[hIdx][1].slice(0, 3).toUpperCase(), logo: null },
      away: { id: teams[aIdx][0], name: teams[aIdx][1], shortName: teams[aIdx][1].slice(0, 3).toUpperCase(), logo: null },
      ...extra,
    };
    fx.prediction = predictFixture(fx, stats, null, { lastMatchMap });
    return fx;
  };

  const fixtures = [
    mkFx('fx1', 0, 1, 'premier-league'),
    mkFx('fx2', 2, 3, 'premier-league'),
    mkFx('fx3', 1, 3, 'laliga'),
    mkFx('fx4', 0, 2, 'fa-cup', { isCup: true }),
  ];

  // Check new matrix-derived probabilities & coherence
  const p = fixtures[0].prediction.probs;
  assert.ok(p.combo1Over15 <= p['1']);
  assert.ok(p.combo1XUnder35 <= p['1X']);
  assert.ok(p.homeOver05 > p.homeOver15);
  assert.ok(p.htOver05 > p.htOver15);
  assert.ok(fixtures[0].prediction.restDays.home !== null);

  // Settle expanded markets
  assert.equal(evaluateMarketOutcome('ah:home_-1.0', 2, 1), 'push');
  assert.equal(evaluateMarketOutcome('ah:home_-1.0', 3, 1), 'won');
  assert.equal(evaluateMarketOutcome('ah:home_-1.5', 2, 0), 'won');
  assert.equal(evaluateMarketOutcome('team:home_over15', 2, 0), 'won');
  assert.equal(evaluateMarketOutcome('combo:1_over15', 2, 0), 'won');
  assert.equal(evaluateMarketOutcome('combo:1_over15', 1, 0), 'lost');
  assert.equal(evaluateMarketOutcome('ht:1', 2, 2, { homeHt: 1, awayHt: 0 }), 'won');
  assert.equal(evaluateMarketOutcome('ht:over05', 0, 0, { homeHt: 0, awayHt: 0 }), 'lost');

  // EV blending
  const ev = evaluateMarketOdds(0.6, { bestOdds: 2.1, bestBookmaker: 'Betano.pt', avgOdds: 2.0, marketFairProb: 0.5 }, 0.4);
  assert.equal(ev.blendedProb, 0.56);
  assert.ok(ev.evPct > 15);
  assert.ok(ev.quarterKellyPct > 0);

  // Builder filters: maxPerLeague, excludeCupsIntl, excludeTeamIds, target_odds, marketFocus
  const filteredAcca = buildMultiAccumulator(fixtures, {
    count: 5,
    risk: 'medium',
    maxPerLeague: 1,
    excludeCupsIntl: true,
    excludeTeamIds: ['t4'],
  });
  assert.ok(!filteredAcca.picks.some((pk) => pk.leagueId === 'fa-cup'));
  assert.ok(!filteredAcca.picks.some((pk) => pk.home.id === 't4' || pk.away.id === 't4'));
  assert.equal(filteredAcca.actualCount, 1);

  const targetAcca = buildMultiAccumulator(fixtures, {
    targetMode: 'target_odds',
    targetOdd: 3.0,
    risk: 'medium',
  });
  assert.ok(targetAcca.actualCount >= 2);
  assert.ok(targetAcca.totalFairOdd >= 2.0);

  const comboAcca = buildMultiAccumulator(fixtures, { count: 2, risk: 'medium', marketFocus: 'combos' });
  assert.ok(comboAcca.picks.every((pk) => pk.key.startsWith('combo:')));

  const htAcca = buildMultiAccumulator(fixtures, { count: 2, risk: 'medium', marketFocus: 'ht' });
  assert.ok(htAcca.picks.every((pk) => pk.key.startsWith('ht:')));

  // System combinations 2/3
  const sys = computeSystemCombinations(
    [
      { prob: 0.7, bookieOdd: 1.5 },
      { prob: 0.65, bookieOdd: 1.6 },
      { prob: 0.6, bookieOdd: 1.75 },
    ],
    2,
    9,
  );
  assert.equal(sys.comboCount, 3);
  assert.equal(sys.stakePerCombo, 3);
  assert.ok(sys.atLeastKProbPct > 65);

  // Backtest Brier & LogLoss
  const bt = computeLeagueBacktest(results, { minPriorMatches: 12 });
  assert.ok(Number.isFinite(bt.brierScore) && bt.brierScore > 0);
  assert.ok(Number.isFinite(bt.logLoss) && bt.logLoss > 0);
  const agg = aggregateBacktestReports([bt, bt]);
  assert.equal(agg.brierScore, bt.brierScore);
});
