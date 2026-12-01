const I18N = {
  en: {
    pageTitle: 'PitchEdge — European Football Betting & Value Terminal',
    brandSub: 'Betano.pt & Betclic.pt · Flashscore Value Terminal',
    statusConnecting: 'Connecting to Flashscore...',
    statusFetching: 'Fetching Flashscore fixtures...',
    statusLive: '{count} upcoming fixtures · Betano & Betclic',
    statusError: 'Error: {msg}',
    bankrollLabel: 'Bankroll (€)',
    bankrollTitle: 'Bankroll for Quarter-Kelly stake sizing',
    oddsFormatTitle: 'Odds display format',
    fmtDec: 'Dec',
    fmtFrac: 'Frac',
    fmtUs: 'US',
    refreshBtn: '↻ Refresh',
    refreshTitle: 'Force refresh Flashscore feeds',
    mobileSlip: 'Slip',
    windowLabel: 'Window',
    days7: '7 Days',
    days14: '14 Days',
    daysAll: 'All',
    marketLabel: 'Market',
    mktOu25: 'O/U 2.5',
    mktBtts: 'BTTS',
    mktDc: 'Double Chance',
    mktDnb: 'DNB',
    edgeFilterLabel: 'Edge Filter',
    edgeAll: 'All Fixtures',
    edgeEvPos: 'Positive EV (> 0%)',
    edgeEvStrong: 'Strong Value (+5% EV)',
    edgeSteam: 'Steam / Odds Drops',
    sortLabel: 'Sort',
    sortKickoff: 'Kickoff Time',
    sortEv: 'Highest Value (EV%)',
    sortXg: 'Highest Expected Goals',
    searchPlaceholder: 'Search team...',
    tabFixtures: 'Fixtures & Odds',
    tabStandings: 'Table & Trends',
    topPicksTitle: 'Top Value Picks',
    topPicksSub: 'Model probability (Dixon-Coles Poisson + home/away form) vs best Betano.pt & Betclic.pt odds',
    topPicksScanning: 'Scanning Flashscore fixtures and Betano.pt / Betclic.pt odds...',
    topPicksEvaluating: 'Evaluating Betano.pt & Betclic.pt odds against Poisson model...',
    topPicksEmpty: 'No +1.5% EV opportunities found in current filter window yet. Try expanding the time window or selecting All 10 Leagues.',
    loadingFixturesInit: 'Loading fixtures across leagues...',
    loadingFixturesLive: 'Fetching live Flashscore fixtures & computing Poisson strengths...',
    noFixturesMatch: 'No fixtures match your current filters.',
    failedLoadFixtures: 'Failed to load fixtures: {msg}',
    slipTitle: 'Bet Slip & EV Builder',
    clearBtn: 'Clear',
    slipEmpty: 'Click any odds button on a fixture or value pick to add it to your slip and calculate combined EV & Kelly stake.',
    slipCombinedOdds: 'Combined Odds',
    slipModelProb: 'Model Win Prob',
    slipCombinedEv: 'Combined EV',
    slipKellyRec: 'Quarter-Kelly Rec.',
    slipStakeLabel: 'Your Stake (€)',
    slipReturn: 'Potential Return',
    disclaimerHtml: '<strong>Analytics Disclaimer:</strong> Probabilities are statistical estimates from historical Flashscore match data. Odds are sourced live from Betano.pt and Betclic.pt via Flashscore. Bet responsibly.',
    allLeagues: 'All 10 Leagues',
    today: 'Today',
    tomorrow: 'Tomorrow',
    matchesCount: '{count} matches',
    matchSingular: '1 match',
    sortedByEv: 'Sorted by Highest Value (EV%)',
    sortedByXg: 'Sorted by Expected Goals (xG)',
    modelXg: 'Model xG',
    over25Short: 'O2.5',
    analyzeBtn: 'Analyze',
    flashscoreLink: 'Flashscore ↗',
    loadingOdds: 'Loading Betano & Betclic odds...',
    oddsUnavailable: 'Odds not yet published on Betano / Betclic',
    marketUnavailable: 'Market unavailable for this match',
    oddsProgressLoading: 'Loading Betano/Betclic odds: {done}/{total}',
    oddsProgressDone: 'Betano & Betclic odds loaded ({total} matches)',
    modelVsImp: 'Model {model}% vs Imp {imp}%',
    kellyPctLabel: '¼-Kelly {pct}%',
    selectionsSingular: '1 selection',
    selectionsPlural: '{count} selections',
    removeTitle: 'Remove',
    noPlusEv: 'No +EV',
    standingsSelectLeague: 'Select a specific league to view computed standings and Over 2.5 / BTTS betting trends.',
    standingsTitle: '{name} — Table & Betting Trends',
    standingsSub: 'Computed from {count} Flashscore results · League avg {avg} goals/match',
    thTeam: 'Team',
    thMp: 'MP',
    thW: 'W',
    thD: 'D',
    thL: 'L',
    thGfGa: 'GF:GA',
    thGd: 'GD',
    thPts: 'Pts',
    thPpg: 'PPG',
    thO25: 'O2.5%',
    thBtts: 'BTTS%',
    thCs: 'CS%',
    thLast5: 'Last 5',
    modalLoading: 'Loading Betano.pt & Betclic.pt odds & team analytics...',
    modalUnavailable: 'Match details unavailable.',
    modalLoadError: 'Failed to load match analysis: {msg}',
    openFlashscoreOdds: 'Open Flashscore Odds ↗',
    poissonTitle: 'Dixon-Coles Poisson Projection',
    totalXg: 'Total xG',
    mostLikelyScores: 'Most Likely Scorelines',
    venueSplitsTitle: 'Venue Splits & Recent Form',
    thStat: 'Stat',
    homeTag: 'Home',
    awayTag: 'Away',
    statVenuePpg: 'Venue PPG',
    statGoalsForAgst: 'Goals For / Agst',
    statOver25All: 'Over 2.5 % (All)',
    statBttsAll: 'BTTS % (All)',
    statLast5Form: 'Last 5 Form',
    allMarketsTitle: 'All Markets Value Breakdown (Model vs Betano.pt & Betclic.pt Best Odds)',
    thMarket: 'Market',
    thSelection: 'Selection',
    thModelPct: 'Model %',
    thFairOdds: 'Fair Odds',
    thBestOdds: 'Best Odds',
    thBookmaker: 'Bookmaker',
    thMove: 'Move',
    addToSlipShort: '+ Slip',
    noMatchOddsYet: 'No Betano.pt or Betclic.pt odds available yet for this match.',
    bookieComparisonTitle: 'Betano.pt vs Betclic.pt Odds Comparison ({count} bookmakers)',
    thOver25: 'Over 2.5',
    thUnder25: 'Under 2.5',
    thBttsYes: 'BTTS Yes',
    thBttsNo: 'BTTS No',
    btnOver25: 'Over 2.5',
    btnUnder25: 'Under 2.5',
    btnBttsYes: 'BTTS Yes',
    btnBttsNo: 'BTTS No',
    btnDnbSuffix: 'DNB',
    calibratedTooltip: '{bm} · Calibrated {prob}% · Move {move}%',
    closeLabel: 'Close',
    formLetters: { W: 'W', D: 'D', L: 'L' },
    markets: {
      '1X2': '1X2',
      'Over/Under': 'Over/Under',
      BTTS: 'BTTS',
      'Double Chance': 'Double Chance',
      'Draw No Bet': 'Draw No Bet',
      'Asian Handicap': 'Asian Handicap',
      'European Handicap': 'European Handicap',
      'HT / FT': 'HT / FT',
      'Correct Score': 'Correct Score',
      'Odd / Even': 'Odd / Even',
    },
    backToFixtures: '← Back to Fixtures',
    footballCrumb: 'Football',
    mpTabOverview: 'Overview',
    mpTabOdds: 'Odds',
    mpTabH2H: 'Recent & H2H',
    mpTabStandings: 'Standings',
    mpTabModel: 'Model & +EV',
    mpOddsTitle: 'Betano.pt & Betclic.pt Odds',
    mpPeriodFT: 'Full Time',
    mpPeriod1H: '1st Half',
    mpPeriod2H: '2nd Half',
    mpMkt1x2: '1X2',
    mpMktOu: 'Over/Under',
    mpMktBtts: 'BTTS',
    mpMktDc: 'Double Chance',
    mpMktDnb: 'Draw No Bet',
    mpMktAh: 'Asian Handicap',
    mpMktEh: 'European Handicap',
    mpMktHft: 'HT / FT',
    mpMktCs: 'Correct Score',
    mpMktOe: 'Odd / Even',
    mpBookmakerCol: 'Bookmaker',
    mpOpeningTooltip: 'Opening: {val}',
    mpGoalLine: 'Line',
    mpOverLabel: 'Over',
    mpUnderLabel: 'Under',
    mpOddLabel: 'Odd',
    mpEvenLabel: 'Even',
    mpRecentTitle: 'Recent Matches & Head-to-Head',
    mpRecentOverall: 'Overall',
    mpRecentVenue: 'Home / Away',
    mpLastMatchesTeam: 'Last matches: {team}',
    mpH2hTitle: 'Head-to-Head (H2H): {home} vs {away}',
    mpNoRecentMatches: 'No recent match records available.',
    mpNoH2hMatches: 'No recent head-to-head meetings found.',
    mpStandingsTitle: '{name} — Competition Standings',
    mpDomesticStandingsTitle: 'Domestic League Table: {name}',
    mpNoStandings: 'Standings table unavailable for this competition.',
    mpRankBadge: '#{rank}',
    mpNoOddsForSelection: 'No Betano.pt or Betclic.pt odds available for this market/period.',
  },
  pt: {
    pageTitle: 'PitchEdge — Terminal de Apostas e Valor no Futebol Europeu',
    brandSub: 'Betano.pt & Betclic.pt · Terminal de Valor Flashscore',
    statusConnecting: 'A ligar ao Flashscore...',
    statusFetching: 'A obter jogos do Flashscore...',
    statusLive: '{count} próximos jogos · Betano & Betclic',
    statusError: 'Erro: {msg}',
    bankrollLabel: 'Banca (€)',
    bankrollTitle: 'Banca para cálculo da stake Quarter-Kelly',
    oddsFormatTitle: 'Formato das odds',
    fmtDec: 'Dec',
    fmtFrac: 'Frac',
    fmtUs: 'EUA',
    refreshBtn: '↻ Atualizar',
    refreshTitle: 'Forçar atualização dos dados Flashscore',
    mobileSlip: 'Boletim',
    windowLabel: 'Janela',
    days7: '7 Dias',
    days14: '14 Dias',
    daysAll: 'Todos',
    marketLabel: 'Mercado',
    mktOu25: 'Mais/Menos 2.5',
    mktBtts: 'Ambas Marcam',
    mktDc: 'Dupla Hipótese',
    mktDnb: 'Empate Anula',
    edgeFilterLabel: 'Filtro de Valor',
    edgeAll: 'Todos os Jogos',
    edgeEvPos: 'EV Positivo (> 0%)',
    edgeEvStrong: 'Valor Forte (+5% EV)',
    edgeSteam: 'Steam / Queda de Odds',
    sortLabel: 'Ordenar',
    sortKickoff: 'Hora do Jogo',
    sortEv: 'Maior Valor (EV%)',
    sortXg: 'Maior Golos Esperados',
    searchPlaceholder: 'Pesquisar equipa...',
    tabFixtures: 'Jogos e Odds',
    tabStandings: 'Classificação e Tendências',
    topPicksTitle: 'Melhores Oportunidades de Valor',
    topPicksSub: 'Probabilidade do modelo (Poisson Dixon-Coles + forma casa/fora) vs melhores odds Betano.pt e Betclic.pt',
    topPicksScanning: 'A analisar jogos Flashscore e odds Betano.pt / Betclic.pt...',
    topPicksEvaluating: 'A avaliar odds Betano.pt e Betclic.pt face ao modelo Poisson...',
    topPicksEmpty: 'Ainda não há oportunidades +1.5% EV nesta janela. Tente alargar a janela temporal ou selecionar Todas as 10 Ligas.',
    loadingFixturesInit: 'A carregar jogos das ligas...',
    loadingFixturesLive: 'A obter jogos Flashscore e a calcular forças Poisson...',
    noFixturesMatch: 'Nenhum jogo corresponde aos filtros atuais.',
    failedLoadFixtures: 'Falha ao carregar jogos: {msg}',
    slipTitle: 'Boletim e Simulador EV',
    clearBtn: 'Limpar',
    slipEmpty: 'Clique em qualquer odd de um jogo ou oportunidade de valor para adicionar ao boletim e calcular o EV combinado e stake Kelly.',
    slipCombinedOdds: 'Odd Combinada',
    slipModelProb: 'Prob. Modelo',
    slipCombinedEv: 'EV Combinado',
    slipKellyRec: 'Rec. Quarter-Kelly',
    slipStakeLabel: 'Valor da Aposta (€)',
    slipReturn: 'Retorno Potencial',
    disclaimerHtml: '<strong>Aviso Analítico:</strong> As probabilidades são estimativas estatísticas baseadas em dados históricos do Flashscore. As odds são obtidas em direto da Betano.pt e Betclic.pt via Flashscore. Aposte com responsabilidade.',
    allLeagues: 'Todas as 10 Ligas',
    today: 'Hoje',
    tomorrow: 'Amanhã',
    matchesCount: '{count} jogos',
    matchSingular: '1 jogo',
    sortedByEv: 'Ordenado por Maior Valor (EV%)',
    sortedByXg: 'Ordenado por Golos Esperados (xG)',
    modelXg: 'xG Modelo',
    over25Short: '+2.5',
    analyzeBtn: 'Analisar',
    flashscoreLink: 'Flashscore ↗',
    loadingOdds: 'A carregar odds Betano e Betclic...',
    oddsUnavailable: 'Odds ainda não publicadas na Betano / Betclic',
    marketUnavailable: 'Mercado indisponível para este jogo',
    oddsProgressLoading: 'A carregar odds Betano/Betclic: {done}/{total}',
    oddsProgressDone: 'Odds Betano e Betclic carregadas ({total} jogos)',
    modelVsImp: 'Modelo {model}% vs Imp {imp}%',
    kellyPctLabel: '¼-Kelly {pct}%',
    selectionsSingular: '1 seleção',
    selectionsPlural: '{count} seleções',
    removeTitle: 'Remover',
    noPlusEv: 'Sem +EV',
    standingsSelectLeague: 'Selecione uma liga específica para ver a classificação calculada e tendências de Mais 2.5 / Ambas Marcam.',
    standingsTitle: '{name} — Classificação e Tendências de Apostas',
    standingsSub: 'Calculado a partir de {count} resultados Flashscore · Média da liga {avg} golos/jogo',
    thTeam: 'Equipa',
    thMp: 'J',
    thW: 'V',
    thD: 'E',
    thL: 'D',
    thGfGa: 'GM:GS',
    thGd: 'DG',
    thPts: 'Pts',
    thPpg: 'PPJ',
    thO25: '+2.5%',
    thBtts: 'AM%',
    thCs: 'SF%',
    thLast5: 'Últimos 5',
    modalLoading: 'A carregar odds Betano.pt e Betclic.pt e análise das equipas...',
    modalUnavailable: 'Detalhes do jogo indisponíveis.',
    modalLoadError: 'Falha ao carregar análise do jogo: {msg}',
    openFlashscoreOdds: 'Abrir Odds Flashscore ↗',
    poissonTitle: 'Projeção Poisson Dixon-Coles',
    totalXg: 'xG Total',
    mostLikelyScores: 'Resultados Mais Prováveis',
    venueSplitsTitle: 'Desempenho Casa/Fora e Forma Recente',
    thStat: 'Estatística',
    homeTag: 'Casa',
    awayTag: 'Fora',
    statVenuePpg: 'PPJ (Casa/Fora)',
    statGoalsForAgst: 'Golos Marc. / Sofr.',
    statOver25All: 'Mais 2.5 % (Geral)',
    statBttsAll: 'Ambas Marcam % (Geral)',
    statLast5Form: 'Forma (Últimos 5)',
    allMarketsTitle: 'Análise de Valor por Mercado (Modelo vs Melhores Odds Betano.pt e Betclic.pt)',
    thMarket: 'Mercado',
    thSelection: 'Seleção',
    thModelPct: 'Modelo %',
    thFairOdds: 'Odd Justa',
    thBestOdds: 'Melhor Odd',
    thBookmaker: 'Casa',
    thMove: 'Var.',
    addToSlipShort: '+ Boletim',
    noMatchOddsYet: 'Ainda não há odds da Betano.pt ou Betclic.pt disponíveis para este jogo.',
    bookieComparisonTitle: 'Comparação de Odds: Betano.pt vs Betclic.pt ({count} casas)',
    thOver25: 'Mais 2.5',
    thUnder25: 'Menos 2.5',
    thBttsYes: 'Ambas Sim',
    thBttsNo: 'Ambas Não',
    btnOver25: 'Mais 2.5',
    btnUnder25: 'Menos 2.5',
    btnBttsYes: 'Ambas Sim',
    btnBttsNo: 'Ambas Não',
    btnDnbSuffix: 'Emp. Anula',
    calibratedTooltip: '{bm} · Calibrado {prob}% · Var. {move}%',
    closeLabel: 'Fechar',
    formLetters: { W: 'V', D: 'E', L: 'D' },
    markets: {
      '1X2': '1X2',
      'Over/Under': 'Mais/Menos',
      BTTS: 'Ambas Marcam',
      'Double Chance': 'Dupla Hipótese',
      'Draw No Bet': 'Empate Anula',
      'Asian Handicap': 'Handicap Asiático',
      'European Handicap': 'Handicap Europeu',
      'HT / FT': 'Intervalo / Final',
      'Correct Score': 'Resultado Exato',
      'Odd / Even': 'Ímpar / Par',
    },
    backToFixtures: '← Voltar aos Jogos',
    footballCrumb: 'Futebol',
    mpTabOverview: 'Resumo',
    mpTabOdds: 'Odds',
    mpTabH2H: 'Últimos Jogos & H2H',
    mpTabStandings: 'Classificações',
    mpTabModel: 'Modelo & +EV',
    mpOddsTitle: 'Odds Betano.pt & Betclic.pt',
    mpPeriodFT: 'Tempo Regular',
    mpPeriod1H: '1ª Parte',
    mpPeriod2H: '2ª Parte',
    mpMkt1x2: '1X2',
    mpMktOu: 'Mais de/Menos de',
    mpMktBtts: 'Ambas Marcam',
    mpMktDc: 'Hipótese Dupla',
    mpMktDnb: 'Empate Anula',
    mpMktAh: 'Handicap Asiático',
    mpMktEh: 'Handicap Europeu',
    mpMktHft: 'Intervalo / Final',
    mpMktCs: 'Resultado Exato',
    mpMktOe: 'Ímpar / Par',
    mpBookmakerCol: 'Casa de Apostas',
    mpOpeningTooltip: 'Abertura: {val}',
    mpGoalLine: 'Linha',
    mpOverLabel: 'Mais',
    mpUnderLabel: 'Menos',
    mpOddLabel: 'Ímpar',
    mpEvenLabel: 'Par',
    mpRecentTitle: 'Últimos Registos de Partidas & H2H',
    mpRecentOverall: 'Geral',
    mpRecentVenue: 'Casa / Fora',
    mpLastMatchesTeam: 'Últimos jogos: {team}',
    mpH2hTitle: 'Confronto Direto (H2H): {home} vs {away}',
    mpNoRecentMatches: 'Sem registos de jogos recentes disponíveis.',
    mpNoH2hMatches: 'Sem confrontos diretos recentes registados.',
    mpStandingsTitle: '{name} — Classificação da Competição',
    mpDomesticStandingsTitle: 'Classificação Liga Nacional: {name}',
    mpNoStandings: 'Classificação indisponível para esta competição.',
    mpRankBadge: '#{rank}',
    mpNoOddsForSelection: 'Sem odds Betano.pt ou Betclic.pt disponíveis para este mercado/período.',
  },
};

