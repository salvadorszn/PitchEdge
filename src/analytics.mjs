/**
 * Build team statistics, league tables, and Dixon-Coles Poisson probabilities
 * from Flashscore match results, and evaluate Flashscore odds for +EV value.
 */

function createEmptySplit() {
  return {
    played: 0,
    wins: 0,
    draws: 0,
    losses: 0,
    gf: 0,
    ga: 0,
    cleanSheets: 0,
    btts: 0,
    over15: 0,
    over25: 0,
    over35: 0,
    weightedGf: 0,
    weightedGa: 0,
    weightSum: 0,
  };
}

function createTeamRecord(teamMeta) {
  return {
    id: teamMeta.id,
    name: teamMeta.name,
    shortName: teamMeta.shortName,
    logo: teamMeta.logo,
    overall: createEmptySplit(),
    home: createEmptySplit(),
    away: createEmptySplit(),
    form: [], // newest first
  };
}

function recordMatchToSplit(split, gf, ga, weight) {
  split.played += 1;
  split.gf += gf;
  split.ga += ga;
  split.weightedGf += gf * weight;
  split.weightedGa += ga * weight;
  split.weightSum += weight;

  if (gf > ga) split.wins += 1;
  else if (gf === ga) split.draws += 1;
  else split.losses += 1;

  if (ga === 0) split.cleanSheets += 1;
  if (gf > 0 && ga > 0) split.btts += 1;
  const total = gf + ga;
  if (total >= 2) split.over15 += 1;
  if (total >= 3) split.over25 += 1;
  if (total >= 4) split.over35 += 1;
}

function finalizeSplit(split) {
  const p = split.played || 1;
  const points = split.wins * 3 + split.draws;
  return {
    played: split.played,
    wins: split.wins,
    draws: split.draws,
    losses: split.losses,
    points,
    gf: split.gf,
    ga: split.ga,
    gd: split.gf - split.ga,
    ppg: split.played ? Number((points / p).toFixed(2)) : 0,
    avgGf: split.played ? Number((split.gf / p).toFixed(2)) : 0,
    avgGa: split.played ? Number((split.ga / p).toFixed(2)) : 0,
    weightedAvgGf:
      split.weightSum > 0 ? split.weightedGf / split.weightSum : 0,
    weightedAvgGa:
      split.weightSum > 0 ? split.weightedGa / split.weightSum : 0,
    bttsPct: split.played ? Math.round((split.btts / p) * 100) : 0,
    over15Pct: split.played ? Math.round((split.over15 / p) * 100) : 0,
    over25Pct: split.played ? Math.round((split.over25 / p) * 100) : 0,
    over35Pct: split.played ? Math.round((split.over35 / p) * 100) : 0,
    cleanSheetPct: split.played
      ? Math.round((split.cleanSheets / p) * 100)
      : 0,
  };
}

/**
 * Compute per-team statistics, league baselines, and standings table for a league.
 */
