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
    htPlayed: 0,
    weightedHtGf: 0,
    weightedHtGa: 0,
    htWeightSum: 0,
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
    lastMatchTs: 0,
  };
}

function recordMatchToSplit(split, gf, ga, weight, htGf = null, htGa = null) {
  split.played += 1;
  split.gf += gf;
  split.ga += ga;
  split.weightedGf += gf * weight;
  split.weightedGa += ga * weight;
  split.weightSum += weight;

  if (Number.isFinite(htGf) && Number.isFinite(htGa)) {
    split.htPlayed += 1;
    split.weightedHtGf += htGf * weight;
    split.weightedHtGa += htGa * weight;
    split.htWeightSum += weight;
  }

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
    htPlayed: split.htPlayed,
    weightedAvgHtGf:
      split.htWeightSum > 0 ? split.weightedHtGf / split.htWeightSum : 0,
    weightedAvgHtGa:
      split.htWeightSum > 0 ? split.weightedHtGa / split.htWeightSum : 0,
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
  let totalHtHomeGoals = 0;
  let totalHtAwayGoals = 0;
  let htMatchesCount = 0;
  const teamMap = new Map();

  // Track per-team match index for exponential recency decay
  const teamMatchCounter = new Map();

  for (const match of sorted) {
    const hg = match.score.home;
    const ag = match.score.away;
    const hth = Number.isFinite(match.score.homeHt) ? match.score.homeHt : null;
    const hta = Number.isFinite(match.score.awayHt) ? match.score.awayHt : null;
    totalHomeGoals += hg;
    totalAwayGoals += ag;
    if (hth !== null && hta !== null) {
      totalHtHomeGoals += hth;
      totalHtAwayGoals += hta;
      htMatchesCount += 1;
    }

    if (!teamMap.has(match.home.id)) {
      teamMap.set(match.home.id, createTeamRecord(match.home));
    }
    if (!teamMap.has(match.away.id)) {
      teamMap.set(match.away.id, createTeamRecord(match.away));
    }

    const homeRec = teamMap.get(match.home.id);
    const awayRec = teamMap.get(match.away.id);
    if (match.kickoffTs > homeRec.lastMatchTs) homeRec.lastMatchTs = match.kickoffTs;
    if (match.kickoffTs > awayRec.lastMatchTs) awayRec.lastMatchTs = match.kickoffTs;

    const hIdx = teamMatchCounter.get(match.home.id) || 0;
    const aIdx = teamMatchCounter.get(match.away.id) || 0;
    teamMatchCounter.set(match.home.id, hIdx + 1);
    teamMatchCounter.set(match.away.id, aIdx + 1);

    const hWeight = Math.exp(-0.08 * hIdx);
    const aWeight = Math.exp(-0.08 * aIdx);

    recordMatchToSplit(homeRec.overall, hg, ag, hWeight, hth, hta);
    recordMatchToSplit(homeRec.home, hg, ag, hWeight, hth, hta);

    recordMatchToSplit(awayRec.overall, ag, hg, aWeight, hta, hth);
    recordMatchToSplit(awayRec.away, ag, hg, aWeight, hta, hth);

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

  const leagueAvgHtHomeGoals =
    htMatchesCount > 0 ? Math.max(0.4, totalHtHomeGoals / htMatchesCount) : leagueAvgHomeGoals * 0.44;
  const leagueAvgHtAwayGoals =
    htMatchesCount > 0 ? Math.max(0.32, totalHtAwayGoals / htMatchesCount) : leagueAvgAwayGoals * 0.44;
  const leagueAvgHtGoals = (leagueAvgHtHomeGoals + leagueAvgHtAwayGoals) / 2;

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

    const htAtt = clampRating(
      (overall.weightedAvgHtGf * overall.htPlayed + PRIOR_OVERALL * leagueAvgHtGoals) /
        ((overall.htPlayed + PRIOR_OVERALL) * leagueAvgHtGoals),
    );
    const htDef = clampRating(
      (overall.weightedAvgHtGa * overall.htPlayed + PRIOR_OVERALL * leagueAvgHtGoals) /
        ((overall.htPlayed + PRIOR_OVERALL) * leagueAvgHtGoals),
    );

    const teamObj = {
      id,
      name: rec.name,
      shortName: rec.shortName,
      logo: rec.logo,
      lastMatchTs: rec.lastMatchTs,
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
        htAtt,
        htDef,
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
    leagueAvgHtHomeGoals: Number(leagueAvgHtHomeGoals.toFixed(3)),
    leagueAvgHtAwayGoals: Number(leagueAvgHtAwayGoals.toFixed(3)),
    teams,
    standings,
  };
}

/**
 * Build a cross-competition map of teamId -> most recent finished match timestamp.
 */
export function computeTeamLastMatchMap(leagueResultsList) {
  const map = new Map();
  for (const results of leagueResultsList || []) {
    for (const m of results || []) {
      if (!m?.score || !m.kickoffTs) continue;
      if (m.home?.id) {
        const prev = map.get(m.home.id) || 0;
        if (m.kickoffTs > prev) map.set(m.home.id, m.kickoffTs);
      }
      if (m.away?.id) {
        const prev = map.get(m.away.id) || 0;
        if (m.kickoffTs > prev) map.set(m.away.id, m.kickoffTs);
      }
    }
  }
  return map;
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
export function predictFixture(
  fixture,
  leagueStats,
  domesticTeamPool = null,
  { lastMatchMap = null } = {},
) {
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

  // First-half Poisson lambdas
  const hHtAtt = hTeam?.ratings.htAtt ?? hDom?.ratings.htAtt ?? hAtt;
  const hHtDef = hTeam?.ratings.htDef ?? hDom?.ratings.htDef ?? hDef;
  const aHtAtt = aTeam?.ratings.htAtt ?? aDom?.ratings.htAtt ?? aAtt;
  const aHtDef = aTeam?.ratings.htDef ?? aDom?.ratings.htDef ?? aDef;
  const baseHtHome = leagueStats.leagueAvgHtHomeGoals || leagueStats.leagueAvgHomeGoals * 0.44;
  const baseHtAway = leagueStats.leagueAvgHtAwayGoals || leagueStats.leagueAvgAwayGoals * 0.44;
  const htLambdaHome = clamp(
    0.55 * (baseHtHome * hHtAtt * aHtDef) + 0.45 * (lambdaHome * 0.44),
    0.15,
    1.8,
  );
  const htLambdaAway = clamp(
    0.55 * (baseHtAway * aHtAtt * hHtDef) + 0.45 * (lambdaAway * 0.44),
    0.12,
    1.7,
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
  let probHomeOver05 = 0;
  let probHomeOver15 = 0;
  let probAwayOver05 = 0;
  let probAwayOver15 = 0;
  let probAhHomeMinus15 = 0;
  let probAhHomeMinus10Win = 0;
  let probAhHomeMinus10Push = 0;
  let probAhAwayPlus10Win = 0;
  let probCombo1Over15 = 0;
  let probCombo2Over15 = 0;
  let probCombo1Btts = 0;
  let probCombo2Btts = 0;
  let probCombo1XUnder35 = 0;
  let probComboX2Under35 = 0;
  let probCombo1XOver15 = 0;
  let probComboX2Over15 = 0;
  const scores = [];

  for (let h = 0; h <= MAX_GOALS; h++) {
    for (let a = 0; a <= MAX_GOALS; a++) {
      const p = matrix[h][a] / sumProb;
      scores.push({ score: `${h}-${a}`, home: h, away: a, prob: p });

      const diff = h - a;
      const total = h + a;

      if (diff > 0) prob1 += p;
      else if (diff === 0) probX += p;
      else prob2 += p;

      if (h > 0 && a > 0) probBttsYes += p;
      if (total >= 1) probOver05 += p;
      if (total >= 2) probOver15 += p;
      if (total >= 3) probOver25 += p;
      if (total >= 4) probOver35 += p;

      if (h >= 1) probHomeOver05 += p;
      if (h >= 2) probHomeOver15 += p;
      if (a >= 1) probAwayOver05 += p;
      if (a >= 2) probAwayOver15 += p;

      if (diff >= 2) {
        probAhHomeMinus15 += p;
        probAhHomeMinus10Win += p;
      } else if (diff === 1) {
        probAhHomeMinus10Push += p;
      } else {
        probAhAwayPlus10Win += p;
      }

      if (diff > 0 && total >= 2) probCombo1Over15 += p;
      if (diff < 0 && total >= 2) probCombo2Over15 += p;
      if (diff > 0 && h > 0 && a > 0) probCombo1Btts += p;
      if (diff < 0 && h > 0 && a > 0) probCombo2Btts += p;
      if (diff >= 0 && total <= 3) probCombo1XUnder35 += p;
      if (diff <= 0 && total <= 3) probComboX2Under35 += p;
      if (diff >= 0 && total >= 2) probCombo1XOver15 += p;
      if (diff <= 0 && total >= 2) probComboX2Over15 += p;
    }
  }

  let htSum = 0;
  let ht1 = 0;
  let htX = 0;
  let ht2 = 0;
  let htOver05 = 0;
  let htOver15 = 0;
  const HT_MAX = 5;
  const htGrid = [];
  for (let h = 0; h <= HT_MAX; h++) {
    const pH = poissonPmf(h, htLambdaHome);
    for (let a = 0; a <= HT_MAX; a++) {
      const pA = poissonPmf(a, htLambdaAway);
      const p = pH * pA * dixonColesTau(h, a, htLambdaHome, htLambdaAway, -0.05);
      htSum += p;
      htGrid.push({ h, a, p });
    }
  }
  for (const cell of htGrid) {
    const p = cell.p / htSum;
    if (cell.h > cell.a) ht1 += p;
    else if (cell.h === cell.a) htX += p;
    else ht2 += p;
    if (cell.h + cell.a >= 1) htOver05 += p;
    if (cell.h + cell.a >= 2) htOver15 += p;
  }

  scores.sort((a, b) => b.prob - a.prob);
  const topScores = scores.slice(0, 6).map((s) => ({
    score: s.score,
    prob: Number((s.prob * 100).toFixed(1)),
  }));

  const prob1X = prob1 + probX;
  const prob12 = prob1 + prob2;
  const probX2 = probX + prob2;
  const nonDraw = Math.max(0.01, prob1 + prob2);
  const probDnb1 = prob1 / nonDraw;
  const probDnb2 = prob2 / nonDraw;
  const ah10NonPush = Math.max(0.01, 1 - probAhHomeMinus10Push);
  const probAhHomeMinus10 = probAhHomeMinus10Win / ah10NonPush;
  const probAhAwayPlus10 = probAhAwayPlus10Win / ah10NonPush;
  const probAhAwayPlus15 = 1 - probAhHomeMinus15;

  const r4 = (v) => Number(clamp(v, 0, 1).toFixed(4));
  const fair = (v) => Number((1 / Math.max(0.02, v)).toFixed(2));

  const kickoffTs = fixture.kickoffTs || Date.now();
  const hLastTs = lastMatchMap?.get(fixture.home.id) || hTeam?.lastMatchTs || hDom?.lastMatchTs || 0;
  const aLastTs = lastMatchMap?.get(fixture.away.id) || aTeam?.lastMatchTs || aDom?.lastMatchTs || 0;
  const calcRestDays = (ts) => {
    if (!ts || kickoffTs <= ts) return null;
    const days = (kickoffTs - ts) / 86400000;
    return days <= 45 ? Number(days.toFixed(1)) : null;
  };
  const homeRestDays = calcRestDays(hLastTs);
  const awayRestDays = calcRestDays(aLastTs);

  const probs = {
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
    homeOver05: r4(probHomeOver05),
    homeOver15: r4(probHomeOver15),
    awayOver05: r4(probAwayOver05),
    awayOver15: r4(probAwayOver15),
    ahHomeMinus05: r4(prob1),
    ahAwayPlus05: r4(probX2),
    ahHomePlus05: r4(prob1X),
    ahAwayMinus05: r4(prob2),
    ahHomeMinus10: r4(probAhHomeMinus10),
    ahAwayPlus10: r4(probAhAwayPlus10),
    ahHomeMinus15: r4(probAhHomeMinus15),
    ahAwayPlus15: r4(probAhAwayPlus15),
    combo1Over15: r4(probCombo1Over15),
    combo2Over15: r4(probCombo2Over15),
    combo1Btts: r4(probCombo1Btts),
    combo2Btts: r4(probCombo2Btts),
    combo1XUnder35: r4(probCombo1XUnder35),
    comboX2Under35: r4(probComboX2Under35),
    combo1XOver15: r4(probCombo1XOver15),
    comboX2Over15: r4(probComboX2Over15),
    ht1: r4(ht1),
    htX: r4(htX),
    ht2: r4(ht2),
    htOver05: r4(htOver05),
    htOver15: r4(htOver15),
    htUnder15: r4(1 - htOver15),
  };

  return {
    xgHome: Number(lambdaHome.toFixed(2)),
    xgAway: Number(lambdaAway.toFixed(2)),
    xgTotal: Number((lambdaHome + lambdaAway).toFixed(2)),
    htXgHome: Number(htLambdaHome.toFixed(2)),
    htXgAway: Number(htLambdaAway.toFixed(2)),
    topScores,
    probs,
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
    restDays: {
      home: homeRestDays,
      away: awayRestDays,
      homeCongested: homeRestDays !== null && homeRestDays <= 3.5,
      awayCongested: awayRestDays !== null && awayRestDays <= 3.5,
    },
    sampleQuality:
      (hTeam?.overall.played || 0) >= 5 && (aTeam?.overall.played || 0) >= 5
        ? 'high'
        : (hDom?.overall.played || 0) >= 5 && (aDom?.overall.played || 0) >= 5
          ? 'domestic-blended'
          : 'early',
  };
}

export const RISK_PROFILES = {
  low: {
    id: 'low',
    minProb: 0.72,
    maxProb: 0.95,
    targetProb: 0.82,
    allowedKeys: ['dc:1X', 'dc:X2', 'ou:over15', 'ou:under35', 'dnb:1', 'dnb:2', '1x2:1', '1x2:2', 'team:home_over05', 'team:away_over05', 'ah:away_+1.5', 'combo:1X_under35', 'combo:X2_under35'],
  },
  medium: {
    id: 'medium',
    minProb: 0.56,
    maxProb: 0.72,
    targetProb: 0.64,
    allowedKeys: ['1x2:1', '1x2:2', 'ou:over25', 'ou:under25', 'btts:yes', 'btts:no', 'dnb:1', 'dnb:2', 'dc:1X', 'dc:X2', 'combo:1X_over15', 'combo:X2_over15', 'combo:1_over15', 'combo:2_over15', 'ah:home_-0.5', 'ah:away_-0.5', 'ah:home_-1.0', 'team:home_over15'],
  },
  high: {
    id: 'high',
    minProb: 0.40,
    maxProb: 0.56,
    targetProb: 0.48,
    allowedKeys: ['1x2:1', '1x2:2', 'ou:over25', 'ou:under25', 'btts:yes', 'btts:no', 'dnb:1', 'dnb:2', '1x2:X', 'combo:1_over15', 'combo:2_over15', 'ah:home_-1.0', 'ah:home_-1.5', 'team:home_over15', 'team:away_over15'],
  },
  very_high: {
    id: 'very_high',
    minProb: 0.20,
    maxProb: 0.40,
    targetProb: 0.30,
    allowedKeys: ['1x2:X', '1x2:1', '1x2:2', 'ou:over35', 'btts:yes', 'btts:no', 'combo:1_btts', 'combo:2_btts', 'ah:home_-1.5'],
  },
};

function buildPickCandidates(fixture) {
  const p = fixture.prediction?.probs;
  if (!p) return [];

  return [
    { key: '1x2:1', market: '1X2', label: `${fixture.home.name} Win`, prob: p['1'] },
    { key: '1x2:X', market: '1X2', label: 'Draw', prob: p.X },
    { key: '1x2:2', market: '1X2', label: `${fixture.away.name} Win`, prob: p['2'] },
    { key: 'dc:1X', market: 'Double Chance', label: `${fixture.home.shortName} or Draw (1X)`, prob: p['1X'] },
    { key: 'dc:X2', market: 'Double Chance', label: `Draw or ${fixture.away.shortName} (X2)`, prob: p.X2 },
    { key: 'dnb:1', market: 'Draw No Bet', label: `${fixture.home.name} DNB`, prob: p.dnb1 },
    { key: 'dnb:2', market: 'Draw No Bet', label: `${fixture.away.name} DNB`, prob: p.dnb2 },
    { key: 'ou:over15', market: 'Over/Under', label: 'Over 1.5 Goals', prob: p.over15 },
    { key: 'ou:over25', market: 'Over/Under', label: 'Over 2.5 Goals', prob: p.over25 },
    { key: 'ou:under25', market: 'Over/Under', label: 'Under 2.5 Goals', prob: p.under25 },
    { key: 'ou:over35', market: 'Over/Under', label: 'Over 3.5 Goals', prob: p.over35 },
    { key: 'ou:under35', market: 'Over/Under', label: 'Under 3.5 Goals', prob: p.under35 },
    { key: 'btts:yes', market: 'BTTS', label: 'BTTS - Yes', prob: p.bttsYes },
    { key: 'btts:no', market: 'BTTS', label: 'BTTS - No', prob: p.bttsNo },
    { key: 'team:home_over05', market: 'Team Totals', label: `${fixture.home.shortName} Over 0.5`, prob: p.homeOver05 },
    { key: 'team:home_over15', market: 'Team Totals', label: `${fixture.home.shortName} Over 1.5`, prob: p.homeOver15 },
    { key: 'team:away_over05', market: 'Team Totals', label: `${fixture.away.shortName} Over 0.5`, prob: p.awayOver05 },
    { key: 'team:away_over15', market: 'Team Totals', label: `${fixture.away.shortName} Over 1.5`, prob: p.awayOver15 },
    { key: 'ah:home_-0.5', market: 'Asian Handicap', label: `${fixture.home.shortName} -0.5 AH`, prob: p.ahHomeMinus05 },
    { key: 'ah:away_+0.5', market: 'Asian Handicap', label: `${fixture.away.shortName} +0.5 AH`, prob: p.ahAwayPlus05 },
    { key: 'ah:home_+0.5', market: 'Asian Handicap', label: `${fixture.home.shortName} +0.5 AH`, prob: p.ahHomePlus05 },
    { key: 'ah:away_-0.5', market: 'Asian Handicap', label: `${fixture.away.shortName} -0.5 AH`, prob: p.ahAwayMinus05 },
    { key: 'ah:home_-1.0', market: 'Asian Handicap', label: `${fixture.home.shortName} -1.0 AH`, prob: p.ahHomeMinus10 },
    { key: 'ah:away_+1.0', market: 'Asian Handicap', label: `${fixture.away.shortName} +1.0 AH`, prob: p.ahAwayPlus10 },
    { key: 'ah:home_-1.5', market: 'Asian Handicap', label: `${fixture.home.shortName} -1.5 AH`, prob: p.ahHomeMinus15 },
    { key: 'ah:away_+1.5', market: 'Asian Handicap', label: `${fixture.away.shortName} +1.5 AH`, prob: p.ahAwayPlus15 },
    { key: 'combo:1_over15', market: 'SGP Combo', label: `${fixture.home.shortName} & Over 1.5`, prob: p.combo1Over15 },
    { key: 'combo:2_over15', market: 'SGP Combo', label: `${fixture.away.shortName} & Over 1.5`, prob: p.combo2Over15 },
    { key: 'combo:1_btts', market: 'SGP Combo', label: `${fixture.home.shortName} & BTTS`, prob: p.combo1Btts },
    { key: 'combo:2_btts', market: 'SGP Combo', label: `${fixture.away.shortName} & BTTS`, prob: p.combo2Btts },
    { key: 'combo:1X_under35', market: 'SGP Combo', label: `1X & Under 3.5`, prob: p.combo1XUnder35 },
    { key: 'combo:X2_under35', market: 'SGP Combo', label: `X2 & Under 3.5`, prob: p.comboX2Under35 },
    { key: 'combo:1X_over15', market: 'SGP Combo', label: `1X & Over 1.5`, prob: p.combo1XOver15 },
    { key: 'combo:X2_over15', market: 'SGP Combo', label: `X2 & Over 1.5`, prob: p.comboX2Over15 },
    { key: 'ht:1', market: '1st Half', label: `1H ${fixture.home.shortName} Win`, prob: p.ht1 },
    { key: 'ht:X', market: '1st Half', label: '1H Draw', prob: p.htX },
    { key: 'ht:2', market: '1st Half', label: `1H ${fixture.away.shortName} Win`, prob: p.ht2 },
    { key: 'ht:over05', market: '1st Half', label: '1H Over 0.5 Goals', prob: p.htOver05 },
    { key: 'ht:over15', market: '1st Half', label: '1H Over 1.5 Goals', prob: p.htOver15 },
    { key: 'ht:under15', market: '1st Half', label: '1H Under 1.5 Goals', prob: p.htUnder15 },
  ].filter((c) => Number.isFinite(c.prob) && c.prob > 0);
}

function buildStatisticalReasons(fixture) {
  const pred = fixture.prediction;
  const reasons = [];
  if (!pred) return reasons;

  reasons.push({
    type: 'xg',
    xgHome: pred.xgHome,
    xgAway: pred.xgAway,
  });

  const hSum = pred.homeSummary;
  const aSum = pred.awaySummary;
  if (hSum?.home?.played >= 3 && hSum.home.ppg >= 1.8) {
    reasons.push({
      type: 'ppg',
      side: 'home',
      teamShort: fixture.home.shortName,
      ppg: hSum.home.ppg,
    });
  }
  if (aSum?.away?.played >= 3 && aSum.away.ppg >= 1.6) {
    reasons.push({
      type: 'ppg',
      side: 'away',
      teamShort: fixture.away.shortName,
      ppg: aSum.away.ppg,
    });
  }
  if (hSum?.overall?.played >= 3 && aSum?.overall?.played >= 3) {
    const avgOver25 = Math.round((hSum.overall.over25Pct + aSum.overall.over25Pct) / 2);
    const avgBtts = Math.round((hSum.overall.bttsPct + aSum.overall.bttsPct) / 2);
    if (avgOver25 >= 58) {
      reasons.push({ type: 'over25', pct: avgOver25 });
    } else if (avgBtts >= 58) {
      reasons.push({ type: 'btts', pct: avgBtts });
    }
  }
  if (pred.restDays?.homeCongested) {
    reasons.push({ type: 'rest', side: 'home', teamShort: fixture.home.shortName, days: pred.restDays.home });
  } else if (pred.restDays?.awayCongested) {
    reasons.push({ type: 'rest', side: 'away', teamShort: fixture.away.shortName, days: pred.restDays.away });
  }

  return reasons.slice(0, 3);
}

/**
 * Compute context / form streak tags for a fixture.
 */
export function computeFixtureContextTags(fixture) {
  const pred = fixture.prediction;
  if (!pred) return [];
  const tags = [];

  const checkStreak = (form, teamShort, side) => {
    if (!Array.isArray(form) || form.length < 3) return;
    let unbeaten = 0;
    for (const m of form) {
      if (m.result === 'W' || m.result === 'D') unbeaten += 1;
      else break;
    }
    if (unbeaten >= 4) {
      tags.push({ type: 'unbeaten', side, teamShort, count: unbeaten });
      return;
    }
    let wins = 0;
    for (const m of form) {
      if (m.result === 'W') wins += 1;
      else break;
    }
    if (wins >= 3) {
      tags.push({ type: 'winStreak', side, teamShort, count: wins });
    }
  };

  checkStreak(pred.homeForm, fixture.home.shortName, 'home');
  checkStreak(pred.awayForm, fixture.away.shortName, 'away');

  if (pred.restDays?.homeCongested) {
    tags.push({ type: 'congestion', side: 'home', teamShort: fixture.home.shortName, days: pred.restDays.home });
  }
  if (pred.restDays?.awayCongested) {
    tags.push({ type: 'congestion', side: 'away', teamShort: fixture.away.shortName, days: pred.restDays.away });
  }
  if (pred.xgTotal >= 3.1) {
    tags.push({ type: 'highXg', xg: pred.xgTotal });
  }
  return tags.slice(0, 4);
}

/**
 * Settle a market pick key against a final score (and optional HT score).
 * Returns 'won', 'lost', 'push', or null if score/key is invalid.
 */
export function evaluateMarketOutcome(key, homeGoals, awayGoals, { homeHt = null, awayHt = null } = {}) {
  if (!Number.isFinite(homeGoals) || !Number.isFinite(awayGoals)) return null;
  const total = homeGoals + awayGoals;
  const diff = homeGoals - awayGoals;

  if (key.startsWith('ht:')) {
    if (!Number.isFinite(homeHt) || !Number.isFinite(awayHt)) return null;
    const htTotal = homeHt + awayHt;
    switch (key) {
      case 'ht:1': return homeHt > awayHt ? 'won' : 'lost';
      case 'ht:X': return homeHt === awayHt ? 'won' : 'lost';
      case 'ht:2': return awayHt > homeHt ? 'won' : 'lost';
      case 'ht:over05': return htTotal >= 1 ? 'won' : 'lost';
      case 'ht:over15': return htTotal >= 2 ? 'won' : 'lost';
      case 'ht:under15': return htTotal <= 1 ? 'won' : 'lost';
      default: return null;
    }
  }

  switch (key) {
    case '1x2:1': return homeGoals > awayGoals ? 'won' : 'lost';
    case '1x2:X': return homeGoals === awayGoals ? 'won' : 'lost';
    case '1x2:2': return awayGoals > homeGoals ? 'won' : 'lost';
    case 'dc:1X': return homeGoals >= awayGoals ? 'won' : 'lost';
    case 'dc:12': return homeGoals !== awayGoals ? 'won' : 'lost';
    case 'dc:X2': return awayGoals >= homeGoals ? 'won' : 'lost';
    case 'dnb:1': return homeGoals > awayGoals ? 'won' : homeGoals === awayGoals ? 'push' : 'lost';
    case 'dnb:2': return awayGoals > homeGoals ? 'won' : homeGoals === awayGoals ? 'push' : 'lost';
    case 'ou:over05': return total >= 1 ? 'won' : 'lost';
    case 'ou:over15': return total >= 2 ? 'won' : 'lost';
    case 'ou:under15': return total <= 1 ? 'won' : 'lost';
    case 'ou:over25': return total >= 3 ? 'won' : 'lost';
    case 'ou:under25': return total <= 2 ? 'won' : 'lost';
    case 'ou:over35': return total >= 4 ? 'won' : 'lost';
    case 'ou:under35': return total <= 3 ? 'won' : 'lost';
    case 'btts:yes': return homeGoals > 0 && awayGoals > 0 ? 'won' : 'lost';
    case 'btts:no': return homeGoals === 0 || awayGoals === 0 ? 'won' : 'lost';
    case 'team:home_over05': return homeGoals >= 1 ? 'won' : 'lost';
    case 'team:home_over15': return homeGoals >= 2 ? 'won' : 'lost';
    case 'team:away_over05': return awayGoals >= 1 ? 'won' : 'lost';
    case 'team:away_over15': return awayGoals >= 2 ? 'won' : 'lost';
    case 'ah:home_-0.5': return diff > 0 ? 'won' : 'lost';
    case 'ah:away_+0.5': return diff <= 0 ? 'won' : 'lost';
    case 'ah:home_+0.5': return diff >= 0 ? 'won' : 'lost';
    case 'ah:away_-0.5': return diff < 0 ? 'won' : 'lost';
    case 'ah:home_-1.0': return diff >= 2 ? 'won' : diff === 1 ? 'push' : 'lost';
    case 'ah:away_+1.0': return diff <= 0 ? 'won' : diff === 1 ? 'push' : 'lost';
    case 'ah:home_-1.5': return diff >= 2 ? 'won' : 'lost';
    case 'ah:away_+1.5': return diff <= 1 ? 'won' : 'lost';
    case 'combo:1_over15': return diff > 0 && total >= 2 ? 'won' : 'lost';
    case 'combo:2_over15': return diff < 0 && total >= 2 ? 'won' : 'lost';
    case 'combo:1_btts': return diff > 0 && homeGoals > 0 && awayGoals > 0 ? 'won' : 'lost';
    case 'combo:2_btts': return diff < 0 && homeGoals > 0 && awayGoals > 0 ? 'won' : 'lost';
    case 'combo:1X_under35': return diff >= 0 && total <= 3 ? 'won' : 'lost';
    case 'combo:X2_under35': return diff <= 0 && total <= 3 ? 'won' : 'lost';
    case 'combo:1X_over15': return diff >= 0 && total >= 2 ? 'won' : 'lost';
    case 'combo:X2_over15': return diff <= 0 && total >= 2 ? 'won' : 'lost';
    default: return null;
  }
}

function filterCandidatesByMarketFocus(candidates, marketFocus = 'all') {
  if (marketFocus === 'goals') {
    const goals = candidates.filter((c) => c.key.startsWith('ou:') || c.key.startsWith('btts:'));
    return goals.length > 0 ? goals : candidates;
  }
  if (marketFocus === 'result') {
    const res = candidates.filter(
      (c) => c.key.startsWith('1x2:') || c.key.startsWith('dc:') || c.key.startsWith('dnb:'),
    );
    return res.length > 0 ? res : candidates;
  }
  if (marketFocus === 'combos') {
    const combos = candidates.filter((c) => c.key.startsWith('combo:'));
    return combos.length > 0 ? combos : candidates;
  }
  if (marketFocus === 'ht') {
    const ht = candidates.filter((c) => c.key.startsWith('ht:'));
    return ht.length > 0 ? ht : candidates;
  }
  if (marketFocus === 'ah') {
    const ah = candidates.filter((c) => c.key.startsWith('ah:') || c.key.startsWith('team:'));
    return ah.length > 0 ? ah : candidates;
  }
  return candidates;
}

/**
 * Blend model probability with live market fair probability and compute +EV / Kelly metrics.
 */
export function evaluateMarketOdds(modelProb, quoteSummary, blendWeight = 0.35) {
  if (!quoteSummary || !Number.isFinite(quoteSummary.bestOdds) || quoteSummary.bestOdds <= 1) {
    return null;
  }
  const hasMarketFair = Number.isFinite(quoteSummary.marketFairProb) && quoteSummary.marketFairProb > 0;
  const w = hasMarketFair ? Math.max(0, Math.min(0.85, Number(blendWeight) || 0)) : 0;
  const blendedProb = hasMarketFair
    ? (1 - w) * modelProb + w * quoteSummary.marketFairProb
    : modelProb;
  const odd = quoteSummary.bestOdds;
  const ev = blendedProb * odd - 1;
  const b = odd - 1;
  const fullKelly = b > 0 ? (blendedProb * odd - 1) / b : 0;
  const quarterKellyPct = Math.max(0, Math.min(10, fullKelly * 0.25 * 100));

  return {
    blendedProb: Number(blendedProb.toFixed(4)),
    blendedProbPct: Number((blendedProb * 100).toFixed(1)),
    bestOdds: quoteSummary.bestOdds,
    bestBookmaker: quoteSummary.bestBookmaker,
    avgOdds: quoteSummary.avgOdds,
    avgOpening: quoteSummary.avgOpening,
    movePct: quoteSummary.movePct || 0,
    steamAlert: (quoteSummary.movePct || 0) <= -5,
    evPct: Number((ev * 100).toFixed(1)),
    quarterKellyPct: Number(quarterKellyPct.toFixed(2)),
    marketFairProb: quoteSummary.marketFairProb ?? null,
    quotes: quoteSummary.quotes || [],
  };
}

/**
 * Score and pick the best statistical market for one fixture under a target risk profile.
 */
export function getFixturePickForRisk(
  fixture,
  risk = 'medium',
  variantOffset = 0,
  { marketFocus = 'all', blendWeight = 0.35 } = {},
) {
  const profile = RISK_PROFILES[risk] || RISK_PROFILES.medium;
  const allowed = new Set(profile.allowedKeys);
  const allCandidates = filterCandidatesByMarketFocus(
    buildPickCandidates(fixture),
    marketFocus,
  );
  // If user explicitly requests a focused group (combos, ht, ah), don't restrict by default allowedKeys
  const useAllowedFilter = marketFocus === 'all' || marketFocus === 'goals' || marketFocus === 'result';
  const pool = useAllowedFilter ? allCandidates.filter((c) => allowed.has(c.key)) : allCandidates;
  const candidates = pool.length > 0 ? pool : allCandidates;
  if (candidates.length === 0) return null;

  const qualityBonus =
    fixture.prediction?.sampleQuality === 'high'
      ? 0.14
      : fixture.prediction?.sampleQuality === 'domestic-blended'
        ? 0.08
        : 0;

  const oddsByKey = fixture.odds?.byKey || null;

  const scored = candidates
    .map((c) => {
      const oddsEval = oddsByKey?.[c.key]
        ? evaluateMarketOdds(c.prob, oddsByKey[c.key], blendWeight)
        : null;
      const effectiveProb = oddsEval ? oddsEval.blendedProb : c.prob;
      const inRange = effectiveProb >= profile.minProb && effectiveProb <= profile.maxProb;
      const dist = Math.abs(effectiveProb - profile.targetProb);
      const rangeBonus = inRange ? 0.45 : -Math.min(0.45, dist * 1.4);
      const safeTilt = risk === 'low' ? (effectiveProb - 0.7) * 0.2 : 0;
      const evTilt = oddsEval ? Math.max(-0.08, Math.min(0.18, oddsEval.evPct / 100)) : 0;
      const score = rangeBonus - dist + qualityBonus + safeTilt + evTilt;
      return { ...c, effectiveProb, oddsEval, score, inRange };
    })
    .sort((a, b) => b.score - a.score);

  // If variantOffset > 0, allow rotating among close top candidates (within 0.12 score)
  let chosen = scored[0];
  if (variantOffset > 0) {
    const close = scored.filter((c) => scored[0].score - c.score <= 0.12);
    chosen = close[variantOffset % close.length];
  }

  return {
    eventId: fixture.eventId,
    leagueId: fixture.leagueId,
    leagueName: fixture.leagueName,
    leagueShort: fixture.leagueShort,
    leagueFlag: fixture.leagueFlag,
    country: fixture.country,
    round: fixture.round || fixture.stage || '',
    kickoffTs: fixture.kickoffTs,
    kickoffIso: fixture.kickoffIso,
    home: fixture.home,
    away: fixture.away,
    key: chosen.key,
    market: chosen.market,
    label: chosen.label,
    modelProb: chosen.prob,
    prob: chosen.effectiveProb,
    probPct: Number((chosen.effectiveProb * 100).toFixed(1)),
    inIdealRange: chosen.inRange,
    score: Number(chosen.score.toFixed(4)),
    xgHome: fixture.prediction.xgHome,
    xgAway: fixture.prediction.xgAway,
    xgTotal: fixture.prediction.xgTotal,
    restDays: fixture.prediction.restDays || null,
    sampleQuality: fixture.prediction.sampleQuality,
    reasons: buildStatisticalReasons(fixture),
    odds: chosen.oddsEval,
  };
}

/**
 * Build a multi-match accumulator matching either a target leg count (2..20)
 * or a target total decimal odd, with optional league diversity, blacklists, and +EV filters.
 */
export function buildMultiAccumulator(
  fixtures,
  {
    count = 5,
    risk = 'medium',
    targetMode = 'count',
    targetOdd = 4.0,
    excludeEventIds = [],
    excludeTeamIds = [],
    excludeLeagueIds = [],
    excludeCupsIntl = false,
    maxPerLeague = null,
    minEdgePct = null,
    blendWeight = 0.35,
    seedOffset = 0,
    marketFocus = 'all',
    minQuality = 'all',
    staggered = false,
  } = {},
) {
  const targetCount = Math.min(20, Math.max(2, Number(count) || 5));
  const safeTargetOdd = Math.min(500, Math.max(1.4, Number(targetOdd) || 4.0));
  const riskId = RISK_PROFILES[risk] ? risk : 'medium';
  const excludedEvents = new Set(excludeEventIds);
  const excludedTeams = new Set(excludeTeamIds);
  const excludedLeagues = new Set(excludeLeagueIds);
  const maxLeagueCap = Number(maxPerLeague) > 0 ? Number(maxPerLeague) : null;

  const eligible = fixtures.filter((fx) => {
    if (excludedEvents.has(fx.eventId) || !fx.prediction?.probs) return false;
    if (excludedLeagues.has(fx.leagueId)) return false;
    if (excludedTeams.has(fx.home?.id) || excludedTeams.has(fx.away?.id)) return false;
    if (excludeCupsIntl && (fx.isCup || fx.isInternational)) return false;
    const qual = fx.prediction.sampleQuality;
    if (minQuality === 'high' && qual !== 'high') return false;
    if (minQuality === 'no_early' && qual === 'early') return false;
    return true;
  });

  let ranked = eligible
    .map((fx, idx) => {
      const variant = seedOffset > 0 ? (seedOffset + idx) % 2 : 0;
      return getFixturePickForRisk(fx, riskId, variant, { marketFocus, blendWeight });
    })
    .filter(Boolean);

  if (Number.isFinite(minEdgePct) && minEdgePct !== null) {
    const evFiltered = ranked.filter((p) => p.odds && p.odds.evPct >= minEdgePct);
    if (evFiltered.length > 0) {
      ranked = evFiltered;
    }
  }

  ranked.sort((a, b) => b.score - a.score || a.kickoffTs - b.kickoffTs);

  // If seedOffset > 0 and there are extra fixtures beyond targetCount, rotate window smoothly
  let ordered = ranked;
  if (seedOffset > 0 && ranked.length > (targetMode === 'target_odds' ? 3 : targetCount)) {
    const shift = seedOffset % Math.min(ranked.length, Math.max(2, ranked.length - targetCount + 1));
    ordered = [...ranked.slice(shift), ...ranked.slice(0, shift)];
  }

  const MIN_GAP_MS = 105 * 60 * 1000;
  const leagueCounts = new Map();
  const canAddPick = (selected, pick) => {
    if (staggered && selected.some((s) => Math.abs(s.kickoffTs - pick.kickoffTs) < MIN_GAP_MS)) {
      return false;
    }
    if (maxLeagueCap) {
      const curr = leagueCounts.get(pick.leagueId) || 0;
      if (curr >= maxLeagueCap) return false;
    }
    return true;
  };
  const markAdded = (selected, pick) => {
    selected.push(pick);
    leagueCounts.set(pick.leagueId, (leagueCounts.get(pick.leagueId) || 0) + 1);
  };

  let selected = [];
  if (targetMode === 'target_odds') {
    // Greedily add highest-scoring legs until reaching >= 90% of targetOdd (between 2 and 15 legs)
    let runningOdd = 1;
    for (const pick of ordered) {
      if (selected.length >= 15) break;
      if (!canAddPick(selected, pick)) continue;
      const legOdd = pick.odds?.bestOdds || 1 / Math.max(0.05, pick.prob);
      const nextOdd = runningOdd * legOdd;
      if (selected.length >= 2 && runningOdd >= safeTargetOdd * 0.9) break;
      if (selected.length >= 2 && Math.abs(nextOdd - safeTargetOdd) > Math.abs(runningOdd - safeTargetOdd) && runningOdd >= safeTargetOdd * 0.78) {
        continue;
      }
      markAdded(selected, pick);
      runningOdd = nextOdd;
    }
    // Ensure at least 2 legs if available
    if (selected.length < 2) {
      for (const pick of ordered) {
        if (selected.length >= 2) break;
        if (selected.some((s) => s.eventId === pick.eventId)) continue;
        if (!canAddPick(selected, pick)) continue;
        markAdded(selected, pick);
      }
    }
  } else {
    for (const pick of ordered) {
      if (selected.length >= targetCount) break;
      if (!canAddPick(selected, pick)) continue;
      markAdded(selected, pick);
    }
  }

  const picks = selected.sort((a, b) => a.kickoffTs - b.kickoffTs);

  let combinedProb = picks.length > 0 ? 1 : 0;
  let combinedBookieOdd = picks.length > 0 ? 1 : 0;
  let allHaveOdds = picks.length > 0;
  let sumProb = 0;
  let sumXg = 0;
  for (const p of picks) {
    combinedProb *= p.prob;
    sumProb += p.prob;
    sumXg += p.xgTotal || 0;
    if (p.odds?.bestOdds > 1) {
      combinedBookieOdd *= p.odds.bestOdds;
    } else {
      allHaveOdds = false;
    }
  }

  const rawCombinedPct = combinedProb * 100;
  const combinedWinProbPct =
    rawCombinedPct >= 1
      ? Number(rawCombinedPct.toFixed(1))
      : rawCombinedPct >= 0.05
        ? Number(rawCombinedPct.toFixed(2))
        : Number(rawCombinedPct.toFixed(4));

  const totalFairOdd = combinedProb > 0 ? Number((1 / combinedProb).toFixed(2)) : 0;
  const totalBookieOdd = allHaveOdds ? Number(combinedBookieOdd.toFixed(2)) : null;
  const combinedEvPct = totalBookieOdd
    ? Number(((combinedProb * totalBookieOdd - 1) * 100).toFixed(1))
    : null;

  return {
    requestedCount: targetMode === 'target_odds' ? picks.length : targetCount,
    actualCount: picks.length,
    targetMode,
    targetOdd: targetMode === 'target_odds' ? safeTargetOdd : null,
    availableFixturesCount: eligible.length,
    risk: riskId,
    marketFocus,
    minQuality,
    staggered: Boolean(staggered),
    maxPerLeague: maxLeagueCap,
    combinedWinProbPct,
    totalFairOdd,
    totalBookieOdd,
    combinedEvPct,
    avgLegProbPct: picks.length ? Number(((sumProb / picks.length) * 100).toFixed(1)) : 0,
    avgXgTotal: picks.length ? Number((sumXg / picks.length).toFixed(2)) : 0,
    picks,
  };
}

/**
 * Compute round-robin / system bet metrics for `k`-of-`n` combinations (e.g. 2/4, 3/4, N-1/N).
 */
export function computeSystemCombinations(legs, k, totalStake = 10) {
  const n = legs.length;
  if (n < 2 || k < 1 || k > n) return null;

  const combos = [];
  function backtrack(start, current) {
    if (current.length === k) {
      combos.push(current.slice());
      return;
    }
    for (let i = start; i < n; i++) {
      current.push(legs[i]);
      backtrack(i + 1, current);
      current.pop();
    }
  }
  if (n <= 12) {
    backtrack(0, []);
  }

  // Exact combinatorial count C(n, k) even if n > 12
  let comboCount = 1;
  for (let i = 1; i <= k; i++) {
    comboCount = Math.round((comboCount * (n - i + 1)) / i);
  }
  const stakePerCombo = comboCount > 0 ? totalStake / comboCount : 0;

  let minComboReturn = Infinity;
  let maxReturn = 0;
  let expectedReturn = 0;

  if (combos.length > 0) {
    for (const c of combos) {
      let cOdd = 1;
      let cProb = 1;
      for (const leg of c) {
        const legOdd = Number(leg.bookieOdd) > 1 ? Number(leg.bookieOdd) : 1 / Math.max(0.02, leg.prob);
        cOdd *= legOdd;
        cProb *= leg.prob;
      }
      const payout = stakePerCombo * cOdd;
      if (payout < minComboReturn) minComboReturn = payout;
      maxReturn += payout;
      expectedReturn += cProb * payout;
    }
  }

  // Probability of hitting at least k legs using DP over independent legs
  const dp = new Array(n + 1).fill(0);
  dp[0] = 1;
  for (const leg of legs) {
    const p = Math.max(0, Math.min(1, leg.prob));
    for (let j = n; j >= 1; j--) {
      dp[j] = dp[j] * (1 - p) + dp[j - 1] * p;
    }
    dp[0] *= 1 - p;
  }
  let atLeastKProb = 0;
  for (let j = k; j <= n; j++) atLeastKProb += dp[j];

  return {
    k,
    n,
    comboCount,
    stakePerCombo: Number(stakePerCombo.toFixed(2)),
    atLeastKProbPct: Number((atLeastKProb * 100).toFixed(2)),
    minWinReturn: Number((Number.isFinite(minComboReturn) ? minComboReturn : 0).toFixed(2)),
    maxReturn: Number(maxReturn.toFixed(2)),
    expectedReturn: Number(expectedReturn.toFixed(2)),
  };
}

/**
 * Compute overall league trends including 1X2 splits, goals lines, and HT/FT stats.
 */
export function computeLeagueTrends(results) {
  const nonQual = results.filter((m) => !m.isQualification && m.score);
  const sample = nonQual.length >= 12 ? nonQual : results.filter((m) => m.score);
  const n = sample.length;
  if (n === 0) {
    return {
      matchCount: 0,
      homeWinPct: 0,
      drawPct: 0,
      awayWinPct: 0,
      avgGoals: 0,
      avgHomeGoals: 0,
      avgAwayGoals: 0,
      over15Pct: 0,
      over25Pct: 0,
      over35Pct: 0,
      bttsPct: 0,
      cleanSheetPct: 0,
      htMatchCount: 0,
      htOver05Pct: 0,
      htOver15Pct: 0,
      htDrawPct: 0,
      comebackWinPct: 0,
    };
  }

  let homeWins = 0;
  let draws = 0;
  let awayWins = 0;
  let totalHome = 0;
  let totalAway = 0;
  let over15 = 0;
  let over25 = 0;
  let over35 = 0;
  let btts = 0;
  let cleanSheet = 0;
  let htCount = 0;
  let htOver05 = 0;
  let htOver15 = 0;
  let htDraw = 0;
  let comebacks = 0;

  for (const m of sample) {
    const hg = m.score.home;
    const ag = m.score.away;
    const tot = hg + ag;
    totalHome += hg;
    totalAway += ag;
    if (hg > ag) homeWins += 1;
    else if (hg === ag) draws += 1;
    else awayWins += 1;

    if (tot >= 2) over15 += 1;
    if (tot >= 3) over25 += 1;
    if (tot >= 4) over35 += 1;
    if (hg > 0 && ag > 0) btts += 1;
    if (hg === 0 || ag === 0) cleanSheet += 1;

    if (Number.isFinite(m.score.homeHt) && Number.isFinite(m.score.awayHt)) {
      htCount += 1;
      const hth = m.score.homeHt;
      const hta = m.score.awayHt;
      if (hth + hta >= 1) htOver05 += 1;
      if (hth + hta >= 2) htOver15 += 1;
      if (hth === hta) htDraw += 1;
      if ((hth > hta && hg < ag) || (hta > hth && hg > ag)) comebacks += 1;
    }
  }

  const pct = (v, denom = n) => (denom ? Math.round((v / denom) * 100) : 0);
  return {
    matchCount: n,
    homeWinPct: pct(homeWins),
    drawPct: pct(draws),
    awayWinPct: pct(awayWins),
    avgGoals: Number(((totalHome + totalAway) / n).toFixed(2)),
    avgHomeGoals: Number((totalHome / n).toFixed(2)),
    avgAwayGoals: Number((totalAway / n).toFixed(2)),
    over15Pct: pct(over15),
    over25Pct: pct(over25),
    over35Pct: pct(over35),
    bttsPct: pct(btts),
    cleanSheetPct: pct(cleanSheet),
    htMatchCount: htCount,
    htOver05Pct: pct(htOver05, htCount),
    htOver15Pct: pct(htOver15, htCount),
    htDrawPct: pct(htDraw, htCount),
    comebackWinPct: pct(comebacks, htCount),
  };
}

const CALIBRATION_BINS = [
  { id: '20-40', label: '20–40%', min: 0.2, max: 0.4 },
  { id: '40-56', label: '40–56%', min: 0.4, max: 0.56 },
  { id: '56-72', label: '56–72%', min: 0.56, max: 0.72 },
  { id: '72-95', label: '72–95%', min: 0.72, max: 1.01 },
];

function createEmptyBacktestState() {
  const byRisk = {};
  for (const riskId of Object.keys(RISK_PROFILES)) {
    byRisk[riskId] = { won: 0, lost: 0, push: 0, probSum: 0, count: 0 };
  }
  const calibration = CALIBRATION_BINS.map((b) => ({
    ...b,
    won: 0,
    lost: 0,
    probSum: 0,
    count: 0,
  }));
  return {
    evaluatedMatches: 0,
    brierSum: 0,
    logLossSum: 0,
    probMetricsCount: 0,
    byRisk,
    calibration,
  };
}

function finalizeBacktestState(raw) {
  const byRisk = {};
  for (const [riskId, s] of Object.entries(raw.byRisk)) {
    const settled = s.won + s.lost;
    byRisk[riskId] = {
      won: s.won,
      lost: s.lost,
      push: s.push,
      settled,
      hitRatePct: settled ? Number(((s.won / settled) * 100).toFixed(1)) : 0,
      expectedPct: s.count ? Number(((s.probSum / s.count) * 100).toFixed(1)) : 0,
    };
  }
  const calibration = raw.calibration.map((b) => {
    const settled = b.won + b.lost;
    return {
      id: b.id,
      label: b.label,
      count: settled,
      won: b.won,
      actualPct: settled ? Number(((b.won / settled) * 100).toFixed(1)) : 0,
      expectedPct: b.count ? Number(((b.probSum / b.count) * 100).toFixed(1)) : 0,
    };
  });
  const nMetrics = raw.probMetricsCount || 0;
  return {
    evaluatedMatches: raw.evaluatedMatches,
    probMetricsCount: nMetrics,
    brierScore: nMetrics ? Number((raw.brierSum / nMetrics).toFixed(4)) : null,
    logLoss: nMetrics ? Number((raw.logLossSum / nMetrics).toFixed(4)) : null,
    byRisk,
    calibration,
  };
}

/**
 * Walk-forward chronological backtest (no look-ahead bias) on finished league results.
 */
export function computeLeagueBacktest(results, { minPriorMatches = 16, maxWindow = 160 } = {}) {
  const nonQual = results.filter((m) => !m.isQualification && m.score);
  const sample = (nonQual.length >= 12 ? nonQual : results.filter((m) => m.score))
    .slice()
    .sort((a, b) => a.kickoffTs - b.kickoffTs);

  const acc = createEmptyBacktestState();
  if (sample.length <= minPriorMatches) {
    return finalizeBacktestState(acc);
  }

  for (let i = minPriorMatches; i < sample.length; i++) {
    const match = sample[i];
    const priorSlice = sample.slice(Math.max(0, i - maxWindow), i);
    const priorStats = buildLeagueStats(priorSlice);
    const hPrior = priorStats.teams.get(match.home.id);
    const aPrior = priorStats.teams.get(match.away.id);
    if (!hPrior || !aPrior || hPrior.overall.played < 3 || aPrior.overall.played < 3) {
      continue;
    }

    const pred = predictFixture(match, priorStats);
    const syntheticFx = { ...match, prediction: pred };
    acc.evaluatedMatches += 1;

    // 1X2 multiclass Brier score and log-loss
    const hg = match.score.home;
    const ag = match.score.away;
    const y1 = hg > ag ? 1 : 0;
    const yX = hg === ag ? 1 : 0;
    const y2 = ag > hg ? 1 : 0;
    const p1 = Math.max(0.01, Math.min(0.98, pred.probs['1']));
    const pX = Math.max(0.01, Math.min(0.98, pred.probs.X));
    const p2 = Math.max(0.01, Math.min(0.98, pred.probs['2']));
    acc.brierSum += ((p1 - y1) ** 2 + (pX - yX) ** 2 + (p2 - y2) ** 2) / 3;
    const actualP = y1 ? p1 : yX ? pX : p2;
    acc.logLossSum += -Math.log(actualP);
    acc.probMetricsCount += 1;

    for (const riskId of Object.keys(RISK_PROFILES)) {
      const pick = getFixturePickForRisk(syntheticFx, riskId, 0);
      if (!pick) continue;
      const outcome = evaluateMarketOutcome(pick.key, hg, ag, {
        homeHt: match.score.homeHt,
        awayHt: match.score.awayHt,
      });
      if (!outcome) continue;

      const bucket = acc.byRisk[riskId];
      bucket.count += 1;
      bucket.probSum += pick.prob;
      if (outcome === 'won') bucket.won += 1;
      else if (outcome === 'lost') bucket.lost += 1;
      else bucket.push += 1;

      if (outcome !== 'push') {
        const bin = acc.calibration.find((b) => pick.prob >= b.min && pick.prob < b.max);
        if (bin) {
          bin.count += 1;
          bin.probSum += pick.prob;
          if (outcome === 'won') bin.won += 1;
          else bin.lost += 1;
        }
      }
    }
  }

  return finalizeBacktestState(acc);
}

/**
 * Aggregate multiple per-league backtests into a single global scorecard.
 */
export function aggregateBacktestReports(reports) {
  const acc = createEmptyBacktestState();
  for (const r of reports) {
    if (!r) continue;
    acc.evaluatedMatches += r.evaluatedMatches || 0;
    const nM = r.probMetricsCount || r.evaluatedMatches || 0;
    if (Number.isFinite(r.brierScore) && r.brierScore !== null && nM > 0) {
      acc.brierSum += r.brierScore * nM;
      acc.logLossSum += (r.logLoss || 0) * nM;
      acc.probMetricsCount += nM;
    }
    for (const riskId of Object.keys(RISK_PROFILES)) {
      const src = r.byRisk?.[riskId];
      if (!src) continue;
      const dst = acc.byRisk[riskId];
      dst.won += src.won || 0;
      dst.lost += src.lost || 0;
      dst.push += src.push || 0;
      const settledOrAll = (src.won || 0) + (src.lost || 0) + (src.push || 0);
      dst.count += settledOrAll;
      dst.probSum += ((src.expectedPct || 0) / 100) * settledOrAll;
    }
    for (const srcBin of r.calibration || []) {
      const dstBin = acc.calibration.find((b) => b.id === srcBin.id);
      if (!dstBin) continue;
      dstBin.won += srcBin.won || 0;
      dstBin.lost += (srcBin.count || 0) - (srcBin.won || 0);
      dstBin.count += srcBin.count || 0;
      dstBin.probSum += ((srcBin.expectedPct || 0) / 100) * (srcBin.count || 0);
    }
  }
  return finalizeBacktestState(acc);
}

/**
 * Pick up to 4 distinct daily statistical spotlight fixtures.
 */
export function computeDailyHighlights(fixtures) {
  const valid = fixtures.filter((fx) => fx.prediction?.probs);
  if (valid.length === 0) return [];

  const pickDistinct = (sorted, usedIds) => {
    return sorted.find((fx) => !usedIds.has(fx.eventId)) || sorted[0];
  };

  const used = new Set();
  const highlights = [];

  const byXg = valid.slice().sort((a, b) => b.prediction.xgTotal - a.prediction.xgTotal);
  const topXg = pickDistinct(byXg, used);
  if (topXg) {
    used.add(topXg.eventId);
    highlights.push({
      kind: 'highestXg',
      metric: `${topXg.prediction.xgTotal} xG`,
      fixture: topXg,
    });
  }

  const byHome = valid.slice().sort((a, b) => b.prediction.probs['1'] - a.prediction.probs['1']);
  const topHome = pickDistinct(byHome, used);
  if (topHome) {
    used.add(topHome.eventId);
    highlights.push({
      kind: 'strongestHome',
      metric: `${Math.round(topHome.prediction.probs['1'] * 100)}%`,
      fixture: topHome,
    });
  }

  const byBtts = valid.slice().sort((a, b) => b.prediction.probs.bttsYes - a.prediction.probs.bttsYes);
  const topBtts = pickDistinct(byBtts, used);
  if (topBtts) {
    used.add(topBtts.eventId);
    highlights.push({
      kind: 'topBtts',
      metric: `${Math.round(topBtts.prediction.probs.bttsYes * 100)}%`,
      fixture: topBtts,
    });
  }

  const byOver25 = valid.slice().sort((a, b) => b.prediction.probs.over25 - a.prediction.probs.over25);
  const topOver25 = pickDistinct(byOver25, used);
  if (topOver25) {
    used.add(topOver25.eventId);
    highlights.push({
      kind: 'topOver25',
      metric: `${Math.round(topOver25.prediction.probs.over25 * 100)}%`,
      fixture: topOver25,
    });
  }

  return highlights;
}