const LEAGUE_NAMES_PT = {
  'champions-league': 'Liga dos Campeões UEFA',
  'europa-league': 'Liga Europa UEFA',
  'conference-league': 'Liga Conferência UEFA',
};

const state = {
  lang: 'en',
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
  statusState: { key: 'statusConnecting', params: {}, isLoading: false },
  openModal: null, // kept for compatibility
  matchPage: null, // { eventId, leagueId, data, tab, oddsMarket, oddsPeriod, h2hMode }
};

// Restore bet slip and preferences
try {
  const savedLang = localStorage.getItem('pitchedge_lang');
  if (savedLang === 'pt' || savedLang === 'en') {
    state.lang = savedLang;
  }
  const savedSlip = localStorage.getItem('pitchedge_slip');
  if (savedSlip) state.slip = JSON.parse(savedSlip);
  const savedBankroll = localStorage.getItem('pitchedge_bankroll');
  if (savedBankroll) state.bankroll = Number(savedBankroll) || 1000;
} catch {}

function t(key, params = {}) {
  const dict = I18N[state.lang] || I18N.en;
  let str = dict[key] ?? I18N.en[key] ?? key;
  for (const [k, v] of Object.entries(params)) {
    str = str.replaceAll(`{${k}}`, String(v));
  }
  return str;
}

function getLeagueDisplayName(league) {
  if (!league) return '';
  if (state.lang === 'pt' && LEAGUE_NAMES_PT[league.id]) {
    return LEAGUE_NAMES_PT[league.id];
  }
  return league.name;
}

function translateMarket(market) {
  return I18N[state.lang]?.markets?.[market] || market;
}

