import test from 'node:test';
import assert from 'node:assert/strict';
import { parseFlashscoreFeed, normalizeOddsPayload } from '../src/flashscore.mjs';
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

test('normalizeOddsPayload maps 1X2, O/U, BTTS, Double Chance, and DNB accurately', () => {
  const payload = {
    data: {
      findOddsByEventId: {
        settings: {
          bookmakers: [
            { bookmaker: { id: 16, name: 'bet365' } },
            { bookmaker: { id: 625, name: 'Unibetuk' } },
          ],
        },
        odds: [
          {
            bookmakerId: 16,
            bettingType: 'HOME_DRAW_AWAY',
            bettingScope: 'FULL_TIME',
            odds: [
              { eventParticipantId: 'pH', value: '2.10', opening: '2.25', active: true },
              { eventParticipantId: null, value: '3.40', opening: '3.30', active: true },
              { eventParticipantId: 'pA', value: '3.50', opening: '3.20', active: true },
            ],
          },
          {
            bookmakerId: 625,
            bettingType: 'HOME_DRAW_AWAY',
            bettingScope: 'FULL_TIME',
            odds: [
              { eventParticipantId: 'pH', value: '2.20', opening: '2.30', active: true },
              { eventParticipantId: null, value: '3.35', opening: '3.30', active: true },
              { eventParticipantId: 'pA', value: '3.40', opening: '3.25', active: true },
            ],
          },
          {
            bookmakerId: 16,
            bettingType: 'OVER_UNDER',
            bettingScope: 'FULL_TIME',
            odds: [
              { selection: 'OVER', handicap: { value: '2.5' }, value: '1.90', opening: '1.95', active: true },
              { selection: 'UNDER', handicap: { value: '2.5' }, value: '1.90', opening: '1.85', active: true },
            ],
          },
          {
            bookmakerId: 16,
            bettingType: 'BOTH_TEAMS_TO_SCORE',
            bettingScope: 'FULL_TIME',
            odds: [
              { bothTeamsToScore: true, value: '1.80', opening: '1.85', active: true },
              { bothTeamsToScore: false, value: '1.95', opening: '1.90', active: true },
            ],
          },
          {
            bookmakerId: 16,
            bettingType: 'DOUBLE_CHANCE',
            bettingScope: 'FULL_TIME',
            odds: [
              { eventParticipantId: 'pH', value: '1.30', opening: '1.32', active: true },
              { eventParticipantId: null, value: '1.28', opening: '1.28', active: true },
              { eventParticipantId: 'pA', value: '1.70', opening: '1.65', active: true },
            ],
          },
          {
            bookmakerId: 16,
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
  assert.equal(norm.markets['1x2']['1'].bestBookmaker, 'Unibetuk');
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