export function buildLeagueStats(results) {
  // Prefer main league/phase matches if enough exist (excludes early UEFA qualifiers)
  const nonQual = results.filter((m) => !m.isQualification && m.score);
  const sample = nonQual.length >= 12 ? nonQual : results.filter((m) => m.score);

  // Sort newest first so recency index 0 is the latest match
  const sorted = sample.slice().sort((a, b) => b.kickoffTs - a.kickoffTs);

  let totalHomeGoals = 0;
  let totalAwayGoals = 0;
  const teamMap = new Map();

  // Track per-team match index for exponential recency decay
  const teamMatchCounter = new Map();

  for (const match of sorted) {
    const hg = match.score.home;
    const ag = match.score.away;
    totalHomeGoals += hg;
    totalAwayGoals += ag;

    if (!teamMap.has(match.home.id)) {
      teamMap.set(match.home.id, createTeamRecord(match.home));
    }
    if (!teamMap.has(match.away.id)) {
      teamMap.set(match.away.id, createTeamRecord(match.away));
    }

    const homeRec = teamMap.get(match.home.id);
    const awayRec = teamMap.get(match.away.id);

    const hIdx = teamMatchCounter.get(match.home.id) || 0;
    const aIdx = teamMatchCounter.get(match.away.id) || 0;
    teamMatchCounter.set(match.home.id, hIdx + 1);
    teamMatchCounter.set(match.away.id, aIdx + 1);

    const hWeight = Math.exp(-0.08 * hIdx);
    const aWeight = Math.exp(-0.08 * aIdx);

    recordMatchToSplit(homeRec.overall, hg, ag, hWeight);
    recordMatchToSplit(homeRec.home, hg, ag, hWeight);

    recordMatchToSplit(awayRec.overall, ag, hg, aWeight);
    recordMatchToSplit(awayRec.away, ag, hg, aWeight);

    if (homeRec.form.length < 6) {
      homeRec.form.push({
        result: hg > ag ? 'W' : hg === ag ? 'D' : 'L',
        score: `${hg}-${ag}`,
        opponent: match.away.name,
        opponentShort: match.away.shortName,
        isHome: true,
        round: match.round,
        kickoffIso: match.kickoffIso,
      });
    }
    if (awayRec.form.length < 6) {
      awayRec.form.push({
        result: ag > hg ? 'W' : ag === hg ? 'D' : 'L',
        score: `${ag}-${hg}`,
        opponent: match.home.name,
        opponentShort: match.home.shortName,
        isHome: false,
        round: match.round,
        kickoffIso: match.kickoffIso,
      });
    }
  }

  const count = sorted.length || 1;
  const leagueAvgHomeGoals =
    sorted.length > 0 ? Math.max(1.05, totalHomeGoals / count) : 1.48;
  const leagueAvgAwayGoals =
    sorted.length > 0 ? Math.max(0.85, totalAwayGoals / count) : 1.18;
  const leagueAvgGoals = (leagueAvgHomeGoals + leagueAvgAwayGoals) / 2;

  const teams = new Map();
  const standings = [];

  for (const [id, rec] of teamMap.entries()) {
    const overall = finalizeSplit(rec.overall);
    const home = finalizeSplit(rec.home);
    const away = finalizeSplit(rec.away);

    // Relative attack / defense multipliers with Bayesian shrinkage toward 1.0
    const PRIOR_OVERALL = 7.0;
    const PRIOR_VENUE = 5.5;
    const clampRating = (v) => Math.max(0.62, Math.min(1.6, v));

    const attOverall = clampRating(
      (overall.weightedAvgGf * rec.overall.played + PRIOR_OVERALL * leagueAvgGoals) /
        ((rec.overall.played + PRIOR_OVERALL) * leagueAvgGoals),
    );
    const defOverall = clampRating(
      (overall.weightedAvgGa * rec.overall.played + PRIOR_OVERALL * leagueAvgGoals) /
        ((rec.overall.played + PRIOR_OVERALL) * leagueAvgGoals),
    );

    const attHome = clampRating(
      (home.weightedAvgGf * rec.home.played + PRIOR_VENUE * leagueAvgHomeGoals) /
        ((rec.home.played + PRIOR_VENUE) * leagueAvgHomeGoals),
    );
    const defHome = clampRating(
      (home.weightedAvgGa * rec.home.played + PRIOR_VENUE * leagueAvgAwayGoals) /
        ((rec.home.played + PRIOR_VENUE) * leagueAvgAwayGoals),
    );

    const attAway = clampRating(
      (away.weightedAvgGf * rec.away.played + PRIOR_VENUE * leagueAvgAwayGoals) /
        ((rec.away.played + PRIOR_VENUE) * leagueAvgAwayGoals),
    );
    const defAway = clampRating(
      (away.weightedAvgGa * rec.away.played + PRIOR_VENUE * leagueAvgHomeGoals) /
        ((rec.away.played + PRIOR_VENUE) * leagueAvgHomeGoals),
    );

    const teamObj = {
      id,
      name: rec.name,
      shortName: rec.shortName,
      logo: rec.logo,
      overall,
      home,
      away,
      form: rec.form,
      ratings: {
        attOverall,
        defOverall,
        attHome,
        defHome,
        attAway,
        defAway,
      },
    };
    teams.set(id, teamObj);
    standings.push(teamObj);
  }

  standings.sort(
    (a, b) =>
      b.overall.points - a.overall.points ||
      b.overall.gd - a.overall.gd ||
      b.overall.gf - a.overall.gf,
  );
  standings.forEach((t, i) => {
    t.rank = i + 1;
  });

  return {
    matchCount: sorted.length,
    leagueAvgHomeGoals: Number(leagueAvgHomeGoals.toFixed(3)),
    leagueAvgAwayGoals: Number(leagueAvgAwayGoals.toFixed(3)),
    teams,
    standings,
  };
}

