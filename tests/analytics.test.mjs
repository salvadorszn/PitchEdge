import test from 'node:test';
import assert from 'node:assert/strict';
import { parseFlashscoreFeed, normalizeOddsPayload, parseH2HFeed } from '../src/flashscore.mjs';
import {
  buildLeagueStats,
  predictFixture,
  evaluateFixtureValue,
} from '../src/analytics.mjs';
import { LEAGUES } from '../src/leagues.mjs';

test('LEAGUES covers all 10 requested competitions', () => {
  assert.equal(LEAGUES.length, 10);
  const ids = new Set(LEAGUES.map((l) => l.id));
  for (const required of [
    'premier-league',
    'laliga',
    'bundesliga',
    'serie-a',
    'ligue-1',
    'liga-portugal',
    'eredivisie',
    'champions-league',
    'europa-league',
    'conference-league',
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

test('normalizeOddsPayload keeps only Betano and Betclic odds across markets', () => {
  const payload = {
    data: {
      findOddsByEventId: {
        settings: {
          bookmakers: [
            { bookmaker: { id: 545, name: 'Betano.pt' } },
            { bookmaker: { id: 447, name: 'Betclic.pt' } },
            { bookmaker: { id: 595, name: 'Solverde.pt' } },
            { bookmaker: { id: 16, name: 'bet365' } },
          ],
        },
        odds: [
          {
            bookmakerId: 545,
            bettingType: 'HOME_DRAW_AWAY',
            bettingScope: 'FULL_TIME',
            odds: [
              { eventParticipantId: 'pH', value: '2.10', opening: '2.25', active: true },
              { eventParticipantId: null, value: '3.40', opening: '3.30', active: true },
              { eventParticipantId: 'pA', value: '3.50', opening: '3.20', active: true },
            ],
          },
          {
            bookmakerId: 447,
            bettingType: 'HOME_DRAW_AWAY',
            bettingScope: 'FULL_TIME',
            odds: [
              { eventParticipantId: 'pH', value: '2.20', opening: '2.30', active: true },
              { eventParticipantId: null, value: '3.35', opening: '3.30', active: true },
              { eventParticipantId: 'pA', value: '3.40', opening: '3.25', active: true },
            ],
          },
          {
            // Non-Betano/Betclic bookmaker with higher odds must be ignored
            bookmakerId: 595,
            bettingType: 'HOME_DRAW_AWAY',
            bettingScope: 'FULL_TIME',
            odds: [
              { eventParticipantId: 'pH', value: '2.95', opening: '2.95', active: true },
              { eventParticipantId: null, value: '3.90', opening: '3.90', active: true },
              { eventParticipantId: 'pA', value: '4.10', opening: '4.10', active: true },
            ],
          },
          {
            bookmakerId: 16,
            bettingType: 'OVER_UNDER',
            bettingScope: 'FULL_TIME',
            odds: [
              { selection: 'OVER', handicap: { value: '2.5' }, value: '2.40', opening: '2.40', active: true },
              { selection: 'UNDER', handicap: { value: '2.5' }, value: '2.40', opening: '2.40', active: true },
            ],
          },
          {
            bookmakerId: 545,
            bettingType: 'OVER_UNDER',
            bettingScope: 'FULL_TIME',
            odds: [
              { selection: 'OVER', handicap: { value: '2.5' }, value: '1.90', opening: '1.95', active: true },
              { selection: 'UNDER', handicap: { value: '2.5' }, value: '1.90', opening: '1.85', active: true },
            ],
          },
          {
            bookmakerId: 447,
            bettingType: 'BOTH_TEAMS_TO_SCORE',
            bettingScope: 'FULL_TIME',
            odds: [
              { bothTeamsToScore: true, value: '1.80', opening: '1.85', active: true },
              { bothTeamsToScore: false, value: '1.95', opening: '1.90', active: true },
            ],
          },
          {
            bookmakerId: 545,
            bettingType: 'DOUBLE_CHANCE',
            bettingScope: 'FULL_TIME',
            odds: [
              { eventParticipantId: 'pH', value: '1.30', opening: '1.32', active: true },
              { eventParticipantId: null, value: '1.28', opening: '1.28', active: true },
              { eventParticipantId: 'pA', value: '1.70', opening: '1.65', active: true },
            ],
          },
          {
            bookmakerId: 447,
            bettingType: 'DRAW_NO_BET',
            bettingScope: 'FULL_TIME',
            odds: [
              { eventParticipantId: 'pH', value: '1.52', opening: '1.58', active: true },
              { eventParticipantId: 'pA', value: '2.45', opening: '2.35', active: true },
            ],
          },
        ],
      },
    },
  };

  const norm = normalizeOddsPayload(payload, 'pH', 'pA');
  assert.equal(norm.available, true);
  assert.equal(norm.bookmakerCount, 2);
  assert.equal(norm.markets['1x2']['1'].bestOdds, 2.2);
  assert.equal(norm.markets['1x2']['1'].bestBookmaker, 'Betclic.pt');
  assert.equal(norm.markets['1x2']['1'].quotes.length, 2);
  assert.ok(norm.markets['1x2']['1'].movePct < 0); // shortened from opening
  assert.equal(norm.markets.overUnder['2.5'].over.bestOdds, 1.9);
  assert.equal(norm.markets.btts.yes.bestOdds, 1.8);
  assert.equal(norm.markets.doubleChance['1X'].bestOdds, 1.3);
  assert.equal(norm.markets.dnb['1'].bestOdds, 1.52);
});

test('Poisson model & value evaluator output coherent probabilities and +EV signals', () => {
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
  const fixture = {
    eventId: 'upcoming1',
    home: { id: 't1', name: 'Alpha', shortName: 'ALP' },
    away: { id: 't2', name: 'Beta', shortName: 'BET' },
  };
  const pred = predictFixture(fixture, stats);

  const sum1x2 = pred.probs['1'] + pred.probs.X + pred.probs['2'];
  assert.ok(Math.abs(sum1x2 - 1) < 0.005, `1X2 sum was ${sum1x2}`);
  assert.ok(pred.probs['1'] > pred.probs['2']);
  assert.ok(Math.abs(pred.probs.over25 + pred.probs.under25 - 1) < 0.005);

  const mockOdds = {
    available: true,
    markets: {
      '1x2': {
        '1': { bestOdds: 2.5, bestBookmaker: 'bet365', avgOdds: 2.4, movePct: -6.2, marketFairProb: 0.41 },
        X: { bestOdds: 3.4, bestBookmaker: 'bet365', avgOdds: 3.3, movePct: 0, marketFairProb: 0.29 },
        '2': { bestOdds: 3.1, bestBookmaker: 'bet365', avgOdds: 3.0, movePct: 2.0, marketFairProb: 0.30 },
      },
      overUnder: {},
      btts: {},
      doubleChance: {},
      dnb: {},
    },
  };

  const val = evaluateFixtureValue(fixture, pred, mockOdds);
  assert.ok(val.bestValueBet);
  assert.equal(val.bestValueBet.key, '1x2:1');
  assert.ok(val.bestValueBet.evPct > 0);
  assert.ok(val.bestValueBet.kellyPct > 0 && val.bestValueBet.kellyPct <= 5);
  assert.equal(val.hasSteam, true);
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

test('normalizeOddsPayload populates scopes with handicaps, HT/FT, odd/even, and correct score', () => {
  const payload = {
    data: {
      findOddsByEventId: {
        settings: {
          bookmakers: [
            { bookmaker: { id: 545, name: 'Betano.pt' } },
            { bookmaker: { id: 447, name: 'Betclic.pt' } },
          ],
        },
        odds: [
          {
            bookmakerId: 545,
            bettingType: 'HOME_DRAW_AWAY',
            bettingScope: 'FIRST_HALF',
            odds: [
              { eventParticipantId: 'pH', value: '2.75', opening: '2.70', active: true },
              { eventParticipantId: null, value: '2.15', opening: '2.20', active: true },
              { eventParticipantId: 'pA', value: '3.60', opening: '3.50', active: true },
            ],
          },
          {
            bookmakerId: 447,
            bettingType: 'ASIAN_HANDICAP',
            bettingScope: 'FULL_TIME',
            odds: [
              { eventParticipantId: 'pH', handicap: { value: '-0.5' }, value: '2.18', opening: '1.96', active: true },
              { eventParticipantId: 'pA', handicap: { value: '0.5' }, value: '1.48', opening: '1.48', active: true },
            ],
          },
          {
            bookmakerId: 545,
            bettingType: 'EUROPEAN_HANDICAP',
            bettingScope: 'FULL_TIME',
            odds: [
              { eventParticipantId: 'pH', handicap: { value: '1.0' }, value: '1.40', opening: '1.38', active: true },
              { eventParticipantId: null, handicap: { value: '1.0' }, value: '4.00', opening: '4.15', active: true },
              { eventParticipantId: 'pA', handicap: { value: '-1.0' }, value: '5.10', opening: '5.10', active: true },
            ],
          },
          {
            bookmakerId: 447,
            bettingType: 'HALF_FULL_TIME',
            bettingScope: 'FULL_TIME',
            odds: [{ winner: '1/1', value: '3.78', opening: '3.43', active: true }],
          },
          {
            bookmakerId: 447,
            bettingType: 'ODD_OR_EVEN',
            bettingScope: 'FULL_TIME',
            odds: [
              { selection: 'ODD', value: '1.76', opening: '1.75', active: true },
              { selection: 'EVEN', value: '1.64', opening: '1.65', active: true },
            ],
          },
          {
            bookmakerId: 545,
            bettingType: 'CORRECT_SCORE',
            bettingScope: 'FULL_TIME',
            odds: [{ score: '1:0', value: '7.50', opening: '7.20', active: true }],
          },
        ],
      },
    },
  };

  const norm = normalizeOddsPayload(payload, 'pH', 'pA');
  assert.equal(norm.scopes.FIRST_HALF['1x2']['1'].bestOdds, 2.75);
  assert.equal(norm.scopes.FULL_TIME.asianHandicap['-0.5'].home.bestOdds, 2.18);
  assert.equal(norm.scopes.FULL_TIME.asianHandicap['-0.5'].away.bestOdds, 1.48);
  assert.equal(norm.scopes.FULL_TIME.europeanHandicap['+1']['1'].bestOdds, 1.4);
  assert.equal(norm.scopes.FULL_TIME.europeanHandicap['+1'].X.bestOdds, 4.0);
  assert.equal(norm.scopes.FULL_TIME.europeanHandicap['+1']['2'].bestOdds, 5.1);
  assert.equal(norm.scopes.FULL_TIME.halfFullTime['1/1'].bestOdds, 3.78);
  assert.equal(norm.scopes.FULL_TIME.oddEven.odd.bestOdds, 1.76);
  assert.equal(norm.scopes.FULL_TIME.correctScore['1:0'].bestOdds, 7.5);
});
