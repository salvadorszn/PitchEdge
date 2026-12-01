const state = {
  leagues: [],
  selectedLeague: 'all',
  days: '7',
  marketView: '1x2',
  edgeFilter: 'all',
  sortBy: 'kickoff',
  search: '',
  leagueViewTab: 'fixtures',
  oddsFormat: 'decimal',
  bankroll: 1000,
  fixtures: [],
  standings: null,
  leagueMeta: null,
  oddsMap: new Map(), // eventId -> { available, bookmakerCount, markets, value }
  slip: [],
  loadingFixtures: false,
  loadingOddsProgress: { done: 0, total: 0 },
};

// Restore bet slip and preferences
try {
  const savedSlip = localStorage.getItem('pitchedge_slip');
  if (savedSlip) state.slip = JSON.parse(savedSlip);
  const savedBankroll = localStorage.getItem('pitchedge_bankroll');
  if (savedBankroll) state.bankroll = Number(savedBankroll) || 1000;
} catch {}

function saveSlip() {
  try {
    localStorage.setItem('pitchedge_slip', JSON.stringify(state.slip));
  } catch {}
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatOdds(decimal) {
  if (!Number.isFinite(decimal) || decimal <= 1.0) return '—';
  if (state.oddsFormat === 'decimal') return decimal.toFixed(2);
  if (state.oddsFormat === 'american') {
    if (decimal >= 2.0) return `+${Math.round((decimal - 1) * 100)}`;
    return `${Math.round(-100 / (decimal - 1))}`;
  }
  // Fractional approximation
  const frac = decimal - 1;
  const denominators = [1, 2, 4, 5, 8, 10, 20];
  let bestN = Math.round(frac);
  let bestD = 1;
  let bestErr = Math.abs(frac - bestN);
  for (const d of denominators) {
    const n = Math.round(frac * d);
    const err = Math.abs(frac - n / d);
    if (err < bestErr) {
      bestErr = err;
      bestN = n;
      bestD = d;
    }
  }
  return `${bestN}/${bestD}`;
}

function formatKickoffTime(ts) {
  const d = new Date(ts);
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function formatDateHeading(ts) {
  const d = new Date(ts);
  const now = new Date();
  const todayKey = now.toDateString();
  const tom = new Date(now.getTime() + 86400000).toDateString();
  if (d.toDateString() === todayKey) return 'Today';
  if (d.toDateString() === tom) return 'Tomorrow';
  return d.toLocaleDateString([], {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

function setStatus(text, isLoading = false) {
  const pill = document.getElementById('live-status');
  const label = document.getElementById('status-text');
  pill.classList.toggle('loading', isLoading);
  label.textContent = text;
}

async function fetchJson(url, opts) {
  const res = await fetch(url, opts);
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(errText || `HTTP ${res.status}`);
  }
  return res.json();
}

function renderLeagueBar() {
  const bar = document.getElementById('league-bar');
  const counts = new Map();
  for (const fx of state.fixtures) {
    counts.set(fx.leagueId, (counts.get(fx.leagueId) || 0) + 1);
  }

  const parts = [];
  parts.push(`
    <button class="league-pill ${state.selectedLeague === 'all' ? 'active' : ''}" data-league="all">
      <span>🌍</span>
      <span>All 10 Leagues</span>
      ${state.selectedLeague === 'all' ? `<span class="league-count">${state.fixtures.length}</span>` : ''}
    </button>
  `);

  const groups = ['top5', 'other-european', 'uefa'];
  for (const g of groups) {
    parts.push('<div class="league-divider"></div>');
    for (const l of state.leagues.filter((x) => x.group === g)) {
      const cnt = counts.get(l.id);
      parts.push(`
        <button class="league-pill ${state.selectedLeague === l.id ? 'active' : ''}" data-league="${l.id}">
          <span>${l.flag}</span>
          <span>${escapeHtml(l.name)}</span>
          ${cnt !== undefined ? `<span class="league-count">${cnt}</span>` : ''}
        </button>
      `);
    }
  }

  bar.innerHTML = parts.join('');
}

function getFilteredFixtures() {
  const q = state.search.trim().toLowerCase();
  let list = state.fixtures.filter((fx) => {
    if (q) {
      const hay = `${fx.home.name} ${fx.away.name} ${fx.leagueName}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }

    const oddsInfo = state.oddsMap.get(fx.eventId);
    if (state.edgeFilter === 'ev_pos') {
      if (!oddsInfo?.value?.bestValueBet || oddsInfo.value.bestValueBet.evPct <= 0) {
        return false;
      }
    } else if (state.edgeFilter === 'ev_strong') {
      if (!oddsInfo?.value?.bestValueBet || oddsInfo.value.bestValueBet.evPct < 5) {
        return false;
      }
    } else if (state.edgeFilter === 'steam') {
      if (!oddsInfo?.value?.hasSteam) return false;
    }

    return true;
  });

  if (state.sortBy === 'ev') {
    list = list.slice().sort((a, b) => {
      const evA = state.oddsMap.get(a.eventId)?.value?.bestValueBet?.evPct ?? -999;
      const evB = state.oddsMap.get(b.eventId)?.value?.bestValueBet?.evPct ?? -999;
      return evB - evA || a.kickoffTs - b.kickoffTs;
    });
  } else if (state.sortBy === 'xg') {
    list = list.slice().sort((a, b) => {
      return (b.prediction?.xgTotal || 0) - (a.prediction?.xgTotal || 0);
    });
  }

  return list;
}

function renderTopValuePicks() {
  const grid = document.getElementById('top-picks-grid');
  const picks = [];

  for (const fx of state.fixtures) {
    const info = state.oddsMap.get(fx.eventId);
    const best = info?.value?.bestValueBet;
    if (!best || best.evPct < 1.5) continue;
    picks.push({ fx, best });
  }

  picks.sort((a, b) => b.best.evPct - a.best.evPct);
  const top = picks.slice(0, 6);

  if (top.length === 0) {
    const loading =
      state.loadingOddsProgress.total > 0 &&
      state.loadingOddsProgress.done < state.loadingOddsProgress.total;
    grid.innerHTML = `<div class="empty-hint">${
      loading
        ? 'Evaluating Flashscore bookmaker odds against Poisson model...'
        : 'No +1.5% EV opportunities found in current filter window yet. Try expanding the time window or selecting All 10 Leagues.'
    }</div>`;
    return;
  }

  grid.innerHTML = top
    .map(({ fx, best }) => {
      const inSlip = state.slip.some(
        (s) => s.eventId === fx.eventId && s.key === best.key,
      );
      return `
        <div class="pick-card">
          <div class="pick-card-top">
            <span>${fx.leagueFlag} ${escapeHtml(fx.leagueShort)} · ${formatDateHeading(fx.kickoffTs)} ${formatKickoffTime(fx.kickoffTs)}</span>
            <span class="ev-badge ${best.evPct >= 5 ? 'strong' : ''}">+${best.evPct}% EV</span>
          </div>
          <div class="pick-match" title="${escapeHtml(fx.home.name)} vs ${escapeHtml(fx.away.name)}">
            ${escapeHtml(fx.home.name)} vs ${escapeHtml(fx.away.name)}
          </div>
          <div class="pick-market-row">
            <div>
              <div class="pick-selection">${escapeHtml(best.label)}</div>
              <div class="text-dim" style="font-size:11px;">${escapeHtml(best.market)} · ${escapeHtml(best.bestBookmaker)}</div>
            </div>
            <button
              class="pick-odds-btn ${inSlip ? 'in-slip' : ''}"
              data-add-slip="1"
              data-event-id="${fx.eventId}"
              data-key="${best.key}"
              data-market="${escapeHtml(best.market)}"
              data-label="${escapeHtml(best.label)}"
              data-odds="${best.bestOdds}"
              data-bookmaker="${escapeHtml(best.bestBookmaker)}"
              data-prob="${(best.modelProb / 100).toFixed(4)}"
            >
              ${formatOdds(best.bestOdds)}
            </button>
          </div>
          <div class="pick-meta">
            <span>Model ${best.modelProb}% vs Imp ${best.impliedProb}%</span>
            <span>¼-Kelly ${best.kellyPct}%</span>
          </div>
        </div>
      `;
    })
    .join('');
}

function getMarketButtonsForFixture(fx, oddsInfo) {
  const p = fx.prediction.probs;
  const valMap = new Map(
    (oddsInfo?.value?.candidates || []).map((c) => [c.key, c]),
  );

  if (!oddsInfo) {
    return '<div class="odds-unavailable">Loading Flashscore odds...</div>';
  }
  if (!oddsInfo.available) {
    return '<div class="odds-unavailable">Odds not yet published on Flashscore</div>';
  }

  const m = oddsInfo.markets;
  let specs = [];
  if (state.marketView === '1x2') {
    specs = [
      { key: '1x2:1', label: '1', market: '1X2', pickLabel: `${fx.home.name} Win`, quote: m['1x2']?.['1'], prob: p['1'] },
      { key: '1x2:X', label: 'X', market: '1X2', pickLabel: 'Draw', quote: m['1x2']?.X, prob: p.X },
      { key: '1x2:2', label: '2', market: '1X2', pickLabel: `${fx.away.name} Win`, quote: m['1x2']?.['2'], prob: p['2'] },
    ];
  } else if (state.marketView === 'ou25') {
    specs = [
      { key: 'ou:over25', label: 'Over 2.5', market: 'Over/Under', pickLabel: 'Over 2.5 Goals', quote: m.overUnder?.['2.5']?.over, prob: p.over25 },
      { key: 'ou:under25', label: 'Under 2.5', market: 'Over/Under', pickLabel: 'Under 2.5 Goals', quote: m.overUnder?.['2.5']?.under, prob: p.under25 },
    ];
  } else if (state.marketView === 'btts') {
    specs = [
      { key: 'btts:yes', label: 'BTTS Yes', market: 'BTTS', pickLabel: 'BTTS - Yes', quote: m.btts?.yes, prob: p.bttsYes },
      { key: 'btts:no', label: 'BTTS No', market: 'BTTS', pickLabel: 'BTTS - No', quote: m.btts?.no, prob: p.bttsNo },
    ];
  } else if (state.marketView === 'dc') {
    specs = [
      { key: 'dc:1X', label: '1X', market: 'Double Chance', pickLabel: `${fx.home.shortName} or Draw`, quote: m.doubleChance?.['1X'], prob: p['1X'] },
      { key: 'dc:12', label: '12', market: 'Double Chance', pickLabel: 'Home or Away', quote: m.doubleChance?.['12'], prob: p['12'] },
      { key: 'dc:X2', label: 'X2', market: 'Double Chance', pickLabel: `Draw or ${fx.away.shortName}`, quote: m.doubleChance?.X2, prob: p.X2 },
    ];
  } else if (state.marketView === 'dnb') {
    specs = [
      { key: 'dnb:1', label: `${fx.home.shortName} DNB`, market: 'Draw No Bet', pickLabel: `${fx.home.name} DNB`, quote: m.dnb?.['1'], prob: p.dnb1 },
      { key: 'dnb:2', label: `${fx.away.shortName} DNB`, market: 'Draw No Bet', pickLabel: `${fx.away.name} DNB`, quote: m.dnb?.['2'], prob: p.dnb2 },
    ];
  }

  const valid = specs.filter((s) => s.quote && s.quote.bestOdds);
  if (valid.length === 0) {
    return '<div class="odds-unavailable">Market unavailable for this match</div>';
  }

  return specs
    .map((s) => {
      if (!s.quote || !s.quote.bestOdds) {
        return `<div class="odds-btn"><span class="odds-btn-label">${escapeHtml(s.label)}</span><span class="odds-btn-val">—</span></div>`;
      }
      const cand = valMap.get(s.key);
      const effectiveProb = cand ? cand.modelProb / 100 : s.prob;
      const ev = cand?.evPct ?? (effectiveProb * s.quote.bestOdds - 1) * 100;
      const evRounded = Number(ev.toFixed(1));
      const move = s.quote.movePct || 0;
      const inSlip = state.slip.some(
        (x) => x.eventId === fx.eventId && x.key === s.key,
      );
      const isValue = evRounded >= 2;
      const isSteam = move <= -4.5;

      let subText = `${Math.round(effectiveProb * 100)}%`;
      let subClass = '';
      if (evRounded > 0) {
        subText = `+${evRounded}% EV`;
        subClass = 'pos';
      } else if (isSteam) {
        subText = `↓ ${Math.abs(move).toFixed(0)}%`;
        subClass = 'steam';
      }

      return `
        <button
          class="odds-btn ${isValue ? 'value-hit' : ''} ${inSlip ? 'in-slip' : ''}"
          title="${escapeHtml(s.quote.bestBookmaker)} · Calibrated ${(effectiveProb * 100).toFixed(1)}% · Move ${move > 0 ? '+' : ''}${move.toFixed(1)}%"
          data-add-slip="1"
          data-event-id="${fx.eventId}"
          data-key="${s.key}"
          data-market="${escapeHtml(s.market)}"
          data-label="${escapeHtml(s.pickLabel)}"
          data-odds="${s.quote.bestOdds}"
          data-bookmaker="${escapeHtml(s.quote.bestBookmaker)}"
          data-prob="${effectiveProb.toFixed(4)}"
        >
          <span class="odds-btn-label">${escapeHtml(s.label)}</span>
          <span class="odds-btn-val">${formatOdds(s.quote.bestOdds)}</span>
          <span class="odds-btn-sub ${subClass}">${subText}</span>
        </button>
      `;
    })
    .join('');
}

function renderFormDots(form) {
  if (!form || form.length === 0) return '';
  return `<div class="form-dots">${form
    .slice(0, 5)
    .map(
      (f) =>
        `<span class="form-dot ${f.result}" title="${f.isHome ? 'vs' : '@'} ${escapeHtml(f.opponent)} (${f.score})">${f.result}</span>`,
    )
    .join('')}</div>`;
}

function renderFixtures() {
  const container = document.getElementById('fixtures-container');
  const list = getFilteredFixtures();

  if (state.loadingFixtures) {
    container.innerHTML = '<div class="loading-box">Fetching live Flashscore fixtures &amp; computing Poisson strengths...</div>';
    return;
  }

  if (list.length === 0) {
    container.innerHTML = '<div class="empty-hint">No fixtures match your current filters.</div>';
    return;
  }

  // Group by date when sorted by kickoff, otherwise flat list
  const groups = new Map();
  if (state.sortBy === 'kickoff') {
    for (const fx of list) {
      const key = formatDateHeading(fx.kickoffTs);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(fx);
    }
  } else {
    groups.set(
      state.sortBy === 'ev' ? 'Sorted by Highest Value (EV%)' : 'Sorted by Expected Goals (xG)',
      list,
    );
  }

  const html = [];
  for (const [dateLabel, items] of groups.entries()) {
    html.push(`<div class="date-group">`);
    html.push(`<div class="date-header"><span>${escapeHtml(dateLabel)}</span><span>${items.length} matches</span></div>`);
    html.push(`<div class="fixture-list">`);

    for (const fx of items) {
      const oddsInfo = state.oddsMap.get(fx.eventId);
      const p = fx.prediction.probs;
      const signals = oddsInfo?.value?.signals || [];

      html.push(`
        <article class="fixture-card" data-event-id="${fx.eventId}">
          <div class="fx-meta">
            <div class="fx-time">${formatKickoffTime(fx.kickoffTs)}</div>
            <div class="fx-league">${fx.leagueFlag} ${escapeHtml(fx.leagueName)}</div>
            <div class="fx-round">${escapeHtml(fx.round || fx.stage)}</div>
          </div>

          <div class="fx-teams">
            <div class="team-row">
              <div class="team-left">
                ${fx.home.logo ? `<img class="team-logo" src="${fx.home.logo}" alt="" loading="lazy" />` : ''}
                <span class="team-name">${escapeHtml(fx.home.name)}</span>
              </div>
              ${renderFormDots(fx.prediction.homeForm)}
            </div>
            <div class="team-row">
              <div class="team-left">
                ${fx.away.logo ? `<img class="team-logo" src="${fx.away.logo}" alt="" loading="lazy" />` : ''}
                <span class="team-name">${escapeHtml(fx.away.name)}</span>
              </div>
              ${renderFormDots(fx.prediction.awayForm)}
            </div>
            ${
              signals.length > 0
                ? `<div class="fx-signals">${signals
                    .slice(0, 3)
                    .map((s) => `<span class="sig-tag ${s.type}">${escapeHtml(s.label)}</span>`)
                    .join('')}</div>`
                : ''
            }
          </div>

          <div class="fx-model">
            <div class="xg-pill">
              <span>Model xG</span>
              <span class="xg-val">${fx.prediction.xgHome} – ${fx.prediction.xgAway}</span>
            </div>
            <div class="prob-bar" title="1X2 Model Probabilities: ${Math.round(p['1']*100)}% / ${Math.round(p.X*100)}% / ${Math.round(p['2']*100)}%">
              <div class="prob-seg-1" style="width:${(p['1'] * 100).toFixed(1)}%"></div>
              <div class="prob-seg-x" style="width:${(p.X * 100).toFixed(1)}%"></div>
              <div class="prob-seg-2" style="width:${(p['2'] * 100).toFixed(1)}%"></div>
            </div>
            <div class="prob-labels">
              <span>${Math.round(p['1'] * 100)}%</span>
              <span>O2.5 ${Math.round(p.over25 * 100)}%</span>
              <span>${Math.round(p['2'] * 100)}%</span>
            </div>
          </div>

          <div class="fx-odds">
            ${getMarketButtonsForFixture(fx, oddsInfo)}
          </div>

          <div class="fx-actions">
            <button class="btn btn-analyze" data-open-modal="${fx.eventId}" data-league="${fx.leagueId}">
              Analyze
            </button>
            <a class="fs-ext-link" href="${fx.flashscoreOddsUrl}" target="_blank" rel="noopener noreferrer">
              Flashscore ↗
            </a>
          </div>
        </article>
      `);
    }

    html.push(`</div></div>`);
  }

  container.innerHTML = html.join('');
}

function renderStandings() {
  const container = document.getElementById('standings-container');
  if (!state.standings || state.standings.length === 0) {
    container.innerHTML = '<div class="empty-hint">Select a specific league to view computed standings and Over 2.5 / BTTS betting trends.</div>';
    return;
  }

  container.innerHTML = `
    <div class="standings-card">
      <div class="section-header">
        <div>
          <h2>${escapeHtml(state.leagueMeta?.name || '')} — Table &amp; Betting Trends</h2>
          <p class="section-sub">
            Computed from ${state.leagueMeta?.matchCount || 0} Flashscore results · League avg ${((state.leagueMeta?.leagueAvgHomeGoals || 0) + (state.leagueMeta?.leagueAvgAwayGoals || 0)).toFixed(2)} goals/match
          </p>
        </div>
      </div>
      <table class="data-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Team</th>
            <th class="num">MP</th>
            <th class="num">W</th>
            <th class="num">D</th>
            <th class="num">L</th>
            <th class="num">GF:GA</th>
            <th class="num">GD</th>
            <th class="num">Pts</th>
            <th class="num">PPG</th>
            <th class="num">O2.5%</th>
            <th class="num">BTTS%</th>
            <th class="num">CS%</th>
            <th>Last 5</th>
          </tr>
        </thead>
        <tbody>
          ${state.standings
            .map(
              (t) => `
            <tr>
              <td class="mono">${t.rank}</td>
              <td>
                <div class="team-left">
                  ${t.logo ? `<img class="team-logo" src="${t.logo}" alt="" />` : ''}
                  <strong>${escapeHtml(t.name)}</strong>
                </div>
              </td>
              <td class="num">${t.overall.played}</td>
              <td class="num">${t.overall.wins}</td>
              <td class="num">${t.overall.draws}</td>
              <td class="num">${t.overall.losses}</td>
              <td class="num">${t.overall.gf}:${t.overall.ga}</td>
              <td class="num">${t.overall.gd > 0 ? '+' : ''}${t.overall.gd}</td>
              <td class="num"><strong>${t.overall.points}</strong></td>
              <td class="num">${t.overall.ppg.toFixed(2)}</td>
              <td class="num ${t.overall.over25Pct >= 60 ? 'text-sky' : ''}">${t.overall.over25Pct}%</td>
              <td class="num ${t.overall.bttsPct >= 60 ? 'text-emerald' : ''}">${t.overall.bttsPct}%</td>
              <td class="num">${t.overall.cleanSheetPct}%</td>
              <td>${renderFormDots(t.form)}</td>
            </tr>
          `,
            )
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderSlip() {
  const itemsEl = document.getElementById('slip-items');
  const countEl = document.getElementById('slip-leg-count');
  const mobileCountEl = document.getElementById('mobile-slip-count');

  countEl.textContent = `${state.slip.length} selection${state.slip.length === 1 ? '' : 's'}`;
  mobileCountEl.textContent = String(state.slip.length);

  if (state.slip.length === 0) {
    itemsEl.innerHTML = `<div class="slip-empty">Click any odds button on a fixture or value pick to add it to your slip and calculate combined EV &amp; Kelly stake.</div>`;
    document.getElementById('slip-total-odds').textContent = '—';
    document.getElementById('slip-model-prob').textContent = '—';
    document.getElementById('slip-ev').textContent = '—';
    document.getElementById('slip-kelly').textContent = '—';
    document.getElementById('slip-payout').textContent = '€0.00';
    return;
  }

  itemsEl.innerHTML = state.slip
    .map(
      (item, idx) => `
      <div class="slip-item">
        <div class="slip-item-top">
          <div class="slip-item-match">${escapeHtml(item.matchName)}</div>
          <button class="slip-remove" data-remove-slip="${idx}" title="Remove">✕</button>
        </div>
        <div class="slip-item-pick">${escapeHtml(item.label)}</div>
        <div class="slip-item-bottom">
          <span>${escapeHtml(item.market)} · ${escapeHtml(item.bookmaker)}</span>
          <strong class="mono text-emerald">${formatOdds(item.odds)}</strong>
        </div>
      </div>
    `,
    )
    .join('');

  let totalOdds = 1;
  let totalProb = 1;
  for (const item of state.slip) {
    totalOdds *= item.odds;
    totalProb *= item.prob;
  }

  const evPct = (totalProb * totalOdds - 1) * 100;
  const rawKelly =
    evPct > 0
      ? ((totalProb * totalOdds - 1) / Math.max(0.01, totalOdds - 1)) * 0.25
      : 0;
  const kellyFrac = Math.min(0.05, Math.max(0, rawKelly));
  const kellyEuro = state.bankroll * kellyFrac;
  const stake = Number(document.getElementById('slip-stake-input').value) || 0;

  document.getElementById('slip-total-odds').textContent = formatOdds(totalOdds);
  document.getElementById('slip-model-prob').textContent = `${(totalProb * 100).toFixed(1)}%`;
  const evEl = document.getElementById('slip-ev');
  evEl.textContent = `${evPct > 0 ? '+' : ''}${evPct.toFixed(1)}%`;
  evEl.className = `mono ${evPct > 0 ? 'text-emerald' : 'text-rose'}`;
  document.getElementById('slip-kelly').textContent =
    kellyEuro > 0 ? `€${kellyEuro.toFixed(2)} (${(kellyFrac * 100).toFixed(1)}%)` : 'No +EV';
  document.getElementById('slip-payout').textContent = `€${(stake * totalOdds).toFixed(2)}`;
}

async function loadOddsForFixtures(fixtures) {
  const candidates = fixtures.filter((fx) => !state.oddsMap.has(fx.eventId));
  if (candidates.length === 0) return;

  const progressEl = document.getElementById('odds-progress');
  const CHUNK_SIZE = 16;
  const target = candidates.slice(0, 64); // Load up to 64 upcoming matches immediately
  state.loadingOddsProgress = { done: 0, total: target.length };
  progressEl.textContent = `Loading Flashscore odds: 0/${target.length}`;

  for (let i = 0; i < target.length; i += CHUNK_SIZE) {
    const chunk = target.slice(i, i + CHUNK_SIZE);
    try {
      const resp = await fetchJson('/api/odds/batch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: chunk.map((fx) => ({
            eventId: fx.eventId,
            homeParticipantId: fx.home.participantId,
            awayParticipantId: fx.away.participantId,
            homeName: fx.home.name,
            homeShort: fx.home.shortName,
            awayName: fx.away.name,
            awayShort: fx.away.shortName,
            probs: fx.prediction.probs,
            homeSummary: fx.prediction.homeSummary,
            awaySummary: fx.prediction.awaySummary,
          })),
        }),
      });

      for (const [evId, data] of Object.entries(resp.oddsByEvent || {})) {
        state.oddsMap.set(evId, data);
      }
    } catch (err) {
      console.warn('Odds batch error:', err);
    }

    state.loadingOddsProgress.done = Math.min(target.length, i + chunk.length);
    progressEl.textContent =
      state.loadingOddsProgress.done < target.length
        ? `Loading Flashscore odds: ${state.loadingOddsProgress.done}/${target.length}`
        : `Odds loaded (${target.length} matches)`;

    renderTopValuePicks();
    renderFixtures();
  }
}

async function loadFixtures(forceRefresh = false) {
  state.loadingFixtures = true;
  if (forceRefresh) state.oddsMap.clear();
  setStatus('Fetching Flashscore fixtures...', true);
  renderFixtures();

  try {
    const url = `/api/fixtures?league=${encodeURIComponent(state.selectedLeague)}&days=${encodeURIComponent(state.days)}${forceRefresh ? '&refresh=1' : ''}`;
    const data = await fetchJson(url);
    state.fixtures = data.fixtures || [];
    state.standings = data.standings || null;
    state.leagueMeta = data.leagueMeta || null;
    state.loadingFixtures = false;

    const viewTabs = document.getElementById('league-view-tabs');
    viewTabs.classList.toggle('hidden', state.selectedLeague === 'all');
    if (state.selectedLeague === 'all') {
      state.leagueViewTab = 'fixtures';
    }
    syncViewTabs();

    setStatus(
      `${state.fixtures.length} upcoming fixtures · Flashscore live`,
      false,
    );
    renderLeagueBar();
    renderFixtures();
    renderStandings();
    renderTopValuePicks();

    // Stream Flashscore odds for visible fixtures
    loadOddsForFixtures(state.fixtures);
  } catch (err) {
    state.loadingFixtures = false;
    setStatus(`Error: ${err.message}`, false);
    document.getElementById('fixtures-container').innerHTML =
      `<div class="empty-hint text-rose">Failed to load fixtures: ${escapeHtml(err.message)}</div>`;
  }
}

function syncViewTabs() {
  const showStandings =
    state.selectedLeague !== 'all' && state.leagueViewTab === 'standings';
  document
    .getElementById('fixtures-view')
    .classList.toggle('hidden', showStandings);
  document
    .getElementById('standings-view')
    .classList.toggle('hidden', !showStandings);
  document
    .getElementById('top-picks-section')
    .classList.toggle('hidden', showStandings);

  document
    .querySelectorAll('#league-view-tabs button')
    .forEach((b) =>
      b.classList.toggle('active', b.dataset.view === state.leagueViewTab),
    );
}

async function openMatchModal(eventId, leagueId) {
  const modal = document.getElementById('match-modal');
  const body = document.getElementById('modal-body');
  modal.classList.remove('hidden');
  body.innerHTML = '<div class="loading-box">Loading full multi-bookmaker Flashscore odds &amp; team analytics...</div>';

  try {
    const data = await fetchJson(
      `/api/odds/${encodeURIComponent(eventId)}?leagueId=${encodeURIComponent(leagueId)}`,
    );
    const fx = data.fixture || state.fixtures.find((f) => f.eventId === eventId);
    const odds = data.odds;
    const value = data.value;

    if (!fx) {
      body.innerHTML = '<div class="empty-hint">Match details unavailable.</div>';
      return;
    }

    const pred = fx.prediction;
    const hSum = pred.homeSummary;
    const aSum = pred.awaySummary;

    // Collect bookmakers from 1x2 full time for comparison table
    const bmMap = new Map();
    const addQuotes = (quotes, colKey) => {
      for (const q of quotes || []) {
        if (!bmMap.has(q.bookmakerId)) {
          bmMap.set(q.bookmakerId, { name: q.bookmakerName });
        }
        bmMap.get(q.bookmakerId)[colKey] = q.odds;
      }
    };
    addQuotes(odds?.markets?.['1x2']?.['1']?.quotes, '1');
    addQuotes(odds?.markets?.['1x2']?.X?.quotes, 'X');
    addQuotes(odds?.markets?.['1x2']?.['2']?.quotes, '2');
    addQuotes(odds?.markets?.overUnder?.['2.5']?.over?.quotes, 'o25');
    addQuotes(odds?.markets?.overUnder?.['2.5']?.under?.quotes, 'u25');
    addQuotes(odds?.markets?.btts?.yes?.quotes, 'bttsY');
    addQuotes(odds?.markets?.btts?.no?.quotes, 'bttsN');

    const bmRows = [...bmMap.values()].slice(0, 12);

    body.innerHTML = `
      <div class="modal-header">
        <div>
          <div style="font-size:12px;color:var(--text-dim);margin-bottom:6px;">
            ${fx.leagueFlag} ${escapeHtml(fx.leagueName)} · ${escapeHtml(fx.round || fx.stage)} · ${formatDateHeading(fx.kickoffTs)} ${formatKickoffTime(fx.kickoffTs)}
          </div>
          <div class="modal-matchup">
            <div class="modal-team">
              ${fx.home.logo ? `<img src="${fx.home.logo}" alt="" />` : ''}
              <span>${escapeHtml(fx.home.name)}</span>
            </div>
            <span style="color:var(--text-muted);font-weight:700;">vs</span>
            <div class="modal-team">
              ${fx.away.logo ? `<img src="${fx.away.logo}" alt="" />` : ''}
              <span>${escapeHtml(fx.away.name)}</span>
            </div>
          </div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <a class="btn" href="${fx.flashscoreOddsUrl}" target="_blank" rel="noopener noreferrer">
            Open Flashscore Odds ↗
          </a>
        </div>
      </div>

      <div class="modal-grid">
        <div class="modal-box">
          <h4>Dixon-Coles Poisson Projection</h4>
          <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
            <div>
              <div style="font-size:11px;color:var(--text-dim);">${escapeHtml(fx.home.shortName)} xG</div>
              <div class="mono text-emerald" style="font-size:20px;font-weight:800;">${pred.xgHome}</div>
            </div>
            <div style="text-align:center;">
              <div style="font-size:11px;color:var(--text-dim);">Total xG</div>
              <div class="mono text-sky" style="font-size:20px;font-weight:800;">${pred.xgTotal}</div>
            </div>
            <div style="text-align:right;">
              <div style="font-size:11px;color:var(--text-dim);">${escapeHtml(fx.away.shortName)} xG</div>
              <div class="mono text-sky" style="font-size:20px;font-weight:800;">${pred.xgAway}</div>
            </div>
          </div>
          <div class="prob-bar" style="height:8px;margin-bottom:6px;">
            <div class="prob-seg-1" style="width:${(pred.probs['1'] * 100).toFixed(1)}%"></div>
            <div class="prob-seg-x" style="width:${(pred.probs.X * 100).toFixed(1)}%"></div>
            <div class="prob-seg-2" style="width:${(pred.probs['2'] * 100).toFixed(1)}%"></div>
          </div>
          <div class="prob-labels" style="font-size:11px;">
            <span>1: ${(pred.probs['1'] * 100).toFixed(1)}% (${formatOdds(pred.fairOdds['1'])})</span>
            <span>X: ${(pred.probs.X * 100).toFixed(1)}% (${formatOdds(pred.fairOdds.X)})</span>
            <span>2: ${(pred.probs['2'] * 100).toFixed(1)}% (${formatOdds(pred.fairOdds['2'])})</span>
          </div>
          <div style="margin-top:12px;font-size:11px;color:var(--text-dim);">Most Likely Scorelines</div>
          <div class="score-chips">
            ${pred.topScores.map((s) => `<span class="score-chip"><strong>${s.score}</strong> · ${s.prob}%</span>`).join('')}
          </div>
        </div>

        <div class="modal-box">
          <h4>Venue Splits &amp; Recent Form</h4>
          <table class="data-table">
            <thead>
              <tr>
                <th>Stat</th>
                <th class="num">${escapeHtml(fx.home.shortName)} (Home)</th>
                <th class="num">${escapeHtml(fx.away.shortName)} (Away)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Venue PPG</td>
                <td class="num">${hSum?.home?.ppg?.toFixed(2) ?? '—'}</td>
                <td class="num">${aSum?.away?.ppg?.toFixed(2) ?? '—'}</td>
              </tr>
              <tr>
                <td>Goals For / Agst</td>
                <td class="num">${hSum?.home?.avgGf ?? '—'} / ${hSum?.home?.avgGa ?? '—'}</td>
                <td class="num">${aSum?.away?.avgGf ?? '—'} / ${aSum?.away?.avgGa ?? '—'}</td>
              </tr>
              <tr>
                <td>Over 2.5 % (All)</td>
                <td class="num">${hSum?.overall?.over25Pct ?? '—'}%</td>
                <td class="num">${aSum?.overall?.over25Pct ?? '—'}%</td>
              </tr>
              <tr>
                <td>BTTS % (All)</td>
                <td class="num">${hSum?.overall?.bttsPct ?? '—'}%</td>
                <td class="num">${aSum?.overall?.bttsPct ?? '—'}%</td>
              </tr>
              <tr>
                <td>Last 5 Form</td>
                <td class="num">${renderFormDots(pred.homeForm)}</td>
                <td class="num">${renderFormDots(pred.awayForm)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="modal-box" style="margin-top:14px;">
        <h4>All Markets Value Breakdown (Model vs Flashscore Best Odds)</h4>
        ${
          value?.candidates?.length
            ? `
          <div style="overflow-x:auto;">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Market</th>
                  <th>Selection</th>
                  <th class="num">Model %</th>
                  <th class="num">Fair Odds</th>
                  <th class="num">Best Odds</th>
                  <th>Bookmaker</th>
                  <th class="num">Move</th>
                  <th class="num">EV %</th>
                  <th class="num">¼-Kelly</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                ${value.candidates
                  .slice()
                  .sort((a, b) => b.evPct - a.evPct)
                  .map(
                    (c) => `
                  <tr>
                    <td>${escapeHtml(c.market)}</td>
                    <td><strong>${escapeHtml(c.label)}</strong></td>
                    <td class="num">${c.modelProb}%</td>
                    <td class="num">${formatOdds(c.fairOdds)}</td>
                    <td class="num"><strong>${formatOdds(c.bestOdds)}</strong></td>
                    <td>${escapeHtml(c.bestBookmaker)}</td>
                    <td class="num ${c.movePct <= -4 ? 'text-amber' : ''}">${c.movePct > 0 ? '+' : ''}${c.movePct}%</td>
                    <td class="num ${c.evPct > 0 ? 'text-emerald' : 'text-rose'}"><strong>${c.evPct > 0 ? '+' : ''}${c.evPct}%</strong></td>
                    <td class="num">${c.kellyPct > 0 ? `${c.kellyPct}%` : '—'}</td>
                    <td class="num">
                      <button
                        class="pick-odds-btn"
                        data-add-slip="1"
                        data-event-id="${fx.eventId}"
                        data-key="${c.key}"
                        data-market="${escapeHtml(c.market)}"
                        data-label="${escapeHtml(c.label)}"
                        data-odds="${c.bestOdds}"
                        data-bookmaker="${escapeHtml(c.bestBookmaker)}"
                        data-prob="${(c.modelProb / 100).toFixed(4)}"
                      >
                        + Slip
                      </button>
                    </td>
                  </tr>
                `,
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        `
            : '<div class="empty-hint">No Flashscore bookmaker odds available yet for this match.</div>'
        }
      </div>

      ${
        bmRows.length > 0
          ? `
        <div class="modal-box" style="margin-top:14px;">
          <h4>Flashscore Bookmaker Odds Comparison (${odds.bookmakerCount} bookmakers)</h4>
          <div style="overflow-x:auto;">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Bookmaker</th>
                  <th class="num">1</th>
                  <th class="num">X</th>
                  <th class="num">2</th>
                  <th class="num">Over 2.5</th>
                  <th class="num">Under 2.5</th>
                  <th class="num">BTTS Yes</th>
                  <th class="num">BTTS No</th>
                </tr>
              </thead>
              <tbody>
                ${bmRows
                  .map(
                    (b) => `
                  <tr>
                    <td><strong>${escapeHtml(b.name)}</strong></td>
                    <td class="num">${formatOdds(b['1'])}</td>
                    <td class="num">${formatOdds(b.X)}</td>
                    <td class="num">${formatOdds(b['2'])}</td>
                    <td class="num">${formatOdds(b.o25)}</td>
                    <td class="num">${formatOdds(b.u25)}</td>
                    <td class="num">${formatOdds(b.bttsY)}</td>
                    <td class="num">${formatOdds(b.bttsN)}</td>
                  </tr>
                `,
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>
      `
          : ''
      }
    `;
  } catch (err) {
    body.innerHTML = `<div class="empty-hint text-rose">Failed to load match analysis: ${escapeHtml(err.message)}</div>`;
  }
}

function toggleSlipItem(btn) {
  const eventId = btn.dataset.eventId;
  const key = btn.dataset.key;
  const existingIdx = state.slip.findIndex(
    (s) => s.eventId === eventId && s.key === key,
  );
  if (existingIdx !== -1) {
    state.slip.splice(existingIdx, 1);
  } else {
    // Replace any existing selection from the same match (no conflicting same-game parlays)
    state.slip = state.slip.filter((s) => s.eventId !== eventId);
    const fx = state.fixtures.find((f) => f.eventId === eventId);
    state.slip.push({
      eventId,
      key,
      matchName: fx ? `${fx.home.name} vs ${fx.away.name}` : eventId,
      market: btn.dataset.market,
      label: btn.dataset.label,
      odds: Number(btn.dataset.odds),
      bookmaker: btn.dataset.bookmaker,
      prob: Number(btn.dataset.prob),
    });
  }
  saveSlip();
  renderSlip();
  renderTopValuePicks();
  renderFixtures();
}

function setupEventListeners() {
  document.getElementById('league-bar').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-league]');
    if (!btn) return;
    state.selectedLeague = btn.dataset.league;
    loadFixtures();
  });

  document.getElementById('days-filter').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-days]');
    if (!btn) return;
    state.days = btn.dataset.days;
    document
      .querySelectorAll('#days-filter button')
      .forEach((b) => b.classList.toggle('active', b === btn));
    loadFixtures();
  });

  document.getElementById('market-filter').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-market]');
    if (!btn) return;
    state.marketView = btn.dataset.market;
    document
      .querySelectorAll('#market-filter button')
      .forEach((b) => b.classList.toggle('active', b === btn));
    renderFixtures();
  });

  document.getElementById('edge-filter').addEventListener('change', (e) => {
    state.edgeFilter = e.target.value;
    renderFixtures();
  });

  document.getElementById('sort-select').addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    renderFixtures();
  });

  document.getElementById('team-search').addEventListener('input', (e) => {
    state.search = e.target.value;
    renderFixtures();
  });

  document.getElementById('league-view-tabs').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-view]');
    if (!btn) return;
    state.leagueViewTab = btn.dataset.view;
    syncViewTabs();
  });

  document.getElementById('odds-format-toggle').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-format]');
    if (!btn) return;
    state.oddsFormat = btn.dataset.format;
    document
      .querySelectorAll('#odds-format-toggle button')
      .forEach((b) => b.classList.toggle('active', b === btn));
    renderTopValuePicks();
    renderFixtures();
    renderSlip();
  });

  document.getElementById('bankroll-input').addEventListener('input', (e) => {
    state.bankroll = Math.max(1, Number(e.target.value) || 1000);
    try {
      localStorage.setItem('pitchedge_bankroll', String(state.bankroll));
    } catch {}
    renderSlip();
  });

  document.getElementById('slip-stake-input').addEventListener('input', renderSlip);

  document.getElementById('refresh-btn').addEventListener('click', () => {
    loadFixtures(true);
  });

  document.getElementById('clear-slip-btn').addEventListener('click', () => {
    state.slip = [];
    saveSlip();
    renderSlip();
    renderTopValuePicks();
    renderFixtures();
  });

  document.getElementById('slip-items').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-remove-slip]');
    if (!btn) return;
    state.slip.splice(Number(btn.dataset.removeSlip), 1);
    saveSlip();
    renderSlip();
    renderTopValuePicks();
    renderFixtures();
  });

  document.getElementById('mobile-slip-btn').addEventListener('click', () => {
    document.getElementById('bet-slip-panel').classList.toggle('mobile-open');
  });

  // Global delegation for Add-to-Slip and Analyze Modal
  document.body.addEventListener('click', (e) => {
    const slipBtn = e.target.closest('[data-add-slip]');
    if (slipBtn) {
      toggleSlipItem(slipBtn);
      return;
    }

    const modalBtn = e.target.closest('[data-open-modal]');
    if (modalBtn) {
      openMatchModal(modalBtn.dataset.eventId, modalBtn.dataset.league);
    }
  });

  const modal = document.getElementById('match-modal');
  document.getElementById('modal-close-btn').addEventListener('click', () => {
    modal.classList.add('hidden');
  });
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.add('hidden');
  });
}

async function init() {
  document.getElementById('bankroll-input').value = String(state.bankroll);
  setupEventListeners();
  renderSlip();

  const data = await fetchJson('/api/leagues');
  state.leagues = data.leagues || [];
  renderLeagueBar();
  await loadFixtures();
}

init();