function poissonPmf(k, lambda) {
  let num = Math.exp(-lambda);
  for (let i = 1; i <= k; i++) {
    num *= lambda / i;
  }
  return num;
}

function dixonColesTau(h, a, lambdaH, lambdaA, rho) {
  if (h === 0 && a === 0) return Math.max(0.01, 1 - lambdaH * lambdaA * rho);
  if (h === 0 && a === 1) return Math.max(0.01, 1 + lambdaH * rho);
  if (h === 1 && a === 0) return Math.max(0.01, 1 + lambdaA * rho);
  if (h === 1 && a === 1) return Math.max(0.01, 1 - rho);
  return 1;
}

/**
 * Predict match probabilities using Dixon-Coles adjusted Poisson model.
 */
export function predictFixture(fixture, leagueStats, domesticTeamPool = null) {
  const hTeam = leagueStats.teams.get(fixture.home.id);
  const aTeam = leagueStats.teams.get(fixture.away.id);

  // Domestic cross-league fallback/blend (especially valuable for UCL/UEL/UECL)
  const hDom = domesticTeamPool?.get(fixture.home.id);
  const aDom = domesticTeamPool?.get(fixture.away.id);

  const blendRating = (compVenue, compOverall, domRating, hasComp) => {
    const comp = hasComp ? 0.6 * compVenue + 0.4 * compOverall : 1.0;
    if (domRating !== undefined && domRating !== null) {
      return hasComp ? 0.65 * comp + 0.35 * domRating : domRating;
    }
    return comp;
  };

  const hAtt = blendRating(
    hTeam?.ratings.attHome ?? 1.0,
    hTeam?.ratings.attOverall ?? 1.0,
    hDom ? 0.55 * hDom.ratings.attHome + 0.45 * hDom.ratings.attOverall : null,
    Boolean(hTeam && hTeam.overall.played >= 2),
  );
  const hDef = blendRating(
    hTeam?.ratings.defHome ?? 1.0,
    hTeam?.ratings.defOverall ?? 1.0,
    hDom ? 0.55 * hDom.ratings.defHome + 0.45 * hDom.ratings.defOverall : null,
    Boolean(hTeam && hTeam.overall.played >= 2),
  );
  const aAtt = blendRating(
    aTeam?.ratings.attAway ?? 1.0,
    aTeam?.ratings.attOverall ?? 1.0,
    aDom ? 0.55 * aDom.ratings.attAway + 0.45 * aDom.ratings.attOverall : null,
    Boolean(aTeam && aTeam.overall.played >= 2),
  );
  const aDef = blendRating(
    aTeam?.ratings.defAway ?? 1.0,
    aTeam?.ratings.defOverall ?? 1.0,
    aDom ? 0.55 * aDom.ratings.defAway + 0.45 * aDom.ratings.defOverall : null,
    Boolean(aTeam && aTeam.overall.played >= 2),
  );

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const lambdaHome = clamp(
    leagueStats.leagueAvgHomeGoals * hAtt * aDef,
    0.35,
    3.6,
  );
  const lambdaAway = clamp(
    leagueStats.leagueAvgAwayGoals * aAtt * hDef,
    0.3,
    3.4,
  );

  const MAX_GOALS = 7;
  const rho = -0.07;
  const matrix = [];
  let sumProb = 0;

  for (let h = 0; h <= MAX_GOALS; h++) {
    const pH = poissonPmf(h, lambdaHome);
    const row = [];
    for (let a = 0; a <= MAX_GOALS; a++) {
      const pA = poissonPmf(a, lambdaAway);
      const p = pH * pA * dixonColesTau(h, a, lambdaHome, lambdaAway, rho);
      row.push(p);
      sumProb += p;
    }
    matrix.push(row);
  }

  let prob1 = 0;
  let probX = 0;
  let prob2 = 0;
  let probBttsYes = 0;
  let probOver05 = 0;
  let probOver15 = 0;
  let probOver25 = 0;
  let probOver35 = 0;
  const scores = [];

  for (let h = 0; h <= MAX_GOALS; h++) {
    for (let a = 0; a <= MAX_GOALS; a++) {
      const p = matrix[h][a] / sumProb;
      scores.push({ score: `${h}-${a}`, home: h, away: a, prob: p });

      if (h > a) prob1 += p;
      else if (h === a) probX += p;
      else prob2 += p;

      if (h > 0 && a > 0) probBttsYes += p;
      const total = h + a;
      if (total >= 1) probOver05 += p;
      if (total >= 2) probOver15 += p;
      if (total >= 3) probOver25 += p;
      if (total >= 4) probOver35 += p;
    }
  }

  scores.sort((a, b) => b.prob - a.prob);
  const topScores = scores.slice(0, 4).map((s) => ({
    score: s.score,
    prob: Number((s.prob * 100).toFixed(1)),
  }));

  const prob1X = prob1 + probX;
  const prob12 = prob1 + prob2;
  const probX2 = probX + prob2;
  const nonDraw = Math.max(0.01, prob1 + prob2);
  const probDnb1 = prob1 / nonDraw;
  const probDnb2 = prob2 / nonDraw;

  const r4 = (v) => Number(v.toFixed(4));
  const fair = (v) => Number((1 / Math.max(0.02, v)).toFixed(2));

  return {
    xgHome: Number(lambdaHome.toFixed(2)),
    xgAway: Number(lambdaAway.toFixed(2)),
    xgTotal: Number((lambdaHome + lambdaAway).toFixed(2)),
    topScores,
    probs: {
      '1': r4(prob1),
      X: r4(probX),
      '2': r4(prob2),
      '1X': r4(prob1X),
      '12': r4(prob12),
      X2: r4(probX2),
      dnb1: r4(probDnb1),
      dnb2: r4(probDnb2),
      bttsYes: r4(probBttsYes),
      bttsNo: r4(1 - probBttsYes),
      over05: r4(probOver05),
      under05: r4(1 - probOver05),
      over15: r4(probOver15),
      under15: r4(1 - probOver15),
      over25: r4(probOver25),
      under25: r4(1 - probOver25),
      over35: r4(probOver35),
      under35: r4(1 - probOver35),
    },
    fairOdds: {
      '1': fair(prob1),
      X: fair(probX),
      '2': fair(prob2),
      '1X': fair(prob1X),
      '12': fair(prob12),
      X2: fair(probX2),
      dnb1: fair(probDnb1),
      dnb2: fair(probDnb2),
      bttsYes: fair(probBttsYes),
      bttsNo: fair(1 - probBttsYes),
      over15: fair(probOver15),
      under15: fair(1 - probOver15),
      over25: fair(probOver25),
      under25: fair(1 - probOver25),
      over35: fair(probOver35),
      under35: fair(1 - probOver35),
    },
    homeStats: hTeam || hDom || null,
    awayStats: aTeam || aDom || null,
    sampleQuality:
      (hTeam?.overall.played || 0) >= 5 && (aTeam?.overall.played || 0) >= 5
        ? 'high'
        : (hDom?.overall.played || 0) >= 5 && (aDom?.overall.played || 0) >= 5
          ? 'domestic-blended'
          : 'early',
  };
}