function translateSelection(key, fx, fallback = '') {
  const homeName = fx?.home?.name || (state.lang === 'pt' ? 'Casa' : 'Home');
  const awayName = fx?.away?.name || (state.lang === 'pt' ? 'Fora' : 'Away');
  const homeShort = fx?.home?.shortName || homeName;
  const awayShort = fx?.away?.shortName || awayName;

  if (state.lang === 'pt') {
    switch (key) {
      case '1x2:1': return `Vitória ${homeName}`;
      case '1x2:X': return 'Empate';
      case '1x2:2': return `Vitória ${awayName}`;
      case 'ou:over15': return 'Mais de 1.5 Golos';
      case 'ou:over25': return 'Mais de 2.5 Golos';
      case 'ou:under25': return 'Menos de 2.5 Golos';
      case 'ou:over35': return 'Mais de 3.5 Golos';
      case 'ou:under35': return 'Menos de 3.5 Golos';
      case 'btts:yes': return 'Ambas Marcam - Sim';
      case 'btts:no': return 'Ambas Marcam - Não';
      case 'dc:1X': return `${homeShort} ou Empate (1X)`;
      case 'dc:X2': return `Empate ou ${awayShort} (X2)`;
      case 'dc:12': return 'Casa ou Fora (12)';
      case 'dnb:1': return `${homeName} (Empate Anula)`;
      case 'dnb:2': return `${awayName} (Empate Anula)`;
      default: return fallback;
    }
  }

  switch (key) {
    case '1x2:1': return `${homeName} Win`;
    case '1x2:X': return 'Draw';
    case '1x2:2': return `${awayName} Win`;
    case 'ou:over15': return 'Over 1.5 Goals';
    case 'ou:over25': return 'Over 2.5 Goals';
    case 'ou:under25': return 'Under 2.5 Goals';
    case 'ou:over35': return 'Over 3.5 Goals';
    case 'ou:under35': return 'Under 3.5 Goals';
    case 'btts:yes': return 'BTTS - Yes';
    case 'btts:no': return 'BTTS - No';
    case 'dc:1X': return `${homeShort} or Draw (1X)`;
    case 'dc:X2': return `Draw or ${awayShort} (X2)`;
    case 'dc:12': return 'Home or Away (12)';
    case 'dnb:1': return `${homeName} DNB`;
    case 'dnb:2': return `${awayName} DNB`;
    default: return fallback;
  }
}

function translateSignal(sig, fx) {
  if (!sig) return '';
  if (state.lang === 'en') {
    if (sig.type === 'value' && sig.key) {
      return `+${sig.evPct}% EV: ${translateSelection(sig.key, fx, sig.label)}`;
    }
    return sig.label;
  }

  if (sig.type === 'btts' && sig.pct !== undefined) {
    return `Ambas Marcam ${sig.pct}%`;
  }
  if (sig.type === 'goals' && sig.pct !== undefined) {
    return `Mais 2.5 em ${sig.pct}%`;
  }
  if (sig.type === 'form' && sig.teamShort) {
    const venue = sig.side === 'home' ? 'Casa' : 'Fora';
    return `${sig.teamShort} ${venue} ${sig.ppg} PPJ`;
  }
  if (sig.type === 'steam' && sig.key) {
    return `Steam ${translateSelection(sig.key, fx, sig.label)} (${sig.movePct}%)`;
  }
  if (sig.type === 'value' && sig.key) {
    return `+${sig.evPct}% EV: ${translateSelection(sig.key, fx, sig.label)}`;
  }
  return sig.label;
}

function renderOddsProgressText() {
  const progressEl = document.getElementById('odds-progress');
  if (!progressEl) return;
  const { done, total } = state.loadingOddsProgress;
  if (!total) {
    progressEl.textContent = '';
    return;
  }
  progressEl.textContent =
    done < total
      ? t('oddsProgressLoading', { done, total })
      : t('oddsProgressDone', { total });
}

function applyStaticTranslations() {
  document.documentElement.lang = state.lang;
  document.title = t('pageTitle');

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    el.innerHTML = t(el.dataset.i18nHtml);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder));
  });
  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    el.setAttribute('title', t(el.dataset.i18nTitle));
  });

  const modalCloseBtn = document.getElementById('modal-close-btn');
  if (modalCloseBtn) modalCloseBtn.setAttribute('aria-label', t('closeLabel'));

  document.querySelectorAll('#lang-toggle button[data-lang]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === state.lang);
  });

  setStatus(state.statusState.key, state.statusState.isLoading, state.statusState.params);
  renderOddsProgressText();
}

function setLanguage(lang) {
  if (lang !== 'pt' && lang !== 'en') return;
  state.lang = lang;
  try {
    localStorage.setItem('pitchedge_lang', lang);
  } catch {}

  applyStaticTranslations();
  renderLeagueBar();
  renderTopValuePicks();
  renderFixtures();
  renderStandings();
  renderSlip();
  if (state.matchPage) {
    renderMatchPage();
  }
}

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
  const locale = state.lang === 'pt' ? 'pt-PT' : 'en-GB';
  return d.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
}