function evaluateCandidate({
  key,
  market,
  label,
  modelProb,
  quote,
}) {
  if (!quote || !quote.bestOdds || quote.bestOdds <= 1.01) return null;
  const bestOdds = quote.bestOdds;
  const impliedProb = 1 / bestOdds;
  const marketFairProb = quote.marketFairProb ?? impliedProb;

  // Blend pure statistical Dixon-Coles probability with de-vigged market consensus
  // (50/50 Bayesian market-anchored prior) to account for squad talent & injuries
  // while still surfacing genuine statistical form/goal divergences.
  const calibratedProb = quote.marketFairProb
    ? 0.5 * modelProb + 0.5 * marketFairProb
    : modelProb;

  const evPct = (calibratedProb * bestOdds - 1) * 100;
  const fairOdds = Number((1 / Math.max(0.02, calibratedProb)).toFixed(2));
  const edgeVsMarketPct = (modelProb - marketFairProb) * 100;

  // Quarter-Kelly stake percentage (capped at 5% of bankroll)
  const rawKelly =
    evPct > 0
      ? ((calibratedProb * bestOdds - 1) / (bestOdds - 1)) * 0.25 * 100
      : 0;
  const kellyPct = Number(Math.min(5, Math.max(0, rawKelly)).toFixed(2));

  return {
    key,
    market,
    label,
    modelProb: Number((calibratedProb * 100).toFixed(1)),
    rawModelProb: Number((modelProb * 100).toFixed(1)),
    impliedProb: Number((impliedProb * 100).toFixed(1)),
    marketFairProb: Number((marketFairProb * 100).toFixed(1)),
    fairOdds,
    bestOdds,
    bestBookmaker: quote.bestBookmaker,
    avgOdds: quote.avgOdds,
    movePct: quote.movePct || 0,
    evPct: Number(evPct.toFixed(1)),
    edgeVsMarketPct: Number(edgeVsMarketPct.toFixed(1)),
    kellyPct,
  };
}

/**
 * Evaluate all betting markets for a fixture against Flashscore odds.
 */
export function evaluateFixtureValue(fixture, prediction, odds) {
  const candidates = [];
  const signals = [];

  const hStats = prediction.homeStats;
  const aStats = prediction.awayStats;

  if (hStats && aStats) {
    const avgBtts = (hStats.overall.bttsPct + aStats.overall.bttsPct) / 2;
    const avgOver25 = (hStats.overall.over25Pct + aStats.overall.over25Pct) / 2;
    if (avgBtts >= 62 && hStats.overall.played >= 4 && aStats.overall.played >= 4) {
      signals.push({
        type: 'btts',
        pct: Math.round(avgBtts),
        label: `BTTS Hit Rate ${Math.round(avgBtts)}%`,
      });
    }
    if (avgOver25 >= 62 && hStats.overall.played >= 4 && aStats.overall.played >= 4) {
      signals.push({
        type: 'goals',
        pct: Math.round(avgOver25),
        label: `Over 2.5 in ${Math.round(avgOver25)}%`,
      });
    }
    if (hStats.home.played >= 4 && hStats.home.ppg >= 2.2) {
      signals.push({
        type: 'form',
        side: 'home',
        teamShort: fixture.home.shortName,
        ppg: hStats.home.ppg,
        label: `${fixture.home.shortName} Home ${hStats.home.ppg} PPG`,
      });
    }
    if (aStats.away.played >= 4 && aStats.away.ppg >= 2.0) {
      signals.push({
        type: 'form',
        side: 'away',
        teamShort: fixture.away.shortName,
        ppg: aStats.away.ppg,
        label: `${fixture.away.shortName} Away ${aStats.away.ppg} PPG`,
      });
    }
  }

  if (odds?.available) {
    const m = odds.markets;
    const p = prediction.probs;

    const specs = [
      ['1x2:1', '1X2', `${fixture.home.name} Win`, p['1'], m['1x2']?.['1']],
      ['1x2:X', '1X2', 'Draw', p.X, m['1x2']?.X],
      ['1x2:2', '1X2', `${fixture.away.name} Win`, p['2'], m['1x2']?.['2']],
      ['ou:over25', 'Over/Under', 'Over 2.5 Goals', p.over25, m.overUnder?.['2.5']?.over],
      ['ou:under25', 'Over/Under', 'Under 2.5 Goals', p.under25, m.overUnder?.['2.5']?.under],
      ['ou:over15', 'Over/Under', 'Over 1.5 Goals', p.over15, m.overUnder?.['1.5']?.over],
      ['ou:under35', 'Over/Under', 'Under 3.5 Goals', p.under35, m.overUnder?.['3.5']?.under],
      ['ou:over35', 'Over/Under', 'Over 3.5 Goals', p.over35, m.overUnder?.['3.5']?.over],
      ['btts:yes', 'BTTS', 'BTTS - Yes', p.bttsYes, m.btts?.yes],
      ['btts:no', 'BTTS', 'BTTS - No', p.bttsNo, m.btts?.no],
      ['dc:1X', 'Double Chance', `${fixture.home.shortName} or Draw (1X)`, p['1X'], m.doubleChance?.['1X']],
      ['dc:X2', 'Double Chance', `Draw or ${fixture.away.shortName} (X2)`, p.X2, m.doubleChance?.X2],
      ['dc:12', 'Double Chance', 'Home or Away (12)', p['12'], m.doubleChance?.['12']],
      ['dnb:1', 'Draw No Bet', `${fixture.home.name} DNB`, p.dnb1, m.dnb?.['1']],
      ['dnb:2', 'Draw No Bet', `${fixture.away.name} DNB`, p.dnb2, m.dnb?.['2']],
    ];

    for (const [key, market, label, modelProb, quote] of specs) {
      const ev = evaluateCandidate({ key, market, label, modelProb, quote });
      if (ev) candidates.push(ev);
    }

    // Detect significant odds shortening (steam moves >= 5% drop from opening)
    const steamMoves = candidates
      .filter((c) => c.movePct <= -4.5 && c.modelProb >= 25)
      .sort((a, b) => a.movePct - b.movePct);

    if (steamMoves.length > 0) {
      const topSteam = steamMoves[0];
      signals.unshift({
        type: 'steam',
        key: topSteam.key,
        movePct: topSteam.movePct,
        label: `Steam ${topSteam.label} (${topSteam.movePct}%)`,
      });
    }
  }

  // Pick the best realistic value bet (prob >= 22%, odds <= 4.75, EV > 0)
  const realistic = candidates
    .filter((c) => c.evPct > 0 && c.modelProb >= 22 && c.bestOdds <= 4.75)
    .sort((a, b) => b.evPct - a.evPct);

  const bestValueBet = realistic[0] || null;
  if (bestValueBet && bestValueBet.evPct >= 3) {
    signals.unshift({
      type: 'value',
      key: bestValueBet.key,
      evPct: bestValueBet.evPct,
      label: `+${bestValueBet.evPct}% EV: ${bestValueBet.label}`,
    });
  }

  // Also choose a model-recommended pick even if odds aren't +EV
  const fallbackSorted = candidates
    .slice()
    .sort((a, b) => b.evPct - a.evPct);

  return {
    candidates,
    bestValueBet,
    topEdgeOrClosest: fallbackSorted[0] || null,
    signals: signals.slice(0, 4),
    hasSteam: signals.some((s) => s.type === 'steam'),
  };
}