function formatDateHeading(ts) {
  const d = new Date(ts);
  const now = new Date();
  const todayKey = now.toDateString();
  const tom = new Date(now.getTime() + 86400000).toDateString();
  if (d.toDateString() === todayKey) return t('today');
  if (d.toDateString() === tom) return t('tomorrow');
  const locale = state.lang === 'pt' ? 'pt-PT' : 'en-GB';
  return d.toLocaleDateString(locale, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

function setStatus(key, isLoading = false, params = {}) {
  state.statusState = { key, isLoading, params };
  const pill = document.getElementById('live-status');
  const label = document.getElementById('status-text');
  pill.classList.toggle('loading', isLoading);
  label.textContent = t(key, params);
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
      <span>${escapeHtml(t('allLeagues'))}</span>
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
          <span>${escapeHtml(getLeagueDisplayName(l))}</span>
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
      const leagueObj = state.leagues.find((l) => l.id === fx.leagueId);
      const hay = `${fx.home.name} ${fx.away.name} ${fx.leagueName} ${getLeagueDisplayName(leagueObj)}`.toLowerCase();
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
    grid.innerHTML = `<div class="empty-hint">${escapeHtml(
      loading ? t('topPicksEvaluating') : t('topPicksEmpty'),
    )}</div>`;
    return;
  }

  grid.innerHTML = top
    .map(({ fx, best }) => {
      const inSlip = state.slip.some(
        (s) => s.eventId === fx.eventId && s.key === best.key,
      );
      const selLabel = translateSelection(best.key, fx, best.label);
      const mktLabel = translateMarket(best.market);
      return `
        <div class="pick-card" data-open-match="${fx.eventId}" data-league="${fx.leagueId}">
          <div class="pick-card-top">
            <span>${fx.leagueFlag} ${escapeHtml(fx.leagueShort)} · ${escapeHtml(formatDateHeading(fx.kickoffTs))} ${formatKickoffTime(fx.kickoffTs)}</span>
            <span class="ev-badge ${best.evPct >= 5 ? 'strong' : ''}">+${best.evPct}% EV</span>
          </div>
          <div class="pick-match" title="${escapeHtml(fx.home.name)} vs ${escapeHtml(fx.away.name)}">
            ${escapeHtml(fx.home.name)} vs ${escapeHtml(fx.away.name)}
          </div>
          <div class="pick-market-row">
            <div>
              <div class="pick-selection">${escapeHtml(selLabel)}</div>
              <div class="text-dim" style="font-size:11px;">${escapeHtml(mktLabel)} · ${escapeHtml(best.bestBookmaker)}</div>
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
            <span>${escapeHtml(t('modelVsImp', { model: best.modelProb, imp: best.impliedProb }))}</span>
            <span>${escapeHtml(t('kellyPctLabel', { pct: best.kellyPct }))}</span>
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
    return `<div class="odds-unavailable">${escapeHtml(t('loadingOdds'))}</div>`;
  }
  if (!oddsInfo.available) {
    return `<div class="odds-unavailable">${escapeHtml(t('oddsUnavailable'))}</div>`;
  }

  const m = oddsInfo.markets;
  let specs = [];
  if (state.marketView === '1x2') {
    specs = [
      { key: '1x2:1', label: '1', market: '1X2', pickLabel: translateSelection('1x2:1', fx), quote: m['1x2']?.['1'], prob: p['1'] },
      { key: '1x2:X', label: 'X', market: '1X2', pickLabel: translateSelection('1x2:X', fx), quote: m['1x2']?.X, prob: p.X },
      { key: '1x2:2', label: '2', market: '1X2', pickLabel: translateSelection('1x2:2', fx), quote: m['1x2']?.['2'], prob: p['2'] },
    ];
  } else if (state.marketView === 'ou25') {
    specs = [
      { key: 'ou:over25', label: t('btnOver25'), market: 'Over/Under', pickLabel: translateSelection('ou:over25', fx), quote: m.overUnder?.['2.5']?.over, prob: p.over25 },
      { key: 'ou:under25', label: t('btnUnder25'), market: 'Over/Under', pickLabel: translateSelection('ou:under25', fx), quote: m.overUnder?.['2.5']?.under, prob: p.under25 },
    ];
  } else if (state.marketView === 'btts') {
    specs = [
      { key: 'btts:yes', label: t('btnBttsYes'), market: 'BTTS', pickLabel: translateSelection('btts:yes', fx), quote: m.btts?.yes, prob: p.bttsYes },
      { key: 'btts:no', label: t('btnBttsNo'), market: 'BTTS', pickLabel: translateSelection('btts:no', fx), quote: m.btts?.no, prob: p.bttsNo },
    ];
  } else if (state.marketView === 'dc') {
    specs = [
      { key: 'dc:1X', label: '1X', market: 'Double Chance', pickLabel: translateSelection('dc:1X', fx), quote: m.doubleChance?.['1X'], prob: p['1X'] },
      { key: 'dc:12', label: '12', market: 'Double Chance', pickLabel: translateSelection('dc:12', fx), quote: m.doubleChance?.['12'], prob: p['12'] },
      { key: 'dc:X2', label: 'X2', market: 'Double Chance', pickLabel: translateSelection('dc:X2', fx), quote: m.doubleChance?.X2, prob: p.X2 },
    ];
  } else if (state.marketView === 'dnb') {
    specs = [
      { key: 'dnb:1', label: `${fx.home.shortName} ${t('btnDnbSuffix')}`, market: 'Draw No Bet', pickLabel: translateSelection('dnb:1', fx), quote: m.dnb?.['1'], prob: p.dnb1 },
      { key: 'dnb:2', label: `${fx.away.shortName} ${t('btnDnbSuffix')}`, market: 'Draw No Bet', pickLabel: translateSelection('dnb:2', fx), quote: m.dnb?.['2'], prob: p.dnb2 },
    ];
  }

  const valid = specs.filter((s) => s.quote && s.quote.bestOdds);
  if (valid.length === 0) {
    return `<div class="odds-unavailable">${escapeHtml(t('marketUnavailable'))}</div>`;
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

      const tooltip = t('calibratedTooltip', {
        bm: s.quote.bestBookmaker,
        prob: (effectiveProb * 100).toFixed(1),
        move: `${move > 0 ? '+' : ''}${move.toFixed(1)}`,
      });

      return `
        <button
          class="odds-btn ${isValue ? 'value-hit' : ''} ${inSlip ? 'in-slip' : ''}"
          title="${escapeHtml(tooltip)}"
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
  const letters = I18N[state.lang].formLetters;
  return `<div class="form-dots">${form
    .slice(0, 5)
    .map(
      (f) =>
        `<span class="form-dot ${f.result}" title="${f.isHome ? 'vs' : '@'} ${escapeHtml(f.opponent)} (${f.score})">${letters[f.result] || f.result}</span>`,
    )
    .join('')}</div>`;
}

function renderFixtures() {
  const container = document.getElementById('fixtures-container');
  const list = getFilteredFixtures();

  if (state.loadingFixtures) {
    container.innerHTML = `<div class="loading-box">${escapeHtml(t('loadingFixturesLive'))}</div>`;
    return;
  }

  if (list.length === 0) {
    container.innerHTML = `<div class="empty-hint">${escapeHtml(t('noFixturesMatch'))}</div>`;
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
      state.sortBy === 'ev' ? t('sortedByEv') : t('sortedByXg'),
      list,
    );
  }

  const html = [];
  for (const [dateLabel, items] of groups.entries()) {
    const countLabel =
      items.length === 1
        ? t('matchSingular')
        : t('matchesCount', { count: items.length });
    html.push(`<div class="date-group">`);
    html.push(`<div class="date-header"><span>${escapeHtml(dateLabel)}</span><span>${escapeHtml(countLabel)}</span></div>`);
    html.push(`<div class="fixture-list">`);

    for (const fx of items) {
      const oddsInfo = state.oddsMap.get(fx.eventId);
      const p = fx.prediction.probs;
      const signals = oddsInfo?.value?.signals || [];
      const leagueObj = state.leagues.find((l) => l.id === fx.leagueId);
      const displayLeague = leagueObj ? getLeagueDisplayName(leagueObj) : fx.leagueName;

      html.push(`
        <article class="fixture-card" data-open-match="${fx.eventId}" data-league="${fx.leagueId}" data-event-id="${fx.eventId}">
          <div class="fx-meta">
            <div class="fx-time">${formatKickoffTime(fx.kickoffTs)}</div>
            <div class="fx-league">${fx.leagueFlag} ${escapeHtml(displayLeague)}</div>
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
                    .map((s) => `<span class="sig-tag ${s.type}">${escapeHtml(translateSignal(s, fx))}</span>`)
                    .join('')}</div>`
                : ''
            }
          </div>

          <div class="fx-model">
            <div class="xg-pill">
              <span>${escapeHtml(t('modelXg'))}</span>
              <span class="xg-val">${fx.prediction.xgHome} – ${fx.prediction.xgAway}</span>
            </div>
            <div class="prob-bar" title="1X2: ${Math.round(p['1']*100)}% / ${Math.round(p.X*100)}% / ${Math.round(p['2']*100)}%">
              <div class="prob-seg-1" style="width:${(p['1'] * 100).toFixed(1)}%"></div>
              <div class="prob-seg-x" style="width:${(p.X * 100).toFixed(1)}%"></div>
              <div class="prob-seg-2" style="width:${(p['2'] * 100).toFixed(1)}%"></div>
            </div>
            <div class="prob-labels">
              <span>${Math.round(p['1'] * 100)}%</span>
              <span>${escapeHtml(t('over25Short'))} ${Math.round(p.over25 * 100)}%</span>
              <span>${Math.round(p['2'] * 100)}%</span>
            </div>
          </div>

          <div class="fx-odds">
            ${getMarketButtonsForFixture(fx, oddsInfo)}
          </div>

          <div class="fx-actions">
            <button class="btn btn-analyze" data-open-modal="${fx.eventId}" data-league="${fx.leagueId}">
              ${escapeHtml(t('analyzeBtn'))}
            </button>
            <a class="fs-ext-link" href="${fx.flashscoreOddsUrl}" target="_blank" rel="noopener noreferrer">
              ${escapeHtml(t('flashscoreLink'))}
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
    container.innerHTML = `<div class="empty-hint">${escapeHtml(t('standingsSelectLeague'))}</div>`;
    return;
  }

  const leagueName = state.leagueMeta ? getLeagueDisplayName(state.leagueMeta) : '';
  const avgGoals = (
    (state.leagueMeta?.leagueAvgHomeGoals || 0) +
    (state.leagueMeta?.leagueAvgAwayGoals || 0)
  ).toFixed(2);

  container.innerHTML = `
    <div class="standings-card">
      <div class="section-header">
        <div>
          <h2>${escapeHtml(t('standingsTitle', { name: leagueName }))}</h2>
          <p class="section-sub">
            ${escapeHtml(t('standingsSub', { count: state.leagueMeta?.matchCount || 0, avg: avgGoals }))}
          </p>
        </div>
      </div>
      <table class="data-table">
        <thead>
          <tr>
            <th>#</th>
            <th>${escapeHtml(t('thTeam'))}</th>
            <th class="num">${escapeHtml(t('thMp'))}</th>
            <th class="num">${escapeHtml(t('thW'))}</th>
            <th class="num">${escapeHtml(t('thD'))}</th>
            <th class="num">${escapeHtml(t('thL'))}</th>
            <th class="num">${escapeHtml(t('thGfGa'))}</th>
            <th class="num">${escapeHtml(t('thGd'))}</th>
            <th class="num">${escapeHtml(t('thPts'))}</th>
            <th class="num">${escapeHtml(t('thPpg'))}</th>
            <th class="num">${escapeHtml(t('thO25'))}</th>
            <th class="num">${escapeHtml(t('thBtts'))}</th>
            <th class="num">${escapeHtml(t('thCs'))}</th>
            <th>${escapeHtml(t('thLast5'))}</th>
          </tr>
        </thead>
        <tbody>
          ${state.standings
            .map(
              (tRow) => `
            <tr>
              <td class="mono">${tRow.rank}</td>
              <td>
                <div class="team-left">
                  ${tRow.logo ? `<img class="team-logo" src="${tRow.logo}" alt="" />` : ''}
                  <strong>${escapeHtml(tRow.name)}</strong>
                </div>
              </td>
              <td class="num">${tRow.overall.played}</td>
              <td class="num">${tRow.overall.wins}</td>
              <td class="num">${tRow.overall.draws}</td>
              <td class="num">${tRow.overall.losses}</td>
              <td class="num">${tRow.overall.gf}:${tRow.overall.ga}</td>
              <td class="num">${tRow.overall.gd > 0 ? '+' : ''}${tRow.overall.gd}</td>
              <td class="num"><strong>${tRow.overall.points}</strong></td>
              <td class="num">${tRow.overall.ppg.toFixed(2)}</td>
              <td class="num ${tRow.overall.over25Pct >= 60 ? 'text-sky' : ''}">${tRow.overall.over25Pct}%</td>
              <td class="num ${tRow.overall.bttsPct >= 60 ? 'text-emerald' : ''}">${tRow.overall.bttsPct}%</td>
              <td class="num">${tRow.overall.cleanSheetPct}%</td>
              <td>${renderFormDots(tRow.form)}</td>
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

  countEl.textContent =
    state.slip.length === 1
      ? t('selectionsSingular')
      : t('selectionsPlural', { count: state.slip.length });
  mobileCountEl.textContent = String(state.slip.length);

  if (state.slip.length === 0) {
    itemsEl.innerHTML = `<div class="slip-empty">${escapeHtml(t('slipEmpty'))}</div>`;
    document.getElementById('slip-total-odds').textContent = '—';
    document.getElementById('slip-model-prob').textContent = '—';
    document.getElementById('slip-ev').textContent = '—';
    document.getElementById('slip-kelly').textContent = '—';
    document.getElementById('slip-payout').textContent = '€0.00';
    return;
  }

  itemsEl.innerHTML = state.slip
    .map((item, idx) => {
      const fx = state.fixtures.find((f) => f.eventId === item.eventId);
      const displayLabel = translateSelection(item.key, fx || item.fxMeta, item.label);
      const displayMarket = translateMarket(item.market);
      return `
      <div class="slip-item">
        <div class="slip-item-top">
          <div class="slip-item-match">${escapeHtml(item.matchName)}</div>
          <button class="slip-remove" data-remove-slip="${idx}" title="${escapeHtml(t('removeTitle'))}">✕</button>
        </div>
        <div class="slip-item-pick">${escapeHtml(displayLabel)}</div>
        <div class="slip-item-bottom">
          <span>${escapeHtml(displayMarket)} · ${escapeHtml(item.bookmaker)}</span>
          <strong class="mono text-emerald">${formatOdds(item.odds)}</strong>
        </div>
      </div>
    `;
    })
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
    kellyEuro > 0 ? `€${kellyEuro.toFixed(2)} (${(kellyFrac * 100).toFixed(1)}%)` : t('noPlusEv');
  document.getElementById('slip-payout').textContent = `€${(stake * totalOdds).toFixed(2)}`;
}

async function loadOddsForFixtures(fixtures) {
  const candidates = fixtures.filter((fx) => !state.oddsMap.has(fx.eventId));
  if (candidates.length === 0) return;

  const CHUNK_SIZE = 16;
  const target = candidates.slice(0, 64); // Load up to 64 upcoming matches immediately
  state.loadingOddsProgress = { done: 0, total: target.length };
  renderOddsProgressText();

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
    renderOddsProgressText();

    renderTopValuePicks();
    renderFixtures();
  }
}

async function loadFixtures(forceRefresh = false) {
  state.loadingFixtures = true;
  if (forceRefresh) state.oddsMap.clear();
  setStatus('statusFetching', true);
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

    setStatus('statusLive', false, { count: state.fixtures.length });
    renderLeagueBar();
    renderFixtures();
    renderStandings();
    renderTopValuePicks();

    // Stream Betano & Betclic odds for visible fixtures
    loadOddsForFixtures(state.fixtures);
  } catch (err) {
    state.loadingFixtures = false;
    setStatus('statusError', false, { msg: err.message });
    document.getElementById('fixtures-container').innerHTML =
      `<div class="empty-hint text-rose">${escapeHtml(t('failedLoadFixtures', { msg: err.message }))}</div>`;
  }
}

function syncViewTabs() {
  const inMatchPage = Boolean(state.matchPage);
  const showStandings =
    !inMatchPage &&
    state.selectedLeague !== 'all' &&
    state.leagueViewTab === 'standings';

  document
    .querySelector('.filter-bar')
    ?.classList.toggle('hidden', inMatchPage);
  document
    .getElementById('fixtures-view')
    .classList.toggle('hidden', inMatchPage || showStandings);
  document
    .getElementById('standings-view')
    .classList.toggle('hidden', inMatchPage || !showStandings);
  document
    .getElementById('top-picks-section')
    .classList.toggle('hidden', inMatchPage || showStandings);
  document
    .getElementById('match-page-view')
    .classList.toggle('hidden', !inMatchPage);

  document
    .querySelectorAll('#league-view-tabs button')
    .forEach((b) =>
      b.classList.toggle('active', b.dataset.view === state.leagueViewTab),
    );
}

function getBookieBadgeClass(name = '') {
  const lower = name.toLowerCase();
  if (lower.includes('betano')) return 'betano';
  if (lower.includes('betclic')) return 'betclic';
  return 'other';
}

function getBookieDisplayName(name = '') {
  if (/betano/i.test(name)) return 'Betano';
  if (/betclic/i.test(name)) return 'Betclic';
  return name;
}

function formatFullDateTime(ts) {
  const d = new Date(ts);
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function formatShortMatchDate(ts) {
  const d = new Date(ts);
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${String(d.getFullYear()).slice(-2)}`;
}

function renderBookmakerOddCell(quote, { eventId, key, market, pickLabel, prob, isBest }) {
  if (!quote) {
    return '<span class="text-dim">—</span>';
  }
  const inSlip = state.slip.some(
    (s) => s.eventId === eventId && s.key === key && s.bookmaker === quote.bookmakerName,
  );
  let arrowHtml = '';
  if (quote.opening && quote.opening > 1.0) {
    if (quote.odds > quote.opening) {
      arrowHtml = '<span class="odd-arrow up">↑</span>';
    } else if (quote.odds < quote.opening) {
      arrowHtml = '<span class="odd-arrow down">↓</span>';
    }
  }
  const tooltip = quote.opening
    ? t('mpOpeningTooltip', { val: formatOdds(quote.opening) })
    : quote.bookmakerName;

  return `
    <button
      class="mp-odd-btn ${isBest ? 'best-odd' : ''} ${inSlip ? 'in-slip' : ''}"
      title="${escapeHtml(tooltip)}"
      data-add-slip="1"
      data-event-id="${eventId}"
      data-key="${escapeHtml(key)}"
      data-market="${escapeHtml(market)}"
      data-label="${escapeHtml(pickLabel)}"
      data-odds="${quote.odds}"
      data-bookmaker="${escapeHtml(quote.bookmakerName)}"
      data-prob="${Number(prob || 0.5).toFixed(4)}"
    >
      ${arrowHtml}
      <span>${formatOdds(quote.odds)}</span>
    </button>
  `;
}

function collectBookmakersForCols(cols) {
  const map = new Map();
  for (const col of cols) {
    for (const q of col.summary?.quotes || []) {
      if (!map.has(q.bookmakerId)) {
        map.set(q.bookmakerId, {
          bookmakerId: q.bookmakerId,
          bookmakerName: q.bookmakerName,
          quotes: {},
        });
      }
      map.get(q.bookmakerId).quotes[col.id] = q;
    }
  }
  // Order Betano first, then Betclic
  return [...map.values()].sort((a, b) => {
    const rank = (n) => (/betano/i.test(n) ? 0 : /betclic/i.test(n) ? 1 : 2);
    return rank(a.bookmakerName) - rank(b.bookmakerName);
  });
}

function renderMatrixRows(fx, cols) {
  const rows = collectBookmakersForCols(cols);
  if (rows.length === 0) {
    return `<div class="empty-hint">${escapeHtml(t('mpNoOddsForSelection'))}</div>`;
  }
  return `
    <div style="overflow-x:auto;">
      <table class="mp-odds-table">
        <thead>
          <tr>
            <th>${escapeHtml(t('mpBookmakerCol'))}</th>
            ${cols.map((c) => `<th>${escapeHtml(c.label)}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (bm) => `
            <tr>
              <td>
                <span class="bookie-badge ${getBookieBadgeClass(bm.bookmakerName)}">
                  ${escapeHtml(getBookieDisplayName(bm.bookmakerName))}
                </span>
              </td>
              ${cols
                .map((c) => {
                  const q = bm.quotes[c.id];
                  const isBest = q && c.summary?.bestOdds && q.odds >= c.summary.bestOdds;
                  return `<td>${renderBookmakerOddCell(q, {
                    eventId: fx.eventId,
                    key: c.key,
                    market: c.market,
                    pickLabel: c.pickLabel,
                    prob: c.prob,
                    isBest,
                  })}</td>`;
                })
                .join('')}
            </tr>
          `,
            )
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderMultiLineMatrix(fx, lineEntries, marketName) {
  if (lineEntries.length === 0) {
    return `<div class="empty-hint">${escapeHtml(t('mpNoOddsForSelection'))}</div>`;
  }
  return `
    <div style="display:flex;flex-direction:column;gap:14px;">
      ${lineEntries
        .map(
          ({ lineLabel, cols }) => `
        <div>
          <div style="margin-bottom:6px;">
            <span class="mp-ou-line-label">${escapeHtml(lineLabel)}</span>
          </div>
          ${renderMatrixRows(fx, cols)}
        </div>
      `,
        )
        .join('')}
    </div>
  `;
}

function renderGridOdds(fx, entries, marketName) {
  if (entries.length === 0) {
    return `<div class="empty-hint">${escapeHtml(t('mpNoOddsForSelection'))}</div>`;
  }
  return `
    <div class="mp-grid-odds">
      ${entries
        .map(({ title, key, pickLabel, summary, prob }) => {
          const quotes = (summary?.quotes || []).slice().sort((a, b) => {
            const rank = (n) => (/betano/i.test(n) ? 0 : /betclic/i.test(n) ? 1 : 2);
            return rank(a.bookmakerName) - rank(b.bookmakerName);
          });
          return `
            <div class="mp-grid-odd-card">
              <div class="mp-grid-odd-title">${escapeHtml(title)}</div>
              <div class="mp-grid-odd-quotes">
                ${quotes
                  .map((q) => {
                    const isBest = summary?.bestOdds && q.odds >= summary.bestOdds;
                    return `
                      <div class="mp-grid-quote-row">
                        <span class="text-dim">${escapeHtml(getBookieDisplayName(q.bookmakerName))}</span>
                        ${renderBookmakerOddCell(q, {
                          eventId: fx.eventId,
                          key,
                          market: marketName,
                          pickLabel,
                          prob,
                          isBest,
                        })}
                      </div>
                    `;
                  })
                  .join('')}
              </div>
            </div>
          `;
        })
        .join('')}
    </div>
  `;
}

function getAvailableMarketsForPeriod(scopeObj) {
  if (!scopeObj) return [];
  const list = [];
  if (scopeObj['1x2']?.['1'] || scopeObj['1x2']?.X || scopeObj['1x2']?.['2']) list.push('1x2');
  if (Object.keys(scopeObj.overUnder || {}).length > 0) list.push('overUnder');
  if (scopeObj.btts?.yes || scopeObj.btts?.no) list.push('btts');
  if (scopeObj.doubleChance?.['1X'] || scopeObj.doubleChance?.['12'] || scopeObj.doubleChance?.X2) list.push('doubleChance');
  if (scopeObj.dnb?.['1'] || scopeObj.dnb?.['2']) list.push('dnb');
  if (Object.keys(scopeObj.asianHandicap || {}).length > 0) list.push('asianHandicap');
  if (Object.keys(scopeObj.europeanHandicap || {}).length > 0) list.push('europeanHandicap');
  if (Object.keys(scopeObj.halfFullTime || {}).length > 0) list.push('halfFullTime');
  if (Object.keys(scopeObj.correctScore || {}).length > 0) list.push('correctScore');
  if (scopeObj.oddEven?.odd || scopeObj.oddEven?.even) list.push('oddEven');
  return list;
}

function renderMatchOddsSection(fx, odds) {
  const scopes = odds?.scopes || {};
  const availablePeriods = ['FULL_TIME', 'FIRST_HALF', 'SECOND_HALF'].filter(
    (p) => getAvailableMarketsForPeriod(scopes[p]).length > 0,
  );
  if (availablePeriods.length === 0) {
    return `
      <div class="mp-card">
        <div class="mp-card-header"><h3>${escapeHtml(t('mpOddsTitle'))}</h3></div>
        <div class="empty-hint">${escapeHtml(t('noMatchOddsYet'))}</div>
      </div>
    `;
  }

  let period = state.matchPage.oddsPeriod;
  if (!availablePeriods.includes(period)) {
    period = availablePeriods[0];
    state.matchPage.oddsPeriod = period;
  }

  const scopeObj = scopes[period];
  const availableMarkets = getAvailableMarketsForPeriod(scopeObj);
  let market = state.matchPage.oddsMarket;
  if (!availableMarkets.includes(market)) {
    market = availableMarkets[0];
    state.matchPage.oddsMarket = market;
  }

  const marketLabels = {
    '1x2': t('mpMkt1x2'),
    overUnder: t('mpMktOu'),
    btts: t('mpMktBtts'),
    doubleChance: t('mpMktDc'),
    dnb: t('mpMktDnb'),
    asianHandicap: t('mpMktAh'),
    europeanHandicap: t('mpMktEh'),
    halfFullTime: t('mpMktHft'),
    correctScore: t('mpMktCs'),
    oddEven: t('mpMktOe'),
  };

  const periodLabels = {
    FULL_TIME: t('mpPeriodFT'),
    FIRST_HALF: t('mpPeriod1H'),
    SECOND_HALF: t('mpPeriod2H'),
  };

  const p = fx.prediction?.probs || {};
  const isFT = period === 'FULL_TIME';
  const scopePrefix = isFT ? '' : `${period}:`;

  let bodyHtml = '';
  if (market === '1x2') {
    bodyHtml = renderMatrixRows(fx, [
      { id: '1', label: '1', key: `${scopePrefix}1x2:1`, market: '1X2', pickLabel: translateSelection('1x2:1', fx), summary: scopeObj['1x2']['1'], prob: isFT ? p['1'] : 0.35 },
      { id: 'X', label: 'X', key: `${scopePrefix}1x2:X`, market: '1X2', pickLabel: translateSelection('1x2:X', fx), summary: scopeObj['1x2'].X, prob: isFT ? p.X : 0.3 },
      { id: '2', label: '2', key: `${scopePrefix}1x2:2`, market: '1X2', pickLabel: translateSelection('1x2:2', fx), summary: scopeObj['1x2']['2'], prob: isFT ? p['2'] : 0.35 },
    ]);
  } else if (market === 'overUnder') {
    const entries = Object.entries(scopeObj.overUnder || {}).map(([line, obj]) => {
      const probOver = isFT && line === '2.5' ? p.over25 : isFT && line === '1.5' ? p.over15 : isFT && line === '3.5' ? p.over35 : (obj.over?.marketFairProb || 0.5);
      const probUnder = isFT && line === '2.5' ? p.under25 : isFT && line === '1.5' ? p.under15 : isFT && line === '3.5' ? p.under35 : (obj.under?.marketFairProb || 0.5);
      return {
        lineLabel: `${t('mpGoalLine')} ${line}`,
        cols: [
          { id: 'over', label: `${t('mpOverLabel')} ${line}`, key: `${scopePrefix}ou:over${line.replace('.', '')}`, market: 'Over/Under', pickLabel: `${t('mpOverLabel')} ${line}`, summary: obj.over, prob: probOver },
          { id: 'under', label: `${t('mpUnderLabel')} ${line}`, key: `${scopePrefix}ou:under${line.replace('.', '')}`, market: 'Over/Under', pickLabel: `${t('mpUnderLabel')} ${line}`, summary: obj.under, prob: probUnder },
        ],
      };
    });
    bodyHtml = renderMultiLineMatrix(fx, entries, 'Over/Under');
  } else if (market === 'btts') {
    bodyHtml = renderMatrixRows(fx, [
      { id: 'yes', label: t('btnBttsYes'), key: `${scopePrefix}btts:yes`, market: 'BTTS', pickLabel: translateSelection('btts:yes', fx), summary: scopeObj.btts.yes, prob: isFT ? p.bttsYes : 0.3 },
      { id: 'no', label: t('btnBttsNo'), key: `${scopePrefix}btts:no`, market: 'BTTS', pickLabel: translateSelection('btts:no', fx), summary: scopeObj.btts.no, prob: isFT ? p.bttsNo : 0.7 },
    ]);
  } else if (market === 'doubleChance') {
    bodyHtml = renderMatrixRows(fx, [
      { id: '1X', label: '1X', key: `${scopePrefix}dc:1X`, market: 'Double Chance', pickLabel: translateSelection('dc:1X', fx), summary: scopeObj.doubleChance['1X'], prob: isFT ? p['1X'] : 0.65 },
      { id: '12', label: '12', key: `${scopePrefix}dc:12`, market: 'Double Chance', pickLabel: translateSelection('dc:12', fx), summary: scopeObj.doubleChance['12'], prob: isFT ? p['12'] : 0.65 },
      { id: 'X2', label: 'X2', key: `${scopePrefix}dc:X2`, market: 'Double Chance', pickLabel: translateSelection('dc:X2', fx), summary: scopeObj.doubleChance.X2, prob: isFT ? p.X2 : 0.65 },
    ]);
  } else if (market === 'dnb') {
    bodyHtml = renderMatrixRows(fx, [
      { id: '1', label: `${fx.home.shortName} (1)`, key: `${scopePrefix}dnb:1`, market: 'Draw No Bet', pickLabel: translateSelection('dnb:1', fx), summary: scopeObj.dnb['1'], prob: isFT ? p.dnb1 : 0.5 },
      { id: '2', label: `${fx.away.shortName} (2)`, key: `${scopePrefix}dnb:2`, market: 'Draw No Bet', pickLabel: translateSelection('dnb:2', fx), summary: scopeObj.dnb['2'], prob: isFT ? p.dnb2 : 0.5 },
    ]);
  } else if (market === 'asianHandicap') {
    const entries = Object.entries(scopeObj.asianHandicap || {}).map(([line, obj]) => {
      const oppLine = line === '0' ? '0' : line.startsWith('+') ? `-${line.slice(1)}` : `+${line.slice(1)}`;
      return {
        lineLabel: `AH ${fx.home.shortName} (${line})`,
        cols: [
          { id: 'home', label: `${fx.home.shortName} (${line})`, key: `${scopePrefix}ah:${line}:1`, market: 'Asian Handicap', pickLabel: `${fx.home.name} (${line})`, summary: obj.home, prob: obj.home?.impliedBestProb || 0.5 },
          { id: 'away', label: `${fx.away.shortName} (${oppLine})`, key: `${scopePrefix}ah:${line}:2`, market: 'Asian Handicap', pickLabel: `${fx.away.name} (${oppLine})`, summary: obj.away, prob: obj.away?.impliedBestProb || 0.5 },
        ],
      };
    });
    bodyHtml = renderMultiLineMatrix(fx, entries, 'Asian Handicap');
  } else if (market === 'europeanHandicap') {
    const entries = Object.entries(scopeObj.europeanHandicap || {}).map(([line, obj]) => {
      const oppLine = line.startsWith('+') ? `-${line.slice(1)}` : `+${line.slice(1)}`;
      return {
        lineLabel: `EH ${fx.home.shortName} (${line})`,
        cols: [
          { id: '1', label: `1 (${line})`, key: `${scopePrefix}eh:${line}:1`, market: 'European Handicap', pickLabel: `${fx.home.name} (${line})`, summary: obj['1'], prob: obj['1']?.impliedBestProb || 0.33 },
          { id: 'X', label: `X (${line})`, key: `${scopePrefix}eh:${line}:X`, market: 'European Handicap', pickLabel: `X (${line})`, summary: obj.X, prob: obj.X?.impliedBestProb || 0.25 },
          { id: '2', label: `2 (${oppLine})`, key: `${scopePrefix}eh:${line}:2`, market: 'European Handicap', pickLabel: `${fx.away.name} (${oppLine})`, summary: obj['2'], prob: obj['2']?.impliedBestProb || 0.33 },
        ],
      };
    });
    bodyHtml = renderMultiLineMatrix(fx, entries, 'European Handicap');
  } else if (market === 'halfFullTime') {
    const entries = Object.entries(scopeObj.halfFullTime || {}).map(([code, summary]) => ({
      title: code,
      key: `hft:${code}`,
      pickLabel: `${t('mpMktHft')}: ${code}`,
      summary,
      prob: summary?.impliedBestProb || 0.1,
    }));
    bodyHtml = renderGridOdds(fx, entries, 'HT / FT');
  } else if (market === 'correctScore') {
    const entries = Object.entries(scopeObj.correctScore || {}).map(([score, summary]) => ({
      title: score,
      key: `${scopePrefix}cs:${score}`,
      pickLabel: `${t('mpMktCs')}: ${score}`,
      summary,
      prob: summary?.impliedBestProb || 0.08,
    }));
    bodyHtml = renderGridOdds(fx, entries, 'Correct Score');
  } else if (market === 'oddEven') {
    bodyHtml = renderMatrixRows(fx, [
      { id: 'odd', label: t('mpOddLabel'), key: `${scopePrefix}oe:odd`, market: 'Odd / Even', pickLabel: t('mpOddLabel'), summary: scopeObj.oddEven.odd, prob: 0.5 },
      { id: 'even', label: t('mpEvenLabel'), key: `${scopePrefix}oe:even`, market: 'Odd / Even', pickLabel: t('mpEvenLabel'), summary: scopeObj.oddEven.even, prob: 0.5 },
    ]);
  }

  return `
    <div class="mp-card">
      <div class="mp-card-header">
        <h3>${escapeHtml(t('mpOddsTitle'))}</h3>
        <span class="text-dim" style="font-size:12px;">${odds.bookmakerCount} ${escapeHtml(t('thBookmaker'))}</span>
      </div>

      <div class="mp-market-pills">
        ${availableMarkets
          .map(
            (mKey) => `
          <button type="button" class="mp-pill-btn ${mKey === market ? 'active' : ''}" data-mp-market="${mKey}">
            ${escapeHtml(marketLabels[mKey] || mKey)}
          </button>
        `,
          )
          .join('')}
      </div>

      <div class="mp-period-pills">
        ${availablePeriods
          .map(
            (pKey) => `
          <button type="button" class="mp-period-btn ${pKey === period ? 'active' : ''}" data-mp-period="${pKey}">
            ${escapeHtml(periodLabels[pKey] || pKey)}
          </button>
        `,
          )
          .join('')}
      </div>

      ${bodyHtml}
    </div>
  `;
}

function renderRecentMatchesBlock(title, matches, focusTeamName) {
  const letters = I18N[state.lang].formLetters;
  if (!matches || matches.length === 0) {
    return `
      <div class="mp-card">
        <div class="mp-card-header"><h3>${escapeHtml(title)}</h3></div>
        <div class="empty-hint">${escapeHtml(t('mpNoRecentMatches'))}</div>
      </div>
    `;
  }

  return `
    <div class="mp-card">
      <div class="mp-card-header"><h3>${escapeHtml(title)}</h3></div>
      <div class="mp-recent-list">
        ${matches
          .slice(0, 8)
          .map((m) => {
            const isHomeFocus = m.focusSide === 'home' || m.homeName === focusTeamName;
            const isAwayFocus = m.focusSide === 'away' || m.awayName === focusTeamName;
            const resLetter = m.result ? letters[m.result] || m.result : '';
            return `
              <div class="mp-recent-row">
                <span class="mp-recent-date">${formatShortMatchDate(m.kickoffTs)}</span>
                <span class="mp-recent-comp" title="${escapeHtml(m.competition)}">${escapeHtml(m.leagueShort || m.competition)}</span>
                <div class="mp-recent-teams">
                  <div class="mp-recent-team ${isHomeFocus ? 'is-focus' : ''}">
                    ${m.homeLogo ? `<img src="${m.homeLogo}" alt="" loading="lazy" />` : ''}
                    <span>${escapeHtml(m.homeName)}</span>
                  </div>
                  <div class="mp-recent-team ${isAwayFocus ? 'is-focus' : ''}">
                    ${m.awayLogo ? `<img src="${m.awayLogo}" alt="" loading="lazy" />` : ''}
                    <span>${escapeHtml(m.awayName)}</span>
                  </div>
                </div>
                <div class="mp-recent-score">
                  <div>${m.homeGoals}</div>
                  <div>${m.awayGoals}</div>
                </div>
                ${m.result ? `<span class="form-dot ${m.result}">${resLetter}</span>` : '<span></span>'}
              </div>
            `;
          })
          .join('')}
      </div>
    </div>
  `;
}

function renderMatchH2HSection(fx, h2h) {
  const mode = state.matchPage.h2hMode || 'overall';
  const bucket = mode === 'venue' ? h2h?.venue : h2h?.overall;
  const h2hList = (bucket?.h2h?.length ? bucket.h2h : h2h?.overall?.h2h) || [];

  return `
    <div style="display:flex;flex-direction:column;gap:14px;">
      <div class="mp-card" style="padding:12px 16px;">
        <div class="mp-card-header" style="margin-bottom:0;">
          <h3>${escapeHtml(t('mpRecentTitle'))}</h3>
          <div class="segmented">
            <button type="button" class="${mode === 'overall' ? 'active' : ''}" data-mp-h2h-mode="overall">${escapeHtml(t('mpRecentOverall'))}</button>
            <button type="button" class="${mode === 'venue' ? 'active' : ''}" data-mp-h2h-mode="venue">${escapeHtml(t('mpRecentVenue'))}</button>
          </div>
        </div>
      </div>

      <div class="mp-h2h-grid">
        ${renderRecentMatchesBlock(t('mpLastMatchesTeam', { team: fx.home.name }), bucket?.homeLast, fx.home.name)}
        ${renderRecentMatchesBlock(t('mpLastMatchesTeam', { team: fx.away.name }), bucket?.awayLast, fx.away.name)}
      </div>

      <div class="mp-card">
        <div class="mp-card-header">
          <h3>${escapeHtml(t('mpH2hTitle', { home: fx.home.name, away: fx.away.name }))}</h3>
        </div>
        ${
          h2hList.length > 0
            ? `
          <div class="mp-recent-list">
            ${h2hList
              .slice(0, 8)
              .map(
                (m) => `
              <div class="mp-recent-row h2h-row">
                <span class="mp-recent-date">${formatShortMatchDate(m.kickoffTs)}</span>
                <span class="mp-recent-comp" title="${escapeHtml(m.competition)}">${escapeHtml(m.competition || m.leagueShort)}</span>
                <div class="mp-recent-teams">
                  <div class="mp-recent-team ${m.homeName === fx.home.name ? 'is-focus' : ''}">
                    ${m.homeLogo ? `<img src="${m.homeLogo}" alt="" loading="lazy" />` : ''}
                    <span>${escapeHtml(m.homeName)}</span>
                  </div>
                  <div class="mp-recent-team ${m.awayName === fx.away.name ? 'is-focus' : ''}">
                    ${m.awayLogo ? `<img src="${m.awayLogo}" alt="" loading="lazy" />` : ''}
                    <span>${escapeHtml(m.awayName)}</span>
                  </div>
                </div>
                <div class="mp-recent-score">
                  <div>${m.homeGoals}</div>
                  <div>${m.awayGoals}</div>
                </div>
              </div>
            `,
              )
              .join('')}
          </div>
        `
            : `<div class="empty-hint">${escapeHtml(t('mpNoH2hMatches'))}</div>`
        }
      </div>
    </div>
  `;
}

function renderSingleStandingsTable({ title, leagueMeta, standings, fx }) {
  if (!standings || standings.length === 0) return '';
  const avgGoals = (
    (leagueMeta?.leagueAvgHomeGoals || 0) +
    (leagueMeta?.leagueAvgAwayGoals || 0)
  ).toFixed(2);

  return `
    <div class="standings-card">
      <div class="section-header">
        <div>
          <h2>${escapeHtml(title)}</h2>
          <p class="section-sub">
            ${escapeHtml(t('standingsSub', { count: leagueMeta?.matchCount || 0, avg: avgGoals }))}
          </p>
        </div>
        <div class="standings-legend">
          <span><span class="legend-dot" style="background:var(--emerald);"></span>${escapeHtml(fx.home.shortName)}</span>
          <span><span class="legend-dot" style="background:var(--sky);"></span>${escapeHtml(fx.away.shortName)}</span>
        </div>
      </div>
      <div style="overflow-x:auto;">
        <table class="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>${escapeHtml(t('thTeam'))}</th>
              <th class="num">${escapeHtml(t('thMp'))}</th>
              <th class="num">${escapeHtml(t('thW'))}</th>
              <th class="num">${escapeHtml(t('thD'))}</th>
              <th class="num">${escapeHtml(t('thL'))}</th>
              <th class="num">${escapeHtml(t('thGfGa'))}</th>
              <th class="num">${escapeHtml(t('thGd'))}</th>
              <th class="num">${escapeHtml(t('thPts'))}</th>
              <th class="num">${escapeHtml(t('thPpg'))}</th>
              <th class="num">${escapeHtml(t('thO25'))}</th>
              <th class="num">${escapeHtml(t('thBtts'))}</th>
              <th>${escapeHtml(t('thLast5'))}</th>
            </tr>
          </thead>
          <tbody>
            ${standings
              .map((row) => {
                const isHome = row.id === fx.home.id || row.name === fx.home.name;
                const isAway = row.id === fx.away.id || row.name === fx.away.name;
                const rowClass = isHome ? 'standings-row-home' : isAway ? 'standings-row-away' : '';
                return `
                  <tr class="${rowClass}">
                    <td class="mono">${row.rank}</td>
                    <td>
                      <div class="team-left">
                        ${row.logo ? `<img class="team-logo" src="${row.logo}" alt="" />` : ''}
                        <strong>${escapeHtml(row.name)}</strong>
                      </div>
                    </td>
                    <td class="num">${row.overall.played}</td>
                    <td class="num">${row.overall.wins}</td>
                    <td class="num">${row.overall.draws}</td>
                    <td class="num">${row.overall.losses}</td>
                    <td class="num">${row.overall.gf}:${row.overall.ga}</td>
                    <td class="num">${row.overall.gd > 0 ? '+' : ''}${row.overall.gd}</td>
                    <td class="num"><strong>${row.overall.points}</strong></td>
                    <td class="num">${row.overall.ppg.toFixed(2)}</td>
                    <td class="num">${row.overall.over25Pct}%</td>
                    <td class="num">${row.overall.bttsPct}%</td>
                    <td>${renderFormDots(row.form)}</td>
                  </tr>
                `;
              })
              .join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderMatchStandingsSection(fx, data) {
  const blocks = [];
  if (data.standings?.length) {
    const mainName = data.leagueMeta ? getLeagueDisplayName(data.leagueMeta) : fx.leagueName;
    blocks.push(
      renderSingleStandingsTable({
        title: t('mpStandingsTitle', { name: mainName }),
        leagueMeta: data.leagueMeta,
        standings: data.standings,
        fx,
      }),
    );
  }

  for (const dom of data.domesticStandings || []) {
    const domName = dom.leagueMeta ? getLeagueDisplayName(dom.leagueMeta) : '';
    blocks.push(
      renderSingleStandingsTable({
        title: t('mpDomesticStandingsTitle', { name: domName }),
        leagueMeta: dom.leagueMeta,
        standings: dom.standings,
        fx,
      }),
    );
  }

  if (blocks.length === 0) {
    return `<div class="mp-card"><div class="empty-hint">${escapeHtml(t('mpNoStandings'))}</div></div>`;
  }

  return `<div style="display:flex;flex-direction:column;gap:14px;">${blocks.join('')}</div>`;
}

function renderMatchModelSection(fx, value) {
  const pred = fx.prediction;
  const hSum = pred.homeSummary;
  const aSum = pred.awaySummary;

  return `
    <div style="display:flex;flex-direction:column;gap:14px;">
      <div class="modal-grid" style="margin-top:0;">
        <div class="modal-box">
          <h4>${escapeHtml(t('poissonTitle'))}</h4>
          <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
            <div>
              <div style="font-size:11px;color:var(--text-dim);">${escapeHtml(fx.home.shortName)} xG</div>
              <div class="mono text-emerald" style="font-size:20px;font-weight:800;">${pred.xgHome}</div>
            </div>
            <div style="text-align:center;">
              <div style="font-size:11px;color:var(--text-dim);">${escapeHtml(t('totalXg'))}</div>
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
          <div style="margin-top:12px;font-size:11px;color:var(--text-dim);">${escapeHtml(t('mostLikelyScores'))}</div>
          <div class="score-chips">
            ${pred.topScores.map((s) => `<span class="score-chip"><strong>${s.score}</strong> · ${s.prob}%</span>`).join('')}
          </div>
        </div>

        <div class="modal-box">
          <h4>${escapeHtml(t('venueSplitsTitle'))}</h4>
          <table class="data-table">
            <thead>
              <tr>
                <th>${escapeHtml(t('thStat'))}</th>
                <th class="num">${escapeHtml(fx.home.shortName)} (${escapeHtml(t('homeTag'))})</th>
                <th class="num">${escapeHtml(fx.away.shortName)} (${escapeHtml(t('awayTag'))})</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>${escapeHtml(t('statVenuePpg'))}</td>
                <td class="num">${hSum?.home?.ppg?.toFixed(2) ?? '—'}</td>
                <td class="num">${aSum?.away?.ppg?.toFixed(2) ?? '—'}</td>
              </tr>
              <tr>
                <td>${escapeHtml(t('statGoalsForAgst'))}</td>
                <td class="num">${hSum?.home?.avgGf ?? '—'} / ${hSum?.home?.avgGa ?? '—'}</td>
                <td class="num">${aSum?.away?.avgGf ?? '—'} / ${aSum?.away?.avgGa ?? '—'}</td>
              </tr>
              <tr>
                <td>${escapeHtml(t('statOver25All'))}</td>
                <td class="num">${hSum?.overall?.over25Pct ?? '—'}%</td>
                <td class="num">${aSum?.overall?.over25Pct ?? '—'}%</td>
              </tr>
              <tr>
                <td>${escapeHtml(t('statBttsAll'))}</td>
                <td class="num">${hSum?.overall?.bttsPct ?? '—'}%</td>
                <td class="num">${aSum?.overall?.bttsPct ?? '—'}%</td>
              </tr>
              <tr>
                <td>${escapeHtml(t('statLast5Form'))}</td>
                <td class="num">${renderFormDots(pred.homeForm)}</td>
                <td class="num">${renderFormDots(pred.awayForm)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="mp-card">
        <div class="mp-card-header"><h3>${escapeHtml(t('allMarketsTitle'))}</h3></div>
        ${
          value?.candidates?.length
            ? `
          <div style="overflow-x:auto;">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${escapeHtml(t('thMarket'))}</th>
                  <th>${escapeHtml(t('thSelection'))}</th>
                  <th class="num">${escapeHtml(t('thModelPct'))}</th>
                  <th class="num">${escapeHtml(t('thFairOdds'))}</th>
                  <th class="num">${escapeHtml(t('thBestOdds'))}</th>
                  <th>${escapeHtml(t('thBookmaker'))}</th>
                  <th class="num">${escapeHtml(t('thMove'))}</th>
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
                    <td>${escapeHtml(translateMarket(c.market))}</td>
                    <td><strong>${escapeHtml(translateSelection(c.key, fx, c.label))}</strong></td>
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
                        ${escapeHtml(t('addToSlipShort'))}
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
            : `<div class="empty-hint">${escapeHtml(t('noMatchOddsYet'))}</div>`
        }
      </div>
    </div>
  `;
}

function renderMatchPage() {
  const mp = state.matchPage;
  const container = document.getElementById('match-page-container');
  if (!mp || !container) return;

  if (!mp.data) {
    container.innerHTML = `
      <div class="mp-breadcrumb-bar">
        <div class="mp-breadcrumb-left">
          <button type="button" class="mp-back-btn" id="mp-back-btn">${escapeHtml(t('backToFixtures'))}</button>
        </div>
      </div>
      <div class="mp-card"><div class="loading-box">${escapeHtml(t('modalLoading'))}</div></div>
    `;
    return;
  }

  if (mp.error) {
    container.innerHTML = `
      <div class="mp-breadcrumb-bar">
        <div class="mp-breadcrumb-left">
          <button type="button" class="mp-back-btn" id="mp-back-btn">${escapeHtml(t('backToFixtures'))}</button>
        </div>
      </div>
      <div class="mp-card"><div class="empty-hint text-rose">${escapeHtml(t('modalLoadError', { msg: mp.error }))}</div></div>
    `;
    return;
  }

  const data = mp.data;
  const fx = data.fixture || state.fixtures.find((f) => f.eventId === mp.eventId);
  if (!fx) {
    container.innerHTML = `
      <div class="mp-breadcrumb-bar">
        <div class="mp-breadcrumb-left">
          <button type="button" class="mp-back-btn" id="mp-back-btn">${escapeHtml(t('backToFixtures'))}</button>
        </div>
      </div>
      <div class="mp-card"><div class="empty-hint">${escapeHtml(t('modalUnavailable'))}</div></div>
    `;
    return;
  }

  const leagueObj = state.leagues.find((l) => l.id === fx.leagueId);
  const displayLeague = leagueObj ? getLeagueDisplayName(leagueObj) : fx.leagueName;
  const pred = fx.prediction;
  const homeRank = pred.homeSummary?.rank;
  const awayRank = pred.awaySummary?.rank;

  const tabs = [
    { id: 'overview', label: t('mpTabOverview') },
    { id: 'odds', label: t('mpTabOdds') },
    { id: 'h2h', label: t('mpTabH2H') },
    { id: 'standings', label: t('mpTabStandings') },
    { id: 'model', label: t('mpTabModel') },
  ];

  let tabBody = '';
  if (mp.tab === 'odds') {
    tabBody = renderMatchOddsSection(fx, data.odds);
  } else if (mp.tab === 'h2h') {
    tabBody = renderMatchH2HSection(fx, data.h2h);
  } else if (mp.tab === 'standings') {
    tabBody = renderMatchStandingsSection(fx, data);
  } else if (mp.tab === 'model') {
    tabBody = renderMatchModelSection(fx, data.value);
  } else {
    tabBody = `
      ${renderMatchOddsSection(fx, data.odds)}
      ${renderMatchH2HSection(fx, data.h2h)}
      ${renderMatchStandingsSection(fx, data)}
      ${renderMatchModelSection(fx, data.value)}
    `;
  }

  container.innerHTML = `
    <div class="mp-breadcrumb-bar">
      <div class="mp-breadcrumb-left">
        <button type="button" class="mp-back-btn" id="mp-back-btn">${escapeHtml(t('backToFixtures'))}</button>
        <span class="mp-crumb">
          ⚽ ${escapeHtml(t('footballCrumb'))} &rsaquo; ${fx.leagueFlag} ${escapeHtml(fx.country || '')} &rsaquo; ${escapeHtml(displayLeague)}${fx.round ? ` - ${escapeHtml(fx.round)}` : ''}
        </span>
      </div>
      <a class="btn" href="${fx.flashscoreOddsUrl}" target="_blank" rel="noopener noreferrer">
        ${escapeHtml(t('openFlashscoreOdds'))}
      </a>
    </div>

    <div class="mp-hero-card">
      <div class="mp-hero-grid">
        <div class="mp-team-box">
          <div class="mp-team-logo-wrap">
            ${fx.home.logo ? `<img src="${fx.home.logo}" alt="${escapeHtml(fx.home.name)}" />` : '<span>⚽</span>'}
          </div>
          <div class="mp-team-name">${escapeHtml(fx.home.name)}</div>
          ${homeRank ? `<span class="mp-team-rank">${escapeHtml(t('mpRankBadge', { rank: homeRank }))}</span>` : ''}
        </div>

        <div class="mp-center-box">
          <div class="mp-kickoff-dt">${formatFullDateTime(fx.kickoffTs)}</div>
          <div class="mp-dash">—</div>
          <div class="mp-xg-pill">xG ${pred.xgHome} – ${pred.xgAway}</div>
          <div class="prob-bar" style="width:150px;height:6px;">
            <div class="prob-seg-1" style="width:${(pred.probs['1'] * 100).toFixed(1)}%"></div>
            <div class="prob-seg-x" style="width:${(pred.probs.X * 100).toFixed(1)}%"></div>
            <div class="prob-seg-2" style="width:${(pred.probs['2'] * 100).toFixed(1)}%"></div>
          </div>
        </div>

        <div class="mp-team-box">
          <div class="mp-team-logo-wrap">
            ${fx.away.logo ? `<img src="${fx.away.logo}" alt="${escapeHtml(fx.away.name)}" />` : '<span>⚽</span>'}
          </div>
          <div class="mp-team-name">${escapeHtml(fx.away.name)}</div>
          ${awayRank ? `<span class="mp-team-rank">${escapeHtml(t('mpRankBadge', { rank: awayRank }))}</span>` : ''}
        </div>
      </div>

      <div class="mp-tabs">
        ${tabs
          .map(
            (tb) => `
          <button type="button" class="mp-tab-btn ${mp.tab === tb.id ? 'active' : ''}" data-mp-tab="${tb.id}">
            ${escapeHtml(tb.label)}
          </button>
        `,
          )
          .join('')}
      </div>
    </div>

    ${tabBody}
  `;
}

async function openMatchPage(eventId, leagueId, pushHash = true) {
  state.matchPage = {
    eventId,
    leagueId: leagueId || state.selectedLeague,
    data: null,
    error: null,
    tab: 'overview',
    oddsMarket: '1x2',
    oddsPeriod: 'FULL_TIME',
    h2hMode: 'overall',
  };

  if (pushHash) {
    const newHash = `#match=${encodeURIComponent(eventId)}&league=${encodeURIComponent(state.matchPage.leagueId)}`;
    if (window.location.hash !== newHash) {
      window.history.pushState(null, '', newHash);
    }
  }

  syncViewTabs();
  renderMatchPage();
  window.scrollTo({ top: 0, behavior: 'smooth' });

  try {
    const data = await fetchJson(
      `/api/odds/${encodeURIComponent(eventId)}?leagueId=${encodeURIComponent(state.matchPage.leagueId)}`,
    );
    if (!state.matchPage || state.matchPage.eventId !== eventId) return;
    state.matchPage.data = data;
    renderMatchPage();
  } catch (err) {
    if (!state.matchPage || state.matchPage.eventId !== eventId) return;
    state.matchPage.error = err.message;
    state.matchPage.data = {};
    renderMatchPage();
  }
}

function closeMatchPage(updateHash = true) {
  if (!state.matchPage) return;
  state.matchPage = null;
  if (updateHash && window.location.hash.startsWith('#match=')) {
    window.history.pushState(null, '', window.location.pathname + window.location.search);
  }
  syncViewTabs();
}

function toggleSlipItem(btn) {
  const eventId = btn.dataset.eventId;
  const key = btn.dataset.key;
  const bookmaker = btn.dataset.bookmaker;
  const existingIdx = state.slip.findIndex(
    (s) => s.eventId === eventId && s.key === key && (!btn.classList.contains('mp-odd-btn') || s.bookmaker === bookmaker),
  );
  if (existingIdx !== -1) {
    state.slip.splice(existingIdx, 1);
  } else {
    // Replace any existing selection from the same match (no conflicting same-game parlays)
    state.slip = state.slip.filter((s) => s.eventId !== eventId);
    const fx =
      state.fixtures.find((f) => f.eventId === eventId) ||
      state.matchPage?.data?.fixture;
    state.slip.push({
      eventId,
      key,
      matchName: fx ? `${fx.home.name} vs ${fx.away.name}` : eventId,
      fxMeta: fx
        ? {
            home: { name: fx.home.name, shortName: fx.home.shortName },
            away: { name: fx.away.name, shortName: fx.away.shortName },
          }
        : null,
      market: btn.dataset.market,
      label: btn.dataset.label,
      odds: Number(btn.dataset.odds),
      bookmaker,
      prob: Number(btn.dataset.prob),
    });
  }
  saveSlip();
  renderSlip();
  renderTopValuePicks();
  renderFixtures();
  if (state.matchPage) {
    renderMatchPage();
  }
}

function handleHashRoute() {
  const h = window.location.hash || '';
  if (h.startsWith('#match=')) {
    const params = new URLSearchParams(h.slice(1));
    const eventId = params.get('match');
    const leagueId = params.get('league') || state.selectedLeague;
    if (eventId && state.matchPage?.eventId !== eventId) {
      openMatchPage(eventId, leagueId, false);
    }
  } else if (state.matchPage) {
    closeMatchPage(false);
  }
}

function setupEventListeners() {
  document.getElementById('lang-toggle').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-lang]');
    if (!btn) return;
    setLanguage(btn.dataset.lang);
  });

  document.getElementById('league-bar').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-league]');
    if (!btn) return;
    closeMatchPage(true);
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
    if (state.matchPage) {
      renderMatchPage();
    }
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
    if (state.matchPage) {
      openMatchPage(state.matchPage.eventId, state.matchPage.leagueId, false);
    } else {
      loadFixtures(true);
    }
  });

  document.getElementById('clear-slip-btn').addEventListener('click', () => {
    state.slip = [];
    saveSlip();
    renderSlip();
    renderTopValuePicks();
    renderFixtures();
    if (state.matchPage) renderMatchPage();
  });

  document.getElementById('slip-items').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-remove-slip]');
    if (!btn) return;
    state.slip.splice(Number(btn.dataset.removeSlip), 1);
    saveSlip();
    renderSlip();
    renderTopValuePicks();
    renderFixtures();
    if (state.matchPage) renderMatchPage();
  });

  document.getElementById('mobile-slip-btn').addEventListener('click', () => {
    document.getElementById('bet-slip-panel').classList.toggle('mobile-open');
  });

  // Match page controls
  document.getElementById('match-page-container').addEventListener('click', (e) => {
    if (e.target.closest('#mp-back-btn')) {
      closeMatchPage(true);
      return;
    }
    const tabBtn = e.target.closest('[data-mp-tab]');
    if (tabBtn && state.matchPage) {
      state.matchPage.tab = tabBtn.dataset.mpTab;
      renderMatchPage();
      return;
    }
    const mktBtn = e.target.closest('[data-mp-market]');
    if (mktBtn && state.matchPage) {
      state.matchPage.oddsMarket = mktBtn.dataset.mpMarket;
      renderMatchPage();
      return;
    }
    const periodBtn = e.target.closest('[data-mp-period]');
    if (periodBtn && state.matchPage) {
      state.matchPage.oddsPeriod = periodBtn.dataset.mpPeriod;
      renderMatchPage();
      return;
    }
    const h2hModeBtn = e.target.closest('[data-mp-h2h-mode]');
    if (h2hModeBtn && state.matchPage) {
      state.matchPage.h2hMode = h2hModeBtn.dataset.mpH2hMode;
      renderMatchPage();
    }
  });

  // Global delegation for Add-to-Slip and clickable Match Cards
  document.body.addEventListener('click', (e) => {
    const slipBtn = e.target.closest('[data-add-slip]');
    if (slipBtn) {
      e.stopPropagation();
      toggleSlipItem(slipBtn);
      return;
    }

    if (e.target.closest('a')) return;

    const modalBtn = e.target.closest('[data-open-modal]');
    if (modalBtn) {
      e.stopPropagation();
      openMatchPage(modalBtn.dataset.eventId, modalBtn.dataset.league);
      return;
    }

    const matchCard = e.target.closest('[data-open-match]');
    if (matchCard) {
      openMatchPage(matchCard.dataset.openMatch, matchCard.dataset.league);
    }
  });

  window.addEventListener('hashchange', handleHashRoute);
}

async function init() {
  document.getElementById('bankroll-input').value = String(state.bankroll);
  setupEventListeners();
  applyStaticTranslations();
  renderSlip();

  const data = await fetchJson('/api/leagues');
  state.leagues = data.leagues || [];
  renderLeagueBar();
  handleHashRoute();
  await loadFixtures();
}

init();
