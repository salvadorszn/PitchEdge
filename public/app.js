const I18N = {
  pt: {
    pageTitle: 'PitchEdge — Gerador de Apostas Múltiplas',
    brandSub: 'Gerador Estatístico de Apostas Múltiplas',
    statusConnecting: 'A ligar ao Flashscore...',
    statusLoading: 'A gerar aposta múltipla...',
    statusReady: '{count} jogos disponíveis · Flashscore',
    statusError: 'Erro: {msg}',
    refreshBtn: '↻ Atualizar',
    refreshTitle: 'Atualizar dados do Flashscore',
    builderTitle: 'Construtor de Aposta Múltipla',
    builderSub: 'Escolha o número de jogos (2 a 20), o nível de risco e o período dos próximos jogos.',
    leagueLabel: 'Competição (próximos 7 dias)',
    allLeagues: 'Todas as Competições ({count})',
    allLeaguesStatic: 'Todas as Competições',
    selectAllLeagues: 'Selecionar Todas',
    clearLeagues: 'Limpar',
    onlyLeague: 'Só',
    leaguesSelectedCount: '{count} competições selecionadas',
    pickAtLeastOneLeague: 'Selecione pelo menos 1 competição...',
    noActiveLeagues7d: 'Sem competições ativas nos próximos 7 dias.',
    countLabel: 'Quantidade de Jogos',
    daysLabel: 'Jogos nos Próximos Dias',
    day0: 'Hoje',
    day1: '+1 Dia',
    day2: '+2 Dias',
    day3: '+3 Dias',
    day4: '+4 Dias',
    day5: '+5 Dias',
    day6: '+6 Dias',
    day7: '+7 Dias',
    availableWindowHint: '{count} jogos encontrados no período selecionado.',
    riskLabel: 'Nível de Risco',
    riskLow: 'Baixo',
    riskLowDesc: 'Escolhas seguras (Dupla Hipótese / +1.5 Golos)',
    riskMedium: 'Médio',
    riskMediumDesc: 'Equilíbrio entre confiança e retorno (1X2 / +2.5)',
    riskHigh: 'Elevado',
    riskHighDesc: 'Jogos disputados e golos com maior variância',
    riskVeryHigh: 'Muito Elevado',
    riskVeryHighDesc: 'Empates, surpresas e +3.5 Golos',
    generateBtn: '✨ Gerar Aposta Múltipla',
    shuffleBtn: '↻ Nova Combinação',
    loadingAcca: 'A analisar jogos e a gerar múltipla...',
    loadingFixtures: 'A carregar jogos...',
    accaTitle: 'Aposta Múltipla Sugerida',
    accaSubtitle: '{actual} de {requested} jogos · Risco {risk}',
    statLegs: 'Jogos',
    statRisk: 'Risco',
    statCombinedProb: 'Prob. Combinada',
    statAvgProb: 'Média / Jogo',
    statAvgXg: 'xG Médio',
    fewerGamesNotice: 'Apenas {actual} jogo(s) disponíveis neste período (pediu {requested}). Aumente os dias para +1/+7 dias ou selecione "Todas as Competições".',
    noFixturesInWindow: 'Sem jogos agendados para este período. Experimente selecionar +1 a +7 dias.',
    swapBtn: '↻ Trocar',
    confidenceLabel: 'Confiança',
    copyBtn: '📋 Copiar Múltipla',
    copiedBtn: '✓ Copiado!',
    disclaimerNote: 'Análise puramente estatística baseada em forma recente e modelo Poisson Dixon-Coles, sem odds de casas de apostas.',
    upcomingTitle: 'Jogos Disponíveis no Período',
    upcomingSub: 'Clique em qualquer jogo para ver últimos registos, H2H e classificação.',
    searchPlaceholder: 'Pesquisar equipa...',
    noFixturesMatch: 'Nenhum jogo encontrado.',
    today: 'Hoje',
    tomorrow: 'Amanhã',
    reasonXg: 'xG {home} – {away}',
    reasonPpgHome: '{team} Casa {ppg} PPJ',
    reasonPpgAway: '{team} Fora {ppg} PPJ',
    reasonOver25: '{pct}% +2.5 Golos',
    reasonBtts: '{pct}% Ambas Marcam',
    backToFixtures: '← Voltar ao Gerador',
    footballCrumb: 'Futebol',
    openFlashscore: 'Flashscore ↗',
    mpLoading: 'A carregar estatísticas, H2H e classificações...',
    mpUnavailable: 'Detalhes do jogo indisponíveis.',
    mpLoadError: 'Erro ao carregar jogo: {msg}',
    mpRankBadge: '#{rank}',
    mpTabOverview: 'Resumo',
    mpTabH2H: 'Últimos Jogos & H2H',
    mpTabStandings: 'Classificações',
    mpTabModel: 'Projeção Poisson',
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
    thLast5: 'Últimos 5',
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
    probBreakdownTitle: 'Probabilidades Estatísticas por Mercado',
    formLetters: { W: 'V', D: 'E', L: 'D' },
    navBuilder: 'Gerador',
    navCompetitions: 'Competições',
    backToCompetition: '← Voltar à Competição',
    compDirTitle: 'Explorar Competições',
    compDirSub: 'Escolha qualquer competição para consultar todos os próximos jogos, previsões e classificação.',
    compSearchPlaceholder: 'Pesquisar competição ou país...',
    compOnlyActive: 'Com jogos (7d)',
    compAllFilter: 'Todas',
    compGroupTop5: 'Top 5 Ligas',
    compGroupOther: 'Outras 1ªs Ligas',
    compGroupSecond: '2ªs Divisões',
    compGroupUefa: 'Competições UEFA',
    compGroupCups: 'Taças Nacionais',
    compGroupInternational: 'Seleções',
    compMatches7d: '{count} jogos (7d)',
    compViewMatches: 'Ver próximos jogos →',
    compNoneMatch: 'Nenhuma competição corresponde ao filtro.',
    compBackToAll: '← Todas as Competições',
    compCrumb: 'Competições',
    compSwitchPlaceholder: 'Mudar competição...',
    compTabNextMatches: 'Próximos Jogos',
    compTabStandings: 'Classificação',
    compLoading: 'A carregar próximos jogos e classificação da competição...',
    compLoadError: 'Erro ao carregar competição: {msg}',
    compWindowAll: 'Todos os Próximos',
    compWindow7d: 'Próx. 7 Dias',
    compWindow2d: '+2 Dias',
    compWindow0d: 'Hoje',
    compMatchSearchPlaceholder: 'Filtrar equipa...',
    compNoUpcoming: 'Sem próximos jogos agendados nesta janela para esta competição.',
    compTotalUpcoming: '{count} próximos jogos',
    compAvgGoals: 'Média {avg} golos/jogo',
    compPlayedSample: '{count} jogos analisados',
    compTabTrends: 'Tendências & Precisão',
    navAccuracy: 'Precisão',
    slipBtnLabel: '🧾 Boletim',
    marketFocusLabel: 'Foco de Mercado',
    focusAll: 'Todos',
    focusGoals: 'Golos',
    focusResult: 'Resultado',
    sampleQualityLabel: 'Qualidade da Amostra',
    qualAll: 'Todas',
    qualNoEarly: 'Sem Início Época',
    qualHigh: 'Só Ligas Top',
    scheduleSpacingLabel: 'Horários',
    staggeredBtn: '⏱ Jogos Sem Sobreposição',
    lockBtn: '🔓 Fixar',
    lockedBtn: '🔒 Fixado',
    addToSlipBtn: '+ Boletim',
    inSlipBtn: '✓ No Boletim',
    loadAccaToSlipBtn: '🧾 Carregar no Boletim',
    saveAccaBtn: '💾 Guardar',
    fairOddLabel: 'Odd Justa',
    highlightsTitle: 'Destaques Estatísticos do Período',
    hlHighestXg: 'Maior xG Esperado',
    hlStrongestHome: 'Favorito Mais Forte em Casa',
    hlTopBtts: 'Top Ambas Marcam',
    hlTopOver25: 'Top +2.5 Golos',
    slipTitle: 'Boletim Personalizado',
    slipTabActive: 'Boletim Atual',
    slipTabSaved: 'Guardados',
    slipEmpty: 'O boletim está vazio. Adicione mercados a partir do Gerador, Competições ou Página do Jogo.',
    slipClear: 'Limpar',
    slipCopy: '📋 Copiar',
    slipSave: '💾 Guardar',
    slipSavedMsg: 'Boletim guardado!',
    slipShare: '🔗 Partilhar',
    slipSharedMsg: 'Link copiado!',
    slipCombinedProb: 'Prob. Combinada',
    slipFairOdd: 'Odd Justa Total',
    slipBookieOddLabel: 'Odd da Casa (Opcional)',
    slipBookieOddPlaceholder: 'Ex: 4.50',
    slipLegOddPlaceholder: 'Odd',
    slipStakeLabel: 'Valor Apostado (€)',
    slipEvLabel: 'Valor Esperado (EV)',
    slipKellyLabel: '1/4 Kelly Sugerido',
    slipPotentialReturn: 'Retorno Potencial',
    slipCheckResults: '↻ Verificar Resultados',
    slipChecking: 'A verificar...',
    slipLoadToDrawer: 'Carregar',
    slipDelete: 'Apagar',
    slipNoSaved: 'Ainda não guardou nenhum boletim.',
    slipStatusWon: 'Ganho',
    slipStatusLost: 'Perdido',
    slipStatusPush: 'Devolvido',
    slipStatusPending: 'Pendente',
    slipDefaultName: 'Boletim ({count} jogos)',
    accTitle: 'Precisão do Modelo & Backtest Histórico',
    accSub: 'Validação walk-forward sem viés futuro nos resultados concluídos das ligas nacionais.',
    accLoading: 'A calcular validação histórica das ligas...',
    accError: 'Erro ao carregar precisão: {msg}',
    accEvaluated: '{count} jogos avaliados',
    accCalibrationTitle: 'Calibração: Probabilidade Prevista vs Taxa Real',
    accPredAvg: 'Previsto',
    accActualHit: 'Real',
    accByLeagueTitle: 'Desempenho e Tendências por Liga',
    accTrendTitle: 'Tendências da Liga',
    accTrendHome: 'Vitórias Casa',
    accTrendDraw: 'Empates',
    accTrendAway: 'Vitórias Fora',
    accTrendAvgGoals: 'Média Golos',
    accTrendO15: '+1.5 Golos',
    accTrendO25: '+2.5 Golos',
    accTrendO35: '+3.5 Golos',
    accTrendBtts: 'Ambas Marcam',
    accTrendHtO05: '+0.5 Golos 1ªP',
    accTrendHtDraw: 'Empate ao Intervalo',
    accTrendComeback: 'Reviravoltas HT/FT',
    accLeagueCol: 'Competição',
    accHitCol: 'Acerto',
    teamBackBtn: '← Voltar',
    teamLoading: 'A carregar perfil da equipa...',
    teamError: 'Erro ao carregar equipa: {msg}',
    teamRankLabel: '#{rank} na Liga',
    teamAttRating: 'Ataque vs Média Liga',
    teamDefRating: 'Defesa vs Média Liga',
    teamHomeAtt: 'Ataque Casa',
    teamAwayAtt: 'Ataque Fora',
    teamHtTitle: 'Tendências ao Intervalo (1ª Parte)',
    teamHtScored: 'Marca na 1ªP',
    teamHtConceded: 'Sofre na 1ªP',
    teamHtLeading: 'A Vencer ao Int.',
    teamHtDraw: 'Empate ao Int.',
    teamUpcomingTitle: 'Próximos Jogos Agendados',
    teamNoUpcoming: 'Sem próximos jogos agendados para esta equipa.',
    teamRecentTitle: 'Últimos Resultados',
  },
  en: {
    pageTitle: 'PitchEdge — Multi-Bet Statistical Builder',
    brandSub: 'Statistical Accumulator Builder (No Odds)',
    statusConnecting: 'Connecting to Flashscore...',
    statusLoading: 'Generating accumulator...',
    statusReady: '{count} upcoming matches · Flashscore',
    statusError: 'Error: {msg}',
    refreshBtn: '↻ Refresh',
    refreshTitle: 'Refresh Flashscore fixtures',
    builderTitle: 'Multi-Bet Accumulator Builder',
    builderSub: 'Choose how many matches (2 to 20), your risk level, and the day window.',
    leagueLabel: 'Competition (next 7 days)',
    allLeagues: 'All Competitions ({count})',
    allLeaguesStatic: 'All Competitions',
    selectAllLeagues: 'Select All',
    clearLeagues: 'Clear',
    onlyLeague: 'Only',
    leaguesSelectedCount: '{count} competitions selected',
    pickAtLeastOneLeague: 'Select at least 1 competition...',
    noActiveLeagues7d: 'No active competitions in the next 7 days.',
    countLabel: 'Number of Matches',
    daysLabel: 'Upcoming Day Window',
    day0: 'Today',
    day1: '+1 Day',
    day2: '+2 Days',
    day3: '+3 Days',
    day4: '+4 Days',
    day5: '+5 Days',
    day6: '+6 Days',
    day7: '+7 Days',
    availableWindowHint: '{count} matches available in the selected window.',
    riskLabel: 'Risk Level',
    riskLow: 'Low',
    riskLowDesc: 'Safer picks (Double Chance / Over 1.5 Goals)',
    riskMedium: 'Medium',
    riskMediumDesc: 'Balanced confidence & upside (1X2 / Over 2.5)',
    riskHigh: 'High',
    riskHighDesc: 'Competitive matchups & higher variance lines',
    riskVeryHigh: 'Very High',
    riskVeryHighDesc: 'Draws, upsets & Over 3.5 Goals',
    generateBtn: '✨ Generate Accumulator',
    shuffleBtn: '↻ New Combination',
    loadingAcca: 'Analyzing matches & building accumulator...',
    loadingFixtures: 'Loading matches...',
    accaTitle: 'Suggested Accumulator',
    accaSubtitle: '{actual} of {requested} matches · {risk} Risk',
    statLegs: 'Matches',
    statRisk: 'Risk',
    statCombinedProb: 'Combined Prob',
    statAvgProb: 'Avg / Match',
    statAvgXg: 'Avg xG',
    fewerGamesNotice: 'Only {actual} match(es) available in this window (requested {requested}). Expand to +1/+7 days or select "All Competitions".',
    noFixturesInWindow: 'No scheduled matches in this window. Try expanding to +1 to +7 days.',
    swapBtn: '↻ Swap',
    confidenceLabel: 'Confidence',
    copyBtn: '📋 Copy Accumulator',
    copiedBtn: '✓ Copied!',
    disclaimerNote: 'Purely statistical estimates from recent form and a Dixon-Coles Poisson model, with no bookmaker odds.',
    upcomingTitle: 'Available Matches in Window',
    upcomingSub: 'Click any match to inspect recent results, H2H, and league standings.',
    searchPlaceholder: 'Search team...',
    noFixturesMatch: 'No matches found.',
    today: 'Today',
    tomorrow: 'Tomorrow',
    reasonXg: 'xG {home} – {away}',
    reasonPpgHome: '{team} Home {ppg} PPG',
    reasonPpgAway: '{team} Away {ppg} PPG',
    reasonOver25: '{pct}% Over 2.5',
    reasonBtts: '{pct}% BTTS',
    backToFixtures: '← Back to Builder',
    footballCrumb: 'Football',
    openFlashscore: 'Flashscore ↗',
    mpLoading: 'Loading match records, H2H & standings...',
    mpUnavailable: 'Match details unavailable.',
    mpLoadError: 'Failed to load match: {msg}',
    mpRankBadge: '#{rank}',
    mpTabOverview: 'Overview',
    mpTabH2H: 'Recent & H2H',
    mpTabStandings: 'Standings',
    mpTabModel: 'Poisson Model',
    mpRecentTitle: 'Recent Match Records & H2H',
    mpRecentOverall: 'Overall',
    mpRecentVenue: 'Home / Away',
    mpLastMatchesTeam: 'Last matches: {team}',
    mpH2hTitle: 'Head-to-Head (H2H): {home} vs {away}',
    mpNoRecentMatches: 'No recent match records available.',
    mpNoH2hMatches: 'No recent head-to-head meetings found.',
    mpStandingsTitle: '{name} — Competition Standings',
    mpDomesticStandingsTitle: 'Domestic League Table: {name}',
    mpNoStandings: 'Standings table unavailable for this competition.',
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
    thLast5: 'Last 5',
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
    probBreakdownTitle: 'Statistical Probabilities by Market',
    formLetters: { W: 'W', D: 'D', L: 'L' },
    navBuilder: 'Builder',
    navCompetitions: 'Competitions',
    backToCompetition: '← Back to Competition',
    compDirTitle: 'Browse Competitions',
    compDirSub: 'Select any competition to inspect upcoming matches, statistical projections, and league standings.',
    compSearchPlaceholder: 'Search competition or country...',
    compOnlyActive: 'Active (7d)',
    compAllFilter: 'All',
    compGroupTop5: 'Top 5 Leagues',
    compGroupOther: 'Other 1st Tiers',
    compGroupSecond: '2nd Divisions',
    compGroupUefa: 'UEFA Competitions',
    compGroupCups: 'Domestic Cups',
    compGroupInternational: 'International',
    compMatches7d: '{count} matches (7d)',
    compViewMatches: 'View next matches →',
    compNoneMatch: 'No competitions match your filter.',
    compBackToAll: '← All Competitions',
    compCrumb: 'Competitions',
    compSwitchPlaceholder: 'Switch competition...',
    compTabNextMatches: 'Next Matches',
    compTabStandings: 'Standings',
    compLoading: 'Loading competition schedule and standings...',
    compLoadError: 'Failed to load competition: {msg}',
    compWindowAll: 'All Upcoming',
    compWindow7d: 'Next 7 Days',
    compWindow2d: '+2 Days',
    compWindow0d: 'Today',
    compMatchSearchPlaceholder: 'Filter team...',
    compNoUpcoming: 'No upcoming matches scheduled in this window for this competition.',
    compTotalUpcoming: '{count} upcoming matches',
    compAvgGoals: 'Avg {avg} goals/match',
    compPlayedSample: '{count} matches analyzed',
    compTabTrends: 'Trends & Accuracy',
    navAccuracy: 'Accuracy',
    slipBtnLabel: '🧾 Slip',
    marketFocusLabel: 'Market Focus',
    focusAll: 'All Markets',
    focusGoals: 'Goals',
    focusResult: 'Result',
    sampleQualityLabel: 'Sample Quality',
    qualAll: 'All',
    qualNoEarly: 'No Early Season',
    qualHigh: 'Top Leagues Only',
    scheduleSpacingLabel: 'Schedule',
    staggeredBtn: '⏱ Non-Overlapping Kickoffs',
    lockBtn: '🔓 Lock',
    lockedBtn: '🔒 Locked',
    addToSlipBtn: '+ Slip',
    inSlipBtn: '✓ In Slip',
    loadAccaToSlipBtn: '🧾 Load into Slip',
    saveAccaBtn: '💾 Save',
    fairOddLabel: 'Fair Odd',
    highlightsTitle: 'Statistical Highlights in Window',
    hlHighestXg: 'Highest Expected Goals',
    hlStrongestHome: 'Strongest Home Favorite',
    hlTopBtts: 'Top BTTS Spot',
    hlTopOver25: 'Top Over 2.5 Spot',
    slipTitle: 'Custom Bet Slip',
    slipTabActive: 'Active Slip',
    slipTabSaved: 'Saved Slips',
    slipEmpty: 'Your slip is empty. Add picks from the Builder, Competitions, or Match Page.',
    slipClear: 'Clear',
    slipCopy: '📋 Copy',
    slipSave: '💾 Save',
    slipSavedMsg: 'Slip saved!',
    slipShare: '🔗 Share',
    slipSharedMsg: 'Link copied!',
    slipCombinedProb: 'Combined Prob',
    slipFairOdd: 'Total Fair Odd',
    slipBookieOddLabel: 'Bookie Odd (Optional)',
    slipBookieOddPlaceholder: 'e.g. 4.50',
    slipLegOddPlaceholder: 'Odd',
    slipStakeLabel: 'Stake (€)',
    slipEvLabel: 'Expected Value (EV)',
    slipKellyLabel: 'Suggested 1/4 Kelly',
    slipPotentialReturn: 'Potential Return',
    slipCheckResults: '↻ Check Results',
    slipChecking: 'Checking...',
    slipLoadToDrawer: 'Load',
    slipDelete: 'Delete',
    slipNoSaved: 'No saved slips yet.',
    slipStatusWon: 'Won',
    slipStatusLost: 'Lost',
    slipStatusPush: 'Push',
    slipStatusPending: 'Pending',
    slipDefaultName: 'Slip ({count} legs)',
    accTitle: 'Model Accuracy & Historical Backtest',
    accSub: 'Walk-forward validation with zero look-ahead bias across finished domestic league matches.',
    accLoading: 'Running walk-forward backtest across leagues...',
    accError: 'Failed to load accuracy: {msg}',
    accEvaluated: '{count} matches evaluated',
    accCalibrationTitle: 'Calibration: Predicted Probability vs Actual Hit Rate',
    accPredAvg: 'Predicted',
    accActualHit: 'Actual',
    accByLeagueTitle: 'Accuracy & Trends by League',
    accTrendTitle: 'League Trends',
    accTrendHome: 'Home Wins',
    accTrendDraw: 'Draws',
    accTrendAway: 'Away Wins',
    accTrendAvgGoals: 'Avg Goals',
    accTrendO15: 'Over 1.5',
    accTrendO25: 'Over 2.5',
    accTrendO35: 'Over 3.5',
    accTrendBtts: 'BTTS Yes',
    accTrendHtO05: '1H Over 0.5',
    accTrendHtDraw: 'HT Draw',
    accTrendComeback: 'HT/FT Comebacks',
    accLeagueCol: 'Competition',
    accHitCol: 'Hit Rate',
    teamBackBtn: '← Back',
    teamLoading: 'Loading team profile...',
    teamError: 'Failed to load team: {msg}',
    teamRankLabel: '#{rank} in League',
    teamAttRating: 'Attack vs League Avg',
    teamDefRating: 'Defense vs League Avg',
    teamHomeAtt: 'Home Attack',
    teamAwayAtt: 'Away Attack',
    teamHtTitle: 'First-Half (1H) Tendencies',
    teamHtScored: 'Scores in 1H',
    teamHtConceded: 'Concedes in 1H',
    teamHtLeading: 'Leading at HT',
    teamHtDraw: 'Drawing at HT',
    teamUpcomingTitle: 'Upcoming Scheduled Matches',
    teamNoUpcoming: 'No upcoming scheduled matches for this team.',
    teamRecentTitle: 'Recent Match Results',
  },
};

const LEAGUE_NAMES_PT = {
  championship: 'Championship (2ª Div. Inglesa)',
  'saudi-pro-league': 'Liga Saudita (1ª Div.)',
  'jupiler-pro-league': 'Liga Belga (1ª Div.)',
  'austrian-bundesliga': 'Bundesliga Austríaca',
  'champions-league': 'Liga dos Campeões UEFA',
  'europa-league': 'Liga Europa UEFA',
  'conference-league': 'Liga Conferência UEFA',
  'fa-cup': 'Taça de Inglaterra (FA Cup)',
  'efl-cup': 'Taça da Liga Inglesa',
  'copa-del-rey': 'Taça do Rei',
  'dfb-pokal': 'Taça da Alemanha',
  'coppa-italia': 'Taça de Itália',
  'coupe-de-france': 'Taça de França',
  'knvb-beker': 'Taça dos Países Baixos',
  'belgian-cup': 'Taça da Bélgica',
  'ofb-cup': 'Taça da Áustria',
  'saudi-king-cup': 'Taça do Rei Saudita',
  'world-cup': 'Mundial FIFA',
  euro: 'Euro UEFA',
  'uefa-nations-league': 'Liga das Nações UEFA',
  afcon: 'Taça das Nações Africanas',
  'asian-cup': 'Taça Asiática AFC',
  'gold-cup': 'Gold Cup CONCACAF',
  'concacaf-nations-league': 'Liga das Nações CONCACAF',
  'ofc-nations-cup': 'Taça das Nações OFC',
};

const COUNTRY_NAMES_PT = {
  England: 'Inglaterra',
  Spain: 'Espanha',
  Germany: 'Alemanha',
  Italy: 'Itália',
  France: 'França',
  Portugal: 'Portugal',
  Netherlands: 'Países Baixos',
  Belgium: 'Bélgica',
  Austria: 'Áustria',
  'Saudi Arabia': 'Arábia Saudita',
  Europe: 'Europa',
  World: 'Mundo',
  'South America': 'América do Sul',
  Africa: 'África',
  Asia: 'Ásia',
  'North & Central America': 'América do Norte e Central',
  Oceania: 'Oceânia',
};

function getCountryDisplayName(country) {
  if (!country) return '';
  if (state.lang === 'pt' && COUNTRY_NAMES_PT[country]) {
    return COUNTRY_NAMES_PT[country];
  }
  return country;
}

function formatRoundLabel(round) {
  if (!round) return '';
  if (state.lang === 'pt') {
    return round.replace(/^Round\s+/i, 'Jornada ');
  }
  return round;
}

const state = {
  lang: 'pt',
  activeView: 'home', // 'home' | 'competitions' | 'accuracy'
  allLeagues: [],
  leagues: [], // active competitions with matches in next 7 days
  selectedLeagues: new Set(),
  hasInitializedLeagues: false,
  dropdownOpen: false,
  days: '2',
  count: 5,
  risk: 'medium',
  marketFocus: 'all',
  minQuality: 'all',
  staggered: false,
  seedOffset: 0,
  excludedIds: [],
  lockedPicks: new Map(),
  search: '',
  accumulator: null,
  fixtures: [],
  highlights: [],
  loading: false,
  statusState: { key: 'statusConnecting', isLoading: false, params: {} },
  compSearch: '',
  compGroup: 'all',
  compOnlyActive: false,
  competitionPage: null,
  accuracy: { data: null, loading: false, error: null },
  teamPage: null,
  matchPage: null,
  returnContext: null,
  slip: [],
  savedSlips: [],
  slipDrawerOpen: false,
  slipTab: 'active',
  slipBookieOdd: '',
  slipStake: 10,
  slipToast: '',
  slipChecking: false,
};

try {
  const savedLang = localStorage.getItem('pitchedge_lang');
  if (savedLang === 'pt' || savedLang === 'en') state.lang = savedLang;
  const savedSlip = JSON.parse(localStorage.getItem('pitchedge_slip') || '[]');
  if (Array.isArray(savedSlip)) state.slip = savedSlip;
  const savedList = JSON.parse(localStorage.getItem('pitchedge_saved_slips') || '[]');
  if (Array.isArray(savedList)) state.savedSlips = savedList;
} catch {}

function persistSlip() {
  try {
    localStorage.setItem('pitchedge_slip', JSON.stringify(state.slip));
  } catch {}
  const badge = document.getElementById('slip-count-badge');
  if (badge) badge.textContent = String(state.slip.length);
}

function persistSavedSlips() {
  try {
    localStorage.setItem('pitchedge_saved_slips', JSON.stringify(state.savedSlips));
  } catch {}
}

function formatFairOdd(prob) {
  if (!Number.isFinite(prob) || prob <= 0) return '—';
  return (1 / prob).toFixed(2);
}

function computeEvMetrics(prob, bookieOdd, stake = 10) {
  const odd = Number(bookieOdd);
  if (!Number.isFinite(prob) || prob <= 0 || !Number.isFinite(odd) || odd <= 1) {
    return null;
  }
  const ev = prob * odd - 1;
  const kelly = Math.max(0, ev / (odd - 1));
  return {
    evPct: Number((ev * 100).toFixed(1)),
    quarterKellyPct: Number((kelly * 0.25 * 100).toFixed(1)),
    potentialReturn: Number((Math.max(0, Number(stake) || 0) * odd).toFixed(2)),
    isPositive: ev > 0,
  };
}

function encodeSlipShareHash(legs) {
  const compact = legs.map((l) => ({
    e: l.eventId,
    l: l.leagueId,
    k: l.key,
    lb: l.label,
    p: l.prob,
    h: l.home?.name || '',
    hs: l.home?.shortName || '',
    a: l.away?.name || '',
    as: l.away?.shortName || '',
    t: l.kickoffTs || 0,
  }));
  const bytes = new TextEncoder().encode(JSON.stringify(compact));
  let bin = '';
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return `#slip=${encodeURIComponent(btoa(bin))}`;
}

function decodeSlipShareHash(hashStr) {
  try {
    const raw = decodeURIComponent(hashStr.slice('#slip='.length));
    const bin = atob(raw);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const arr = JSON.parse(new TextDecoder().decode(bytes));
    if (!Array.isArray(arr)) return null;
    return arr
      .filter((x) => x.e && x.l && x.k && Number.isFinite(x.p))
      .map((x) => ({
        eventId: x.e,
        leagueId: x.l,
        key: x.k,
        label: x.lb || x.k,
        prob: x.p,
        probPct: Number((x.p * 100).toFixed(1)),
        home: { name: x.h || 'Home', shortName: x.hs || 'HOM' },
        away: { name: x.a || 'Away', shortName: x.as || 'AWY' },
        kickoffTs: x.t || Date.now(),
        bookieOdd: '',
      }));
  } catch {
    return null;
  }
}

function t(key, params = {}) {
  const dict = I18N[state.lang] || I18N.pt;
  let str = dict[key] ?? I18N.pt[key] ?? key;
  for (const [k, v] of Object.entries(params)) {
    str = str.replaceAll(`{${k}}`, String(v));
  }
  return str;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function findLeague(id) {
  return state.allLeagues.find((l) => l.id === id) || state.leagues.find((l) => l.id === id);
}

function getLeagueDisplayName(league) {
  if (!league) return '';
  if (state.lang === 'pt' && LEAGUE_NAMES_PT[league.id]) {
    return LEAGUE_NAMES_PT[league.id];
  }
  return league.name;
}

function getRiskLabel(riskId) {
  switch (riskId) {
    case 'low': return t('riskLow');
    case 'high': return t('riskHigh');
    case 'very_high': return t('riskVeryHigh');
    default: return t('riskMedium');
  }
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

function formatReason(reason) {
  if (!reason) return '';
  if (reason.type === 'xg') {
    return t('reasonXg', { home: reason.xgHome, away: reason.xgAway });
  }
  if (reason.type === 'ppg') {
    return reason.side === 'home'
      ? t('reasonPpgHome', { team: reason.teamShort, ppg: reason.ppg })
      : t('reasonPpgAway', { team: reason.teamShort, ppg: reason.ppg });
  }
  if (reason.type === 'over25') {
    return t('reasonOver25', { pct: reason.pct });
  }
  if (reason.type === 'btts') {
    return t('reasonBtts', { pct: reason.pct });
  }
  return '';
}

function formatKickoffDateTime(ts) {
  const d = new Date(ts);
  const now = new Date();
  const locale = state.lang === 'pt' ? 'pt-PT' : 'en-GB';
  const timeStr = d.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
  const todayKey = now.toDateString();
  const tom = new Date(now.getTime() + 86400000).toDateString();
  if (d.toDateString() === todayKey) return `${t('today')} ${timeStr}`;
  if (d.toDateString() === tom) return `${t('tomorrow')} ${timeStr}`;
  const dateStr = d.toLocaleDateString(locale, { weekday: 'short', day: 'numeric', month: 'short' });
  return `${dateStr} · ${timeStr}`;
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

function setStatus(key, isLoading = false, params = {}) {
  state.statusState = { key, isLoading, params };
  const pill = document.getElementById('live-status');
  const label = document.getElementById('status-text');
  pill.classList.toggle('loading', isLoading);
  label.textContent = t(key, params);
}

async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(errText || `HTTP ${res.status}`);
  }
  return res.json();
}

function applyStaticTranslations() {
  document.documentElement.lang = state.lang;
  document.title = t('pageTitle');

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder));
  });
  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    el.setAttribute('title', t(el.dataset.i18nTitle));
  });
  document.querySelectorAll('#lang-toggle button[data-lang]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === state.lang);
  });

  setStatus(state.statusState.key, state.statusState.isLoading, state.statusState.params);
  renderLeagueOptions();
}

function setLanguage(lang) {
  if (lang !== 'pt' && lang !== 'en') return;
  state.lang = lang;
  try {
    localStorage.setItem('pitchedge_lang', lang);
  } catch {}
  applyStaticTranslations();
  renderDailyHighlights();
  renderAccumulator();
  renderFixtures();
  if (state.activeView === 'competitions') renderCompetitionsView();
  if (state.activeView === 'accuracy') renderAccuracyView();
  if (state.teamPage) renderTeamPage();
  if (state.matchPage) renderMatchPage();
  if (state.slipDrawerOpen) renderSlipDrawer();
}

function getLeagueQueryParam() {
  if (
    state.leagues.length === 0 ||
    state.selectedLeagues.size === 0 ||
    state.selectedLeagues.size === state.leagues.length
  ) {
    return 'all';
  }
  return [...state.selectedLeagues].join(',');
}

function renderLeagueOptions() {
  const labelEl = document.getElementById('league-dropdown-label');
  const menuEl = document.getElementById('league-dropdown-menu');
  const triggerEl = document.getElementById('league-dropdown-trigger');
  if (!labelEl || !menuEl || !triggerEl) return;

  const total = state.leagues.length;
  const selCount = state.selectedLeagues.size;
  if (total === 0) {
    labelEl.textContent = `🌍 ${t('allLeaguesStatic')}`;
  } else if (selCount === total) {
    labelEl.textContent = `🌍 ${t('allLeagues', { count: total })}`;
  } else if (selCount === 0) {
    labelEl.textContent = t('pickAtLeastOneLeague');
  } else if (selCount === 1) {
    const onlyId = [...state.selectedLeagues][0];
    const l = state.leagues.find((x) => x.id === onlyId);
    labelEl.textContent = l ? `${l.flag} ${getLeagueDisplayName(l)}` : onlyId;
  } else if (selCount <= 2) {
    const names = [...state.selectedLeagues]
      .map((id) => state.leagues.find((x) => x.id === id))
      .filter(Boolean)
      .map((l) => `${l.flag} ${l.shortName}`);
    labelEl.textContent = names.join(', ');
  } else {
    labelEl.textContent = t('leaguesSelectedCount', { count: selCount });
  }

  triggerEl.setAttribute('aria-expanded', state.dropdownOpen ? 'true' : 'false');
  menuEl.classList.toggle('hidden', !state.dropdownOpen);

  menuEl.innerHTML = `
    <div class="md-header-actions">
      <button type="button" class="md-action-link" data-md-select-all="1">${escapeHtml(t('selectAllLeagues'))}</button>
      <button type="button" class="md-action-link muted-link" data-md-clear="1">${escapeHtml(t('clearLeagues'))}</button>
    </div>
    ${
      total === 0
        ? `<div class="empty-hint" style="padding:10px;">${escapeHtml(t('noActiveLeagues7d'))}</div>`
        : state.leagues
            .map((l) => {
              const checked = state.selectedLeagues.has(l.id);
              return `
                <div class="md-option" data-md-row="${l.id}">
                  <label class="md-option-left">
                    <input type="checkbox" data-md-check="${l.id}" ${checked ? 'checked' : ''} />
                    <span>${l.flag}</span>
                    <span>${escapeHtml(getLeagueDisplayName(l))}</span>
                  </label>
                  <div class="md-option-right">
                    ${l.count7d ? `<span class="md-count-pill">${l.count7d}</span>` : ''}
                    <button type="button" class="md-only-btn" data-md-only="${l.id}">${escapeHtml(t('onlyLeague'))}</button>
                  </div>
                </div>
              `;
            })
            .join('')
    }
  `;
}

function syncCountUI() {
  document.getElementById('count-display').textContent = String(state.count);
  document.getElementById('count-slider').value = String(state.count);
  document.querySelectorAll('#count-presets button').forEach((b) => {
    b.classList.toggle('active', Number(b.dataset.count) === state.count);
  });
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

function renderDailyHighlights() {
  const section = document.getElementById('highlights-section');
  const container = document.getElementById('highlights-container');
  if (!section || !container) return;

  const list = state.highlights || [];
  if (list.length === 0) {
    section.classList.add('hidden');
    container.innerHTML = '';
    return;
  }

  const labelMap = {
    highestXg: { icon: '🔥', key: 'hlHighestXg' },
    strongestHome: { icon: '🛡️', key: 'hlStrongestHome' },
    topBtts: { icon: '⚽', key: 'hlTopBtts' },
    topOver25: { icon: '⚡', key: 'hlTopOver25' },
  };

  section.classList.remove('hidden');
  container.innerHTML = `
    <div class="highlights-header">
      <span class="control-label">${escapeHtml(t('highlightsTitle'))}</span>
    </div>
    <div class="highlights-grid">
      ${list
        .map((item) => {
          const fx = item.fixture;
          const meta = labelMap[item.kind] || { icon: '✨', key: item.kind };
          const leagueObj = findLeague(fx.leagueId);
          const displayLeague = leagueObj ? getLeagueDisplayName(leagueObj) : fx.leagueName;
          return `
            <button type="button" class="highlight-card" data-open-match="${fx.eventId}" data-league="${fx.leagueId}">
              <div class="hl-top">
                <span class="hl-tag">${meta.icon} ${escapeHtml(t(meta.key))}</span>
                <span class="hl-metric mono">${escapeHtml(item.metric)}</span>
              </div>
              <div class="hl-match">${escapeHtml(fx.home.shortName)} vs ${escapeHtml(fx.away.shortName)}</div>
              <div class="hl-meta">${fx.leagueFlag} ${escapeHtml(displayLeague)} · ${escapeHtml(formatKickoffDateTime(fx.kickoffTs))}</div>
            </button>
          `;
        })
        .join('')}
    </div>
  `;
}

function isPickInSlip(eventId, key) {
  return state.slip.some((s) => s.eventId === eventId && s.key === key);
}

function renderAccumulator() {
  const container = document.getElementById('acca-container');
  const hintEl = document.getElementById('available-hint');

  if (state.loading && !state.accumulator) {
    container.innerHTML = `<div class="loading-box">${escapeHtml(t('loadingAcca'))}</div>`;
    return;
  }

  const acca = state.accumulator;
  if (!acca) return;

  if (hintEl) {
    hintEl.textContent = t('availableWindowHint', { count: state.fixtures.length });
  }

  if (acca.picks.length === 0) {
    container.innerHTML = `<div class="empty-hint">${escapeHtml(t('noFixturesInWindow'))}</div>`;
    return;
  }

  const riskText = getRiskLabel(acca.risk);
  const combinedProb = acca.picks.reduce((acc, p) => acc * p.prob, 1);
  const totalFairOdd = formatFairOdd(combinedProb);
  const fewerNotice =
    acca.actualCount < acca.requestedCount
      ? `<div class="acca-notice">${escapeHtml(
          t('fewerGamesNotice', { actual: acca.actualCount, requested: acca.requestedCount }),
        )}</div>`
      : '';

  container.innerHTML = `
    <div class="acca-summary-bar">
      <div class="acca-title-wrap">
        <h2>${escapeHtml(t('accaTitle'))}</h2>
        <p class="muted">${escapeHtml(t('accaSubtitle', { actual: acca.actualCount, requested: acca.requestedCount, risk: riskText }))}</p>
      </div>
      <div class="acca-stats">
        <div class="stat-chip">
          <span>${escapeHtml(t('statLegs'))}</span>
          <strong>${acca.actualCount} / ${acca.requestedCount}</strong>
        </div>
        <div class="stat-chip">
          <span>${escapeHtml(t('statCombinedProb'))}</span>
          <strong class="text-emerald">${acca.combinedWinProbPct}%</strong>
        </div>
        <div class="stat-chip">
          <span>${escapeHtml(t('slipFairOdd'))}</span>
          <strong class="text-amber mono">${totalFairOdd}</strong>
        </div>
        <div class="stat-chip">
          <span>${escapeHtml(t('statAvgProb'))}</span>
          <strong class="text-sky">${acca.avgLegProbPct}%</strong>
        </div>
        <div class="stat-chip">
          <span>${escapeHtml(t('statAvgXg'))}</span>
          <strong>${acca.avgXgTotal}</strong>
        </div>
      </div>
    </div>

    ${fewerNotice}

    <div class="acca-list">
      ${acca.picks
        .map((pick, idx) => {
          const leagueObj = findLeague(pick.leagueId);
          const displayLeague = leagueObj ? getLeagueDisplayName(leagueObj) : pick.leagueName;
          const selText = translateSelection(pick.key, pick, pick.label);
          const isLocked = state.lockedPicks.has(pick.eventId);
          const inSlip = isPickInSlip(pick.eventId, pick.key);
          return `
            <article class="acca-item ${isLocked ? 'is-locked' : ''}" data-open-match="${pick.eventId}" data-league="${pick.leagueId}">
              <div class="acca-index">${idx + 1}</div>
              <div class="acca-match-col">
                <div class="acca-meta">
                  ${pick.leagueFlag} ${escapeHtml(displayLeague)} · ${escapeHtml(formatKickoffDateTime(pick.kickoffTs))}
                </div>
                <div class="acca-teams-inline">
                  <span class="team-inline">
                    ${pick.home.logo ? `<img class="team-logo" src="${pick.home.logo}" alt="" />` : ''}
                    <span>${escapeHtml(pick.home.name)}</span>
                  </span>
                  <span class="muted">vs</span>
                  <span class="team-inline">
                    ${pick.away.logo ? `<img class="team-logo" src="${pick.away.logo}" alt="" />` : ''}
                    <span>${escapeHtml(pick.away.name)}</span>
                  </span>
                </div>
                <div class="acca-reasons">
                  ${(pick.reasons || [])
                    .map((r) => `<span class="reason-tag">${escapeHtml(formatReason(r))}</span>`)
                    .join('')}
                </div>
              </div>
              <div class="acca-pick-col">
                <span class="pick-badge ${acca.risk}">${escapeHtml(selText)}</span>
                <span class="prob-line">
                  ${escapeHtml(t('confidenceLabel'))}: <strong>${pick.probPct}%</strong>
                  · ${escapeHtml(t('fairOddLabel'))}: <strong class="mono text-amber">${formatFairOdd(pick.prob)}</strong>
                </span>
              </div>
              <div class="acca-actions-col">
                <button
                  type="button"
                  class="btn btn-sm ${isLocked ? 'btn-locked' : ''}"
                  data-lock-leg="${pick.eventId}"
                  title="${escapeHtml(isLocked ? t('lockedBtn') : t('lockBtn'))}"
                >
                  ${escapeHtml(isLocked ? t('lockedBtn') : t('lockBtn'))}
                </button>
                <button
                  type="button"
                  class="btn btn-sm ${inSlip ? 'btn-primary' : ''}"
                  data-add-acca-leg="${pick.eventId}"
                >
                  ${escapeHtml(inSlip ? t('inSlipBtn') : t('addToSlipBtn'))}
                </button>
                <button
                  type="button"
                  class="btn btn-sm"
                  data-swap-leg="${pick.eventId}"
                  title="${escapeHtml(t('swapBtn'))}"
                >
                  ${escapeHtml(t('swapBtn'))}
                </button>
              </div>
            </article>
          `;
        })
        .join('')}
    </div>

    <div class="acca-footer">
      <span class="disclaimer-note">${escapeHtml(t('disclaimerNote'))}</span>
      <div class="acca-footer-actions">
        <button type="button" id="load-acca-slip-btn" class="btn btn-primary">${escapeHtml(t('loadAccaToSlipBtn'))}</button>
        <button type="button" id="save-acca-btn" class="btn">${escapeHtml(t('saveAccaBtn'))}</button>
        <button type="button" id="copy-acca-btn" class="btn">${escapeHtml(t('copyBtn'))}</button>
      </div>
    </div>
  `;
}

function renderFixtureRow(fx, { showLeague = true, showRound = false } = {}) {
  const leagueObj = findLeague(fx.leagueId);
  const displayLeague = leagueObj ? getLeagueDisplayName(leagueObj) : fx.leagueName;
  const p = fx.prediction.probs;
  const subLabel = showRound
    ? formatRoundLabel(fx.round) || fx.stage || displayLeague
    : `${fx.leagueFlag} ${displayLeague}`;
  return `
    <article class="compact-fixture-row" data-open-match="${fx.eventId}" data-league="${fx.leagueId}">
      <div class="cf-meta">
        <span class="cf-time">${escapeHtml(formatKickoffDateTime(fx.kickoffTs))}</span>
        ${showLeague || showRound ? `<span class="cf-sub">${showLeague ? fx.leagueFlag + ' ' : ''}${escapeHtml(subLabel)}</span>` : ''}
      </div>
      <div class="cf-teams">
        <div class="cf-team-row">
          <div class="team-inline">
            ${fx.home.logo ? `<img class="team-logo" src="${fx.home.logo}" alt="" loading="lazy" />` : ''}
            <span class="cf-team-name">${escapeHtml(fx.home.name)}</span>
          </div>
          ${renderFormDots(fx.prediction.homeForm)}
        </div>
        <div class="cf-team-row">
          <div class="team-inline">
            ${fx.away.logo ? `<img class="team-logo" src="${fx.away.logo}" alt="" loading="lazy" />` : ''}
            <span class="cf-team-name">${escapeHtml(fx.away.name)}</span>
          </div>
          ${renderFormDots(fx.prediction.awayForm)}
        </div>
      </div>
      <div class="cf-probs">
        <div style="display:flex;justify-content:space-between;">
          <span>xG</span>
          <strong class="text-sky">${fx.prediction.xgHome} – ${fx.prediction.xgAway}</strong>
        </div>
        <div class="prob-bar">
          <div class="prob-seg-1" style="width:${(p['1'] * 100).toFixed(1)}%"></div>
          <div class="prob-seg-x" style="width:${(p.X * 100).toFixed(1)}%"></div>
          <div class="prob-seg-2" style="width:${(p['2'] * 100).toFixed(1)}%"></div>
        </div>
        <div class="prob-labels">
          <span>${Math.round(p['1'] * 100)}%</span>
          <span>${Math.round(p.X * 100)}%</span>
          <span>${Math.round(p['2'] * 100)}%</span>
        </div>
      </div>
      <div>
        <span class="btn btn-sm">→</span>
      </div>
    </article>
  `;
}

function renderFixtures() {
  const container = document.getElementById('fixtures-container');
  if (state.loading && state.fixtures.length === 0) {
    container.innerHTML = `<div class="loading-box">${escapeHtml(t('loadingFixtures'))}</div>`;
    return;
  }

  const q = state.search.trim().toLowerCase();
  const list = state.fixtures.filter((fx) => {
    if (!q) return true;
    const leagueObj = findLeague(fx.leagueId);
    const hay = `${fx.home.name} ${fx.away.name} ${fx.leagueName} ${getLeagueDisplayName(leagueObj)}`.toLowerCase();
    return hay.includes(q);
  });

  if (list.length === 0) {
    container.innerHTML = `<div class="empty-hint">${escapeHtml(t('noFixturesMatch'))}</div>`;
    return;
  }

  container.innerHTML = list.map((fx) => renderFixtureRow(fx)).join('');
}

function mergeLockedPicksIntoAcca(acca, fixtures) {
  if (state.lockedPicks.size === 0) return acca;
  const fixtureIds = new Set(fixtures.map((f) => f.eventId));
  const locked = [...state.lockedPicks.values()].filter((p) => fixtureIds.has(p.eventId));
  if (locked.length === 0) return acca;

  const lockedIds = new Set(locked.map((p) => p.eventId));
  const remainingSlots = Math.max(0, state.count - locked.length);
  const fresh = (acca.picks || [])
    .filter((p) => !lockedIds.has(p.eventId))
    .slice(0, remainingSlots);
  const merged = [...locked.slice(0, state.count), ...fresh].sort(
    (a, b) => a.kickoffTs - b.kickoffTs,
  );

  let combinedProb = merged.length > 0 ? 1 : 0;
  let sumProb = 0;
  let sumXg = 0;
  for (const p of merged) {
    combinedProb *= p.prob;
    sumProb += p.prob;
    sumXg += p.xgTotal || 0;
  }
  const rawCombinedPct = combinedProb * 100;
  const combinedWinProbPct =
    rawCombinedPct >= 1
      ? Number(rawCombinedPct.toFixed(1))
      : rawCombinedPct >= 0.05
        ? Number(rawCombinedPct.toFixed(2))
        : Number(rawCombinedPct.toFixed(4));

  return {
    ...acca,
    actualCount: merged.length,
    combinedWinProbPct,
    avgLegProbPct: merged.length ? Number(((sumProb / merged.length) * 100).toFixed(1)) : 0,
    avgXgTotal: merged.length ? Number((sumXg / merged.length).toFixed(2)) : 0,
    picks: merged,
  };
}

async function generateAccumulator(forceRefresh = false) {
  state.loading = true;
  setStatus('statusLoading', true);
  renderAccumulator();

  try {
    const lockedIds = [...state.lockedPicks.keys()];
    const combinedExcludes = [...new Set([...state.excludedIds, ...lockedIds])];
    const excludeParam = combinedExcludes.join(',');
    const leagueParam = getLeagueQueryParam();
    const extraParams = `&marketFocus=${encodeURIComponent(state.marketFocus)}&minQuality=${encodeURIComponent(state.minQuality)}&staggered=${state.staggered ? '1' : '0'}`;
    const url = `/api/accumulator?league=${encodeURIComponent(leagueParam)}&days=${encodeURIComponent(state.days)}&count=${state.count}&risk=${encodeURIComponent(state.risk)}&seed=${state.seedOffset}&exclude=${encodeURIComponent(excludeParam)}${extraParams}${forceRefresh ? '&refresh=1' : ''}`;
    const data = await fetchJson(url);

    // If user swapped out too many matches and ran short, reset excludes and retry once cleanly
    if (
      state.excludedIds.length > 0 &&
      data.accumulator.actualCount + lockedIds.length <
        Math.min(state.count, (data.fixtures || []).length)
    ) {
      state.excludedIds = [];
      state.seedOffset += 1;
      const retryExcl = lockedIds.join(',');
      const retryUrl = `/api/accumulator?league=${encodeURIComponent(leagueParam)}&days=${encodeURIComponent(state.days)}&count=${state.count}&risk=${encodeURIComponent(state.risk)}&seed=${state.seedOffset}&exclude=${encodeURIComponent(retryExcl)}${extraParams}`;
      const retryData = await fetchJson(retryUrl);
      state.fixtures = retryData.fixtures || [];
      state.highlights = retryData.highlights || [];
      state.accumulator = mergeLockedPicksIntoAcca(retryData.accumulator, state.fixtures);
    } else {
      state.fixtures = data.fixtures || [];
      state.highlights = data.highlights || [];
      state.accumulator = mergeLockedPicksIntoAcca(data.accumulator, state.fixtures);
    }

    if (Array.isArray(data.activeLeagues)) {
      const wasAll =
        !state.hasInitializedLeagues ||
        state.selectedLeagues.size === state.leagues.length;
      state.leagues = data.activeLeagues;
      if (wasAll) {
        state.selectedLeagues = new Set(state.leagues.map((l) => l.id));
      } else {
        const validIds = new Set(state.leagues.map((l) => l.id));
        state.selectedLeagues = new Set(
          [...state.selectedLeagues].filter((id) => validIds.has(id)),
        );
        if (state.selectedLeagues.size === 0) {
          state.selectedLeagues = new Set(state.leagues.map((l) => l.id));
        }
      }
      state.hasInitializedLeagues = true;
      renderLeagueOptions();
    }

    state.loading = false;
    setStatus('statusReady', false, { count: state.fixtures.length });
    renderDailyHighlights();
    renderAccumulator();
    renderFixtures();
    if (state.activeView === 'competitions' && !state.competitionPage) {
      renderCompetitionsView();
    }
  } catch (err) {
    state.loading = false;
    setStatus('statusError', false, { msg: err.message });
    document.getElementById('acca-container').innerHTML =
      `<div class="empty-hint text-rose">${escapeHtml(err.message)}</div>`;
  }
}

/* Main Navigation & Views */
function syncMainViews() {
  const inMatch = Boolean(state.matchPage);
  const inTeam = !inMatch && Boolean(state.teamPage);
  const inCompetitions = !inMatch && !inTeam && state.activeView === 'competitions';
  const inAccuracy = !inMatch && !inTeam && state.activeView === 'accuracy';
  const inHome = !inMatch && !inTeam && !inCompetitions && !inAccuracy;

  document.getElementById('home-view').classList.toggle('hidden', !inHome);
  document.getElementById('competitions-view').classList.toggle('hidden', !inCompetitions);
  document.getElementById('accuracy-view').classList.toggle('hidden', !inAccuracy);
  document.getElementById('team-page-view').classList.toggle('hidden', !inTeam);
  document.getElementById('match-page-view').classList.toggle('hidden', !inMatch);

  document.querySelectorAll('#main-nav button[data-nav]').forEach((btn) => {
    const isActive = !inMatch && !inTeam && btn.dataset.nav === state.activeView;
    btn.classList.toggle('active', isActive);
  });
}

/* Competitions Explorer */
const COMPETITION_GROUPS = [
  { id: 'top5', labelKey: 'compGroupTop5' },
  { id: 'other-european', labelKey: 'compGroupOther' },
  { id: 'second-tier', labelKey: 'compGroupSecond' },
  { id: 'uefa', labelKey: 'compGroupUefa' },
  { id: 'cups', labelKey: 'compGroupCups' },
  { id: 'international', labelKey: 'compGroupInternational' },
];

function getActiveCountMap() {
  const map = new Map();
  for (const l of state.leagues) {
    if (l.count7d) map.set(l.id, l.count7d);
  }
  return map;
}

function getFilteredCompetitions() {
  const q = state.compSearch.trim().toLowerCase();
  const activeMap = getActiveCountMap();
  return state.allLeagues.filter((l) => {
    if (state.compGroup !== 'all' && l.group !== state.compGroup) return false;
    if (state.compOnlyActive && !activeMap.has(l.id)) return false;
    if (!q) return true;
    const display = getLeagueDisplayName(l).toLowerCase();
    const countryDisp = getCountryDisplayName(l.country).toLowerCase();
    const hay = `${display} ${l.name} ${l.shortName} ${l.country} ${countryDisp}`.toLowerCase();
    return hay.includes(q);
  });
}

function renderCompetitionGrid() {
  const gridContainer = document.getElementById('comp-dir-grid');
  if (!gridContainer) return;

  const list = getFilteredCompetitions();
  if (list.length === 0) {
    gridContainer.innerHTML = `<div class="card"><div class="empty-hint">${escapeHtml(t('compNoneMatch'))}</div></div>`;
    return;
  }

  const activeMap = getActiveCountMap();
  const groupSections = [];
  for (const grp of COMPETITION_GROUPS) {
    const items = list.filter((l) => l.group === grp.id);
    if (items.length === 0) continue;
    groupSections.push(`
      <div class="comp-group-block">
        <div class="comp-group-header">
          <h3>${escapeHtml(t(grp.labelKey))}</h3>
          <span class="comp-group-count mono">${items.length}</span>
        </div>
        <div class="comp-cards-grid">
          ${items
            .map((l) => {
              const count7d = activeMap.get(l.id) || 0;
              return `
                <button
                  type="button"
                  class="comp-card ${count7d > 0 ? 'has-active' : ''}"
                  data-open-competition="${l.id}"
                  style="--comp-accent:${escapeHtml(l.accent || '#10b981')}"
                >
                  <div class="comp-card-top">
                    <span class="comp-flag">${l.flag}</span>
                    <span class="comp-short mono">${escapeHtml(l.shortName)}</span>
                  </div>
                  <div class="comp-card-name">${escapeHtml(getLeagueDisplayName(l))}</div>
                  <div class="comp-card-country">${escapeHtml(getCountryDisplayName(l.country))}</div>
                  <div class="comp-card-footer">
                    ${
                      count7d > 0
                        ? `<span class="comp-active-pill">${escapeHtml(t('compMatches7d', { count: count7d }))}</span>`
                        : `<span class="comp-view-hint">${escapeHtml(t('compViewMatches'))}</span>`
                    }
                  </div>
                </button>
              `;
            })
            .join('')}
        </div>
      </div>
    `);
  }

  gridContainer.innerHTML = groupSections.join('');
}

function renderCompetitionDirectory() {
  const container = document.getElementById('competitions-container');
  if (!container) return;

  const filterButtons = [
    { id: 'all', label: t('compAllFilter') },
    ...COMPETITION_GROUPS.map((g) => ({ id: g.id, label: t(g.labelKey) })),
  ];

  container.innerHTML = `
    <section class="card comp-dir-header">
      <div class="section-header-row">
        <div>
          <h1>${escapeHtml(t('compDirTitle'))}</h1>
          <p class="muted">${escapeHtml(t('compDirSub'))}</p>
        </div>
        <div class="comp-dir-controls">
          <input
            id="comp-search"
            type="search"
            class="search-input"
            value="${escapeHtml(state.compSearch)}"
            placeholder="${escapeHtml(t('compSearchPlaceholder'))}"
          />
          <button
            type="button"
            id="comp-only-active-btn"
            class="btn ${state.compOnlyActive ? 'btn-primary' : ''}"
          >
            ${escapeHtml(t('compOnlyActive'))}
          </button>
        </div>
      </div>
      <div class="comp-group-pills" id="comp-group-pills">
        ${filterButtons
          .map(
            (b) => `
              <button
                type="button"
                class="comp-pill ${state.compGroup === b.id ? 'active' : ''}"
                data-comp-group="${b.id}"
              >
                ${escapeHtml(b.label)}
              </button>
            `,
          )
          .join('')}
      </div>
    </section>
    <div id="comp-dir-grid" class="comp-dir-grid"></div>
  `;

  renderCompetitionGrid();
}

function formatCompetitionDateHeading(ts) {
  const d = new Date(ts);
  const now = new Date();
  const locale = state.lang === 'pt' ? 'pt-PT' : 'en-GB';
  const dateLabel = d.toLocaleDateString(locale, {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
  });
  if (d.toDateString() === now.toDateString()) {
    return `${t('today')} · ${dateLabel}`;
  }
  const tomorrow = new Date(now);
  tomorrow.setDate(now.getDate() + 1);
  if (d.toDateString() === tomorrow.toDateString()) {
    return `${t('tomorrow')} · ${dateLabel}`;
  }
  return dateLabel;
}

function getCompetitionWindowFixtures(cp) {
  const fixtures = cp.data?.fixtures || [];
  const now = Date.now();
  const minTs = now - 30 * 60 * 1000;
  let maxTs = Infinity;
  if (cp.days !== 'all') {
    const dNum = Number(cp.days);
    const base = new Date();
    maxTs = new Date(
      base.getFullYear(),
      base.getMonth(),
      base.getDate() + dNum,
      23,
      59,
      59,
      999,
    ).getTime();
  }
  const q = cp.search.trim().toLowerCase();
  return fixtures.filter((fx) => {
    if (fx.kickoffTs < minTs || fx.kickoffTs > maxTs) return false;
    if (!q) return true;
    return `${fx.home.name} ${fx.away.name} ${fx.round || ''} ${fx.stage || ''}`
      .toLowerCase()
      .includes(q);
  });
}

function renderCompetitionMatchesList() {
  const cp = state.competitionPage;
  const listEl = document.getElementById('comp-matches-list');
  if (!cp || !listEl || !cp.data) return;

  const list = getCompetitionWindowFixtures(cp);
  if (list.length === 0) {
    listEl.innerHTML = `<div class="empty-hint">${escapeHtml(t('compNoUpcoming'))}</div>`;
    return;
  }

  const byDate = new Map();
  for (const fx of list) {
    const dKey = new Date(fx.kickoffTs).toDateString();
    if (!byDate.has(dKey)) {
      byDate.set(dKey, { heading: formatCompetitionDateHeading(fx.kickoffTs), items: [] });
    }
    byDate.get(dKey).items.push(fx);
  }

  listEl.innerHTML = [...byDate.values()]
    .map(
      (grp) => `
        <div class="comp-date-group">
          <div class="comp-date-heading">
            <span>${escapeHtml(grp.heading)}</span>
            <span class="mono">${grp.items.length}</span>
          </div>
          <div class="compact-fixtures-list">
            ${grp.items.map((fx) => renderFixtureRow(fx, { showLeague: false, showRound: true })).join('')}
          </div>
        </div>
      `,
    )
    .join('');
}

function renderTrendsAndBacktestBlock(trends, backtest) {
  const trendCards = trends && trends.matchCount > 0
    ? `
      <div class="mp-card">
        <div class="mp-card-header">
          <h3>${escapeHtml(t('accTrendTitle'))}</h3>
          <span class="muted" style="font-size:12px;">${escapeHtml(t('compPlayedSample', { count: trends.matchCount }))}</span>
        </div>
        <div class="trends-stats-grid">
          <div class="trend-stat-box"><span>${escapeHtml(t('accTrendHome'))}</span><strong class="text-emerald">${trends.homeWinPct}%</strong></div>
          <div class="trend-stat-box"><span>${escapeHtml(t('accTrendDraw'))}</span><strong>${trends.drawPct}%</strong></div>
          <div class="trend-stat-box"><span>${escapeHtml(t('accTrendAway'))}</span><strong class="text-sky">${trends.awayWinPct}%</strong></div>
          <div class="trend-stat-box"><span>${escapeHtml(t('accTrendAvgGoals'))}</span><strong>${trends.avgGoals}</strong></div>
          <div class="trend-stat-box"><span>${escapeHtml(t('accTrendO15'))}</span><strong>${trends.over15Pct}%</strong></div>
          <div class="trend-stat-box"><span>${escapeHtml(t('accTrendO25'))}</span><strong>${trends.over25Pct}%</strong></div>
          <div class="trend-stat-box"><span>${escapeHtml(t('accTrendO35'))}</span><strong>${trends.over35Pct}%</strong></div>
          <div class="trend-stat-box"><span>${escapeHtml(t('accTrendBtts'))}</span><strong>${trends.bttsPct}%</strong></div>
          ${
            trends.htMatchCount > 0
              ? `
            <div class="trend-stat-box"><span>${escapeHtml(t('accTrendHtO05'))}</span><strong>${trends.htOver05Pct}%</strong></div>
            <div class="trend-stat-box"><span>${escapeHtml(t('accTrendHtDraw'))}</span><strong>${trends.htDrawPct}%</strong></div>
            <div class="trend-stat-box"><span>${escapeHtml(t('accTrendComeback'))}</span><strong class="text-amber">${trends.comebackWinPct}%</strong></div>
          `
              : ''
          }
        </div>
      </div>
    `
    : '';

  const riskOrder = ['low', 'medium', 'high', 'very_high'];
  const backtestCard = backtest && backtest.evaluatedMatches > 0
    ? `
      <div class="mp-card">
        <div class="mp-card-header">
          <h3>${escapeHtml(t('accTitle'))}</h3>
          <span class="muted" style="font-size:12px;">${escapeHtml(t('accEvaluated', { count: backtest.evaluatedMatches }))}</span>
        </div>
        <div class="backtest-risk-grid">
          ${riskOrder
            .map((rId) => {
              const s = backtest.byRisk?.[rId];
              if (!s) return '';
              return `
                <div class="bt-risk-card">
                  <div class="bt-risk-head">
                    <span class="pick-badge ${rId}">${escapeHtml(getRiskLabel(rId))}</span>
                    <span class="mono muted" style="font-size:11px;">${s.won}/${s.settled}</span>
                  </div>
                  <div class="bt-hit-rate mono">${s.hitRatePct}%</div>
                  <div class="bt-expected">${escapeHtml(t('accPredAvg'))}: ${s.expectedPct}%</div>
                </div>
              `;
            })
            .join('')}
        </div>
      </div>
    `
    : '';

  return `<div style="display:flex;flex-direction:column;gap:14px;">${trendCards}${backtestCard}</div>`;
}

function renderCompetitionDetail() {
  const cp = state.competitionPage;
  const container = document.getElementById('competitions-container');
  if (!cp || !container) return;

  const leagueObj = findLeague(cp.leagueId) || cp.data?.leagueMeta;
  const displayName = leagueObj ? getLeagueDisplayName(leagueObj) : cp.leagueId;
  const flag = leagueObj?.flag || '⚽';
  const country = getCountryDisplayName(leagueObj?.country || '');
  const shortName = leagueObj?.shortName || '';
  const accent = leagueObj?.accent || '#10b981';

  const switcherHtml = `
    <select id="comp-switcher" class="comp-switcher-select" aria-label="${escapeHtml(t('compSwitchPlaceholder'))}">
      ${state.allLeagues
        .map(
          (l) =>
            `<option value="${l.id}" ${l.id === cp.leagueId ? 'selected' : ''}>${l.flag} ${escapeHtml(getLeagueDisplayName(l))}</option>`,
        )
        .join('')}
    </select>
  `;

  const breadcrumbHtml = `
    <div class="mp-breadcrumb-bar">
      <div class="mp-breadcrumb-left">
        <button type="button" class="mp-back-btn" id="comp-back-btn">${escapeHtml(t('compBackToAll'))}</button>
        <span class="mp-crumb">
          ⚽ ${escapeHtml(t('footballCrumb'))} &rsaquo; ${escapeHtml(t('compCrumb'))} &rsaquo; ${flag} ${escapeHtml(displayName)}
        </span>
      </div>
      <div class="comp-breadcrumb-actions">
        ${switcherHtml}
        ${
          leagueObj?.fixturesUrl
            ? `<a class="btn" href="${leagueObj.fixturesUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(t('openFlashscore'))}</a>`
            : ''
        }
      </div>
    </div>
  `;

  if (!cp.data) {
    container.innerHTML = `
      ${breadcrumbHtml}
      <div class="mp-card"><div class="loading-box">${escapeHtml(t('compLoading'))}</div></div>
    `;
    return;
  }

  if (cp.error) {
    container.innerHTML = `
      ${breadcrumbHtml}
      <div class="mp-card"><div class="empty-hint text-rose">${escapeHtml(t('compLoadError', { msg: cp.error }))}</div></div>
    `;
    return;
  }

  const allUpcoming = cp.data.fixtures || [];
  const standings = cp.data.standings || [];
  const leagueMeta = cp.data.leagueMeta;
  const avgGoals = leagueMeta
    ? ((leagueMeta.leagueAvgHomeGoals || 0) + (leagueMeta.leagueAvgAwayGoals || 0)).toFixed(2)
    : null;

  const tabs = [
    { id: 'matches', label: `${t('compTabNextMatches')} (${allUpcoming.length})` },
    { id: 'standings', label: t('compTabStandings') },
    { id: 'trends', label: t('compTabTrends') },
  ];

  const windowOptions = [
    { id: 'all', label: t('compWindowAll') },
    { id: '7', label: t('compWindow7d') },
    { id: '2', label: t('compWindow2d') },
    { id: '0', label: t('compWindow0d') },
  ];

  let tabBody = '';
  if (cp.tab === 'standings') {
    tabBody = standings.length
      ? renderSingleStandingsTable({
          title: t('mpStandingsTitle', { name: displayName }),
          leagueMeta,
          standings,
          fx: null,
        })
      : `<div class="mp-card"><div class="empty-hint">${escapeHtml(t('mpNoStandings'))}</div></div>`;
  } else if (cp.tab === 'trends') {
    tabBody = renderTrendsAndBacktestBlock(leagueMeta?.trends, cp.data.backtest);
  } else {
    tabBody = `
      <div class="card">
        <div class="comp-matches-toolbar">
          <div class="segmented" id="comp-window-filter">
            ${windowOptions
              .map(
                (w) => `
                  <button type="button" class="${cp.days === w.id ? 'active' : ''}" data-comp-days="${w.id}">
                    ${escapeHtml(w.label)}
                  </button>
                `,
              )
              .join('')}
          </div>
          <input
            id="comp-match-search"
            type="search"
            class="search-input"
            value="${escapeHtml(cp.search)}"
            placeholder="${escapeHtml(t('compMatchSearchPlaceholder'))}"
          />
        </div>
        <div id="comp-matches-list" class="comp-matches-list"></div>
      </div>
    `;
  }

  container.innerHTML = `
    ${breadcrumbHtml}
    <div class="comp-hero-card" style="--comp-accent:${escapeHtml(accent)}">
      <div class="comp-hero-top">
        <div class="comp-hero-identity">
          <div class="comp-hero-flag">${flag}</div>
          <div>
            <div class="comp-hero-badges">
              ${shortName ? `<span class="comp-short mono">${escapeHtml(shortName)}</span>` : ''}
              ${country ? `<span class="comp-country-tag">${escapeHtml(country)}</span>` : ''}
            </div>
            <h1 class="comp-hero-title">${escapeHtml(displayName)}</h1>
          </div>
        </div>
        <div class="comp-hero-stats">
          <div class="comp-stat-pill">
            <span class="mono">${allUpcoming.length}</span>
            <span>${escapeHtml(t('compTotalUpcoming', { count: allUpcoming.length }).replace(String(allUpcoming.length), '').trim())}</span>
          </div>
          ${
            leagueMeta?.matchCount
              ? `<div class="comp-stat-pill"><span class="mono">${avgGoals}</span><span>${escapeHtml(t('compAvgGoals', { avg: avgGoals }).replace(avgGoals, '').trim())}</span></div>`
              : ''
          }
        </div>
      </div>

      <div class="mp-tabs">
        ${tabs
          .map(
            (tb) => `
              <button type="button" class="mp-tab-btn ${cp.tab === tb.id ? 'active' : ''}" data-comp-tab="${tb.id}">
                ${escapeHtml(tb.label)}
              </button>
            `,
          )
          .join('')}
      </div>
    </div>

    ${tabBody}
  `;

  if (cp.tab === 'matches') {
    renderCompetitionMatchesList();
  }
}

function renderCompetitionsView() {
  if (state.competitionPage) {
    renderCompetitionDetail();
  } else {
    renderCompetitionDirectory();
  }
}

function openCompetitionsDirectory(pushHash = true) {
  state.matchPage = null;
  state.activeView = 'competitions';
  state.competitionPage = null;
  state.returnToCompetitionId = null;

  if (pushHash && window.location.hash !== '#competitions') {
    window.history.pushState(null, '', '#competitions');
  }

  syncMainViews();
  renderCompetitionsView();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function openCompetitionPage(leagueId, pushHash = true, forceRefresh = false) {
  state.matchPage = null;
  state.teamPage = null;
  state.activeView = 'competitions';
  const prev = state.competitionPage?.leagueId === leagueId ? state.competitionPage : null;
  state.competitionPage = {
    leagueId,
    data: forceRefresh ? null : prev?.data || null,
    error: null,
    tab: prev?.tab || 'matches',
    days: prev?.days || 'all',
    search: prev?.search || '',
  };

  if (pushHash) {
    const newHash = `#competition=${encodeURIComponent(leagueId)}`;
    if (window.location.hash !== newHash) {
      window.history.pushState(null, '', newHash);
    }
  }

  syncMainViews();
  renderCompetitionsView();
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (!forceRefresh && state.competitionPage.data) {
    return;
  }

  try {
    const url = `/api/fixtures?league=${encodeURIComponent(leagueId)}&days=all${forceRefresh ? '&refresh=1' : ''}`;
    const data = await fetchJson(url);
    if (!state.competitionPage || state.competitionPage.leagueId !== leagueId) return;
    state.competitionPage.data = data;
    renderCompetitionsView();
  } catch (err) {
    if (!state.competitionPage || state.competitionPage.leagueId !== leagueId) return;
    state.competitionPage.error = err.message;
    state.competitionPage.data = {};
    renderCompetitionsView();
  }
}

/* Accuracy / Model Backtest View */
function renderAccuracyView() {
  const container = document.getElementById('accuracy-container');
  if (!container) return;

  const acc = state.accuracy;
  if (acc.loading && !acc.data) {
    container.innerHTML = `<div class="card"><div class="loading-box">${escapeHtml(t('accLoading'))}</div></div>`;
    return;
  }

  if (acc.error) {
    container.innerHTML = `<div class="card"><div class="empty-hint text-rose">${escapeHtml(t('accError', { msg: acc.error }))}</div></div>`;
    return;
  }

  if (!acc.data) return;
  const { summary, leagues } = acc.data;
  const riskOrder = ['low', 'medium', 'high', 'very_high'];

  container.innerHTML = `
    <section class="card">
      <div class="section-header-row">
        <div>
          <h1>${escapeHtml(t('accTitle'))}</h1>
          <p class="muted">${escapeHtml(t('accSub'))}</p>
        </div>
        <span class="comp-active-pill">${escapeHtml(t('accEvaluated', { count: summary.evaluatedMatches }))}</span>
      </div>

      <div class="backtest-risk-grid" style="margin-top:16px;">
        ${riskOrder
          .map((rId) => {
            const s = summary.byRisk?.[rId];
            if (!s) return '';
            return `
              <div class="bt-risk-card">
                <div class="bt-risk-head">
                  <span class="pick-badge ${rId}">${escapeHtml(getRiskLabel(rId))}</span>
                  <span class="mono muted" style="font-size:11px;">${s.won}/${s.settled}</span>
                </div>
                <div class="bt-hit-rate mono">${s.hitRatePct}%</div>
                <div class="bt-expected">${escapeHtml(t('accPredAvg'))}: ${s.expectedPct}%</div>
              </div>
            `;
          })
          .join('')}
      </div>
    </section>

    <section class="card">
      <h2 style="margin:0 0 12px;font-size:16px;">${escapeHtml(t('accCalibrationTitle'))}</h2>
      <div class="calibration-grid">
        ${(summary.calibration || [])
          .map(
            (b) => `
          <div class="cal-card">
            <div class="cal-range mono">${escapeHtml(b.label)}</div>
            <div class="cal-bars">
              <div class="cal-row">
                <span>${escapeHtml(t('accPredAvg'))}</span>
                <strong class="mono text-sky">${b.expectedPct}%</strong>
              </div>
              <div class="cal-bar-track"><div class="cal-bar-pred" style="width:${Math.min(100, b.expectedPct)}%"></div></div>
              <div class="cal-row">
                <span>${escapeHtml(t('accActualHit'))}</span>
                <strong class="mono text-emerald">${b.actualPct}%</strong>
              </div>
              <div class="cal-bar-track"><div class="cal-bar-actual" style="width:${Math.min(100, b.actualPct)}%"></div></div>
            </div>
            <div class="cal-count mono muted">${b.won}/${b.count}</div>
          </div>
        `,
          )
          .join('')}
      </div>
    </section>

    <section class="card">
      <h2 style="margin:0 0 12px;font-size:16px;">${escapeHtml(t('accByLeagueTitle'))}</h2>
      <div style="overflow-x:auto;">
        <table class="data-table">
          <thead>
            <tr>
              <th>${escapeHtml(t('accLeagueCol'))}</th>
              <th class="num">${escapeHtml(t('accTrendAvgGoals'))}</th>
              <th class="num">${escapeHtml(t('accTrendO25'))}</th>
              <th class="num">${escapeHtml(t('accTrendBtts'))}</th>
              <th class="num">${escapeHtml(t('riskLow'))}</th>
              <th class="num">${escapeHtml(t('riskMedium'))}</th>
              <th class="num">${escapeHtml(t('riskHigh'))}</th>
              <th class="num">${escapeHtml(t('accEvaluated', { count: '' }).trim())}</th>
            </tr>
          </thead>
          <tbody>
            ${(leagues || [])
              .map((item) => {
                const l = item.league;
                const bt = item.backtest;
                const tr = item.trends;
                return `
                  <tr class="clickable-row" data-open-competition="${escapeHtml(l.id)}">
                    <td>
                      <div class="team-inline">
                        <span>${l.flag}</span>
                        <strong>${escapeHtml(getLeagueDisplayName(l))}</strong>
                      </div>
                    </td>
                    <td class="num">${tr.avgGoals}</td>
                    <td class="num">${tr.over25Pct}%</td>
                    <td class="num">${tr.bttsPct}%</td>
                    <td class="num text-emerald"><strong>${bt.byRisk?.low?.hitRatePct ?? 0}%</strong></td>
                    <td class="num text-sky"><strong>${bt.byRisk?.medium?.hitRatePct ?? 0}%</strong></td>
                    <td class="num text-amber"><strong>${bt.byRisk?.high?.hitRatePct ?? 0}%</strong></td>
                    <td class="num">${bt.evaluatedMatches}</td>
                  </tr>
                `;
              })
              .join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

async function openAccuracyView(pushHash = true, forceRefresh = false) {
  state.matchPage = null;
  state.teamPage = null;
  state.activeView = 'accuracy';
  if (pushHash && window.location.hash !== '#accuracy') {
    window.history.pushState(null, '', '#accuracy');
  }
  syncMainViews();
  renderAccuracyView();
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (!forceRefresh && state.accuracy.data) return;

  state.accuracy.loading = true;
  state.accuracy.error = null;
  renderAccuracyView();

  try {
    const data = await fetchJson(`/api/backtest${forceRefresh ? '?refresh=1' : ''}`);
    state.accuracy.data = data;
    state.accuracy.loading = false;
    renderAccuracyView();
  } catch (err) {
    state.accuracy.loading = false;
    state.accuracy.error = err.message;
    renderAccuracyView();
  }
}

/* Team Profile Page */
function renderTeamPage() {
  const tp = state.teamPage;
  const container = document.getElementById('team-page-container');
  if (!tp || !container) return;

  const backBar = `
    <div class="mp-breadcrumb-bar">
      <div class="mp-breadcrumb-left">
        <button type="button" class="mp-back-btn" id="team-back-btn">${escapeHtml(t('teamBackBtn'))}</button>
        ${
          tp.data?.leagueMeta
            ? `<span class="mp-crumb">⚽ ${escapeHtml(t('footballCrumb'))} &rsaquo; <button type="button" class="mp-crumb-link" data-open-competition="${escapeHtml(tp.data.leagueMeta.id)}">${escapeHtml(getLeagueDisplayName(tp.data.leagueMeta))}</button></span>`
            : ''
        }
      </div>
    </div>
  `;

  if (!tp.data) {
    container.innerHTML = `${backBar}<div class="mp-card"><div class="loading-box">${escapeHtml(t('teamLoading'))}</div></div>`;
    return;
  }

  if (tp.error) {
    container.innerHTML = `${backBar}<div class="mp-card"><div class="empty-hint text-rose">${escapeHtml(t('teamError', { msg: tp.error }))}</div></div>`;
    return;
  }

  const { team, leagueMeta, htStats, recentMatches, upcomingFixtures } = tp.data;
  const displayLeague = leagueMeta ? getLeagueDisplayName(leagueMeta) : '';
  const attPct = Math.round((team.ratings.attOverall || 1) * 100);
  const defPct = Math.round((team.ratings.defOverall || 1) * 100);

  container.innerHTML = `
    ${backBar}
    <div class="comp-hero-card" style="--comp-accent:${escapeHtml(leagueMeta?.accent || '#10b981')}">
      <div class="comp-hero-top">
        <div class="comp-hero-identity">
          <div class="mp-team-logo-wrap" style="width:58px;height:58px;">
            ${team.logo ? `<img src="${team.logo}" alt="${escapeHtml(team.name)}" />` : '<span>⚽</span>'}
          </div>
          <div>
            <div class="comp-hero-badges">
              ${team.rank ? `<span class="comp-active-pill">${escapeHtml(t('teamRankLabel', { rank: team.rank }))}</span>` : ''}
              ${displayLeague ? `<span class="comp-country-tag">${leagueMeta.flag} ${escapeHtml(displayLeague)}</span>` : ''}
            </div>
            <h1 class="comp-hero-title">${escapeHtml(team.name)}</h1>
            <div style="margin-top:6px;">${renderFormDots(team.form)}</div>
          </div>
        </div>
        <div class="comp-hero-stats">
          <div class="comp-stat-pill"><span class="mono">${team.overall.points}</span><span>${escapeHtml(t('thPts'))}</span></div>
          <div class="comp-stat-pill"><span class="mono">${team.overall.ppg.toFixed(2)}</span><span>${escapeHtml(t('thPpg'))}</span></div>
          <div class="comp-stat-pill"><span class="mono">${team.overall.over25Pct}%</span><span>${escapeHtml(t('thO25'))}</span></div>
          <div class="comp-stat-pill"><span class="mono">${team.overall.bttsPct}%</span><span>${escapeHtml(t('thBtts'))}</span></div>
        </div>
      </div>
    </div>

    <div class="modal-grid">
      <div class="mp-card">
        <div class="mp-card-header"><h3>${escapeHtml(t('venueSplitsTitle'))}</h3></div>
        <div class="team-ratings-list">
          <div class="team-rating-row">
            <span>${escapeHtml(t('teamAttRating'))}</span>
            <strong class="mono text-emerald">${attPct}%</strong>
          </div>
          <div class="team-rating-row">
            <span>${escapeHtml(t('teamDefRating'))}</span>
            <strong class="mono text-sky">${defPct}%</strong>
          </div>
          <div class="team-rating-row">
            <span>${escapeHtml(t('homeTag'))} ${escapeHtml(t('thPpg'))} / ${escapeHtml(t('awayTag'))} ${escapeHtml(t('thPpg'))}</span>
            <strong class="mono">${team.home.ppg.toFixed(2)} / ${team.away.ppg.toFixed(2)}</strong>
          </div>
          <div class="team-rating-row">
            <span>${escapeHtml(t('statGoalsForAgst'))}</span>
            <strong class="mono">${team.overall.avgGf} / ${team.overall.avgGa}</strong>
          </div>
        </div>
      </div>

      <div class="mp-card">
        <div class="mp-card-header"><h3>${escapeHtml(t('teamHtTitle'))}</h3></div>
        <div class="trends-stats-grid" style="grid-template-columns:repeat(2,1fr);">
          <div class="trend-stat-box"><span>${escapeHtml(t('teamHtScored'))}</span><strong class="text-emerald">${htStats.htScoredPct}%</strong></div>
          <div class="trend-stat-box"><span>${escapeHtml(t('teamHtConceded'))}</span><strong class="text-rose">${htStats.htConcededPct}%</strong></div>
          <div class="trend-stat-box"><span>${escapeHtml(t('teamHtLeading'))}</span><strong>${htStats.htLeadingPct}%</strong></div>
          <div class="trend-stat-box"><span>${escapeHtml(t('teamHtDraw'))}</span><strong>${htStats.htDrawPct}%</strong></div>
        </div>
      </div>
    </div>

    <div class="mp-card">
      <div class="mp-card-header"><h3>${escapeHtml(t('teamUpcomingTitle'))} (${upcomingFixtures.length})</h3></div>
      ${
        upcomingFixtures.length > 0
          ? `<div class="compact-fixtures-list">${upcomingFixtures.map((fx) => renderFixtureRow(fx)).join('')}</div>`
          : `<div class="empty-hint">${escapeHtml(t('teamNoUpcoming'))}</div>`
      }
    </div>

    ${renderRecentMatchesBlock(
      t('teamRecentTitle'),
      (recentMatches || []).map((m) => {
        const isHome = m.home.id === team.id;
        const gf = isHome ? m.score.home : m.score.away;
        const ga = isHome ? m.score.away : m.score.home;
        return {
          kickoffTs: m.kickoffTs,
          competition: m.leagueName,
          leagueShort: m.leagueShort,
          homeName: m.home.name,
          awayName: m.away.name,
          homeLogo: m.home.logo,
          awayLogo: m.away.logo,
          homeGoals: m.score.home,
          awayGoals: m.score.away,
          result: gf > ga ? 'W' : gf === ga ? 'D' : 'L',
        };
      }),
      team.name,
    )}
  `;
}

async function openTeamPage(teamId, leagueId = '', pushHash = true) {
  if (pushHash) {
    state.returnContext = state.matchPage
      ? { type: 'match', eventId: state.matchPage.eventId, leagueId: state.matchPage.leagueId }
      : state.activeView === 'competitions'
        ? { type: 'competitions', leagueId: state.competitionPage?.leagueId || null }
        : { type: state.activeView };
  }
  state.matchPage = null;
  state.teamPage = { teamId, leagueId, data: null, error: null };

  if (pushHash) {
    const newHash = `#team=${encodeURIComponent(teamId)}${leagueId ? `&league=${encodeURIComponent(leagueId)}` : ''}`;
    if (window.location.hash !== newHash) {
      window.history.pushState(null, '', newHash);
    }
  }

  syncMainViews();
  renderTeamPage();
  window.scrollTo({ top: 0, behavior: 'smooth' });

  try {
    const data = await fetchJson(
      `/api/team/${encodeURIComponent(teamId)}${leagueId ? `?leagueId=${encodeURIComponent(leagueId)}` : ''}`,
    );
    if (!state.teamPage || state.teamPage.teamId !== teamId) return;
    state.teamPage.data = data;
    renderTeamPage();
  } catch (err) {
    if (!state.teamPage || state.teamPage.teamId !== teamId) return;
    state.teamPage.error = err.message;
    state.teamPage.data = {};
    renderTeamPage();
  }
}

function closeTeamPage(updateHash = true) {
  if (!state.teamPage) return;
  state.teamPage = null;
  const ctx = state.returnContext;
  state.returnContext = null;
  if (ctx?.type === 'match') {
    openMatchPage(ctx.eventId, ctx.leagueId, updateHash);
    return;
  }
  if (ctx?.type === 'competitions') {
    if (ctx.leagueId) openCompetitionPage(ctx.leagueId, updateHash);
    else openCompetitionsDirectory(updateHash);
    return;
  }
  if (ctx?.type === 'accuracy') {
    openAccuracyView(updateHash);
    return;
  }
  if (updateHash && window.location.hash.startsWith('#team=')) {
    window.history.pushState(null, '', window.location.pathname + window.location.search);
  }
  syncMainViews();
}

/* Match Page */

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
    <div class="mp-card">
      <div class="mp-card-header">
        <div>
          <h3>${escapeHtml(title)}</h3>
          <p class="muted" style="font-size:12px;">
            ${escapeHtml(t('standingsSub', { count: leagueMeta?.matchCount || 0, avg: avgGoals }))}
          </p>
        </div>
        ${
          fx
            ? `
        <div class="standings-legend">
          <span><span class="legend-dot" style="background:var(--emerald);"></span>${escapeHtml(fx.home.shortName)}</span>
          <span><span class="legend-dot" style="background:var(--sky);"></span>${escapeHtml(fx.away.shortName)}</span>
        </div>`
            : ''
        }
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
                const isHome = fx && (row.id === fx.home.id || row.name === fx.home.name);
                const isAway = fx && (row.id === fx.away.id || row.name === fx.away.name);
                const rowClass = isHome ? 'standings-row-home' : isAway ? 'standings-row-away' : '';
                return `
                  <tr class="${rowClass}">
                    <td class="mono">${row.rank}</td>
                    <td>
                      <button type="button" class="team-link-btn" data-open-team="${escapeHtml(row.id)}" data-team-league="${escapeHtml(leagueMeta?.id || '')}">
                        ${row.logo ? `<img class="team-logo" src="${row.logo}" alt="" />` : ''}
                        <strong>${escapeHtml(row.name)}</strong>
                      </button>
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

function renderMatchModelSection(fx) {
  const pred = fx.prediction;
  const hSum = pred.homeSummary;
  const aSum = pred.awaySummary;
  const p = pred.probs;

  const marketRows = [
    ['1x2:1', p['1']],
    ['1x2:X', p.X],
    ['1x2:2', p['2']],
    ['dc:1X', p['1X']],
    ['dc:X2', p.X2],
    ['dnb:1', p.dnb1],
    ['dnb:2', p.dnb2],
    ['ou:over15', p.over15],
    ['ou:over25', p.over25],
    ['ou:under25', p.under25],
    ['ou:under35', p.under35],
    ['btts:yes', p.bttsYes],
    ['btts:no', p.bttsNo],
  ];

  return `
    <div style="display:flex;flex-direction:column;gap:14px;">
      <div class="modal-grid">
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
            <div class="prob-seg-1" style="width:${(p['1'] * 100).toFixed(1)}%"></div>
            <div class="prob-seg-x" style="width:${(p.X * 100).toFixed(1)}%"></div>
            <div class="prob-seg-2" style="width:${(p['2'] * 100).toFixed(1)}%"></div>
          </div>
          <div class="prob-labels" style="font-size:11px;">
            <span>1: ${(p['1'] * 100).toFixed(1)}%</span>
            <span>X: ${(p.X * 100).toFixed(1)}%</span>
            <span>2: ${(p['2'] * 100).toFixed(1)}%</span>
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
        <div class="mp-card-header"><h3>${escapeHtml(t('probBreakdownTitle'))}</h3></div>
        <div class="market-breakdown-grid">
          ${marketRows
            .map(([key, prob]) => {
              const pct = (prob * 100).toFixed(1);
              const fair = formatFairOdd(prob);
              const inSlip = isPickInSlip(fx.eventId, key);
              return `
                <div class="market-prob-card">
                  <div class="market-prob-left">
                    <span>${escapeHtml(translateSelection(key, fx, key))}</span>
                    <div class="market-prob-nums">
                      <strong class="mono text-emerald">${pct}%</strong>
                      <span class="mono text-amber">@${fair}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    class="btn btn-sm ${inSlip ? 'btn-primary' : ''}"
                    data-add-market-slip="${escapeHtml(key)}"
                    data-market-prob="${prob}"
                  >
                    ${escapeHtml(inSlip ? '✓' : '+')}
                  </button>
                </div>
              `;
            })
            .join('')}
        </div>
      </div>
    </div>
  `;
}

function renderMatchPage() {
  const mp = state.matchPage;
  const container = document.getElementById('match-page-container');
  if (!mp || !container) return;

  const backLabel = state.returnToCompetitionId ? t('backToCompetition') : t('backToFixtures');

  if (!mp.data) {
    container.innerHTML = `
      <div class="mp-breadcrumb-bar">
        <div class="mp-breadcrumb-left">
          <button type="button" class="mp-back-btn" id="mp-back-btn">${escapeHtml(backLabel)}</button>
        </div>
      </div>
      <div class="mp-card"><div class="loading-box">${escapeHtml(t('mpLoading'))}</div></div>
    `;
    return;
  }

  if (mp.error) {
    container.innerHTML = `
      <div class="mp-breadcrumb-bar">
        <div class="mp-breadcrumb-left">
          <button type="button" class="mp-back-btn" id="mp-back-btn">${escapeHtml(backLabel)}</button>
        </div>
      </div>
      <div class="mp-card"><div class="empty-hint text-rose">${escapeHtml(t('mpLoadError', { msg: mp.error }))}</div></div>
    `;
    return;
  }

  const data = mp.data;
  const fx =
    data.fixture ||
    state.fixtures.find((f) => f.eventId === mp.eventId) ||
    state.competitionPage?.data?.fixtures?.find((f) => f.eventId === mp.eventId);
  if (!fx) {
    container.innerHTML = `
      <div class="mp-breadcrumb-bar">
        <div class="mp-breadcrumb-left">
          <button type="button" class="mp-back-btn" id="mp-back-btn">${escapeHtml(backLabel)}</button>
        </div>
      </div>
      <div class="mp-card"><div class="empty-hint">${escapeHtml(t('mpUnavailable'))}</div></div>
    `;
    return;
  }

  const leagueObj = findLeague(fx.leagueId);
  const displayLeague = leagueObj ? getLeagueDisplayName(leagueObj) : fx.leagueName;
  const pred = fx.prediction;
  const homeRank = pred.homeSummary?.rank;
  const awayRank = pred.awaySummary?.rank;

  const tabs = [
    { id: 'overview', label: t('mpTabOverview') },
    { id: 'h2h', label: t('mpTabH2H') },
    { id: 'standings', label: t('mpTabStandings') },
    { id: 'model', label: t('mpTabModel') },
  ];

  let tabBody = '';
  if (mp.tab === 'h2h') {
    tabBody = renderMatchH2HSection(fx, data.h2h);
  } else if (mp.tab === 'standings') {
    tabBody = renderMatchStandingsSection(fx, data);
  } else if (mp.tab === 'model') {
    tabBody = renderMatchModelSection(fx);
  } else {
    tabBody = `
      ${renderMatchH2HSection(fx, data.h2h)}
      ${renderMatchStandingsSection(fx, data)}
      ${renderMatchModelSection(fx)}
    `;
  }

  container.innerHTML = `
    <div class="mp-breadcrumb-bar">
      <div class="mp-breadcrumb-left">
        <button type="button" class="mp-back-btn" id="mp-back-btn">${escapeHtml(backLabel)}</button>
        <span class="mp-crumb">
          ⚽ ${escapeHtml(t('footballCrumb'))} &rsaquo; ${fx.leagueFlag} ${escapeHtml(getCountryDisplayName(fx.country || ''))} &rsaquo; <button type="button" class="mp-crumb-link" data-open-competition="${escapeHtml(fx.leagueId)}">${escapeHtml(displayLeague)}</button>${fx.round ? ` - ${escapeHtml(formatRoundLabel(fx.round))}` : ''}
        </span>
      </div>
      <a class="btn" href="${fx.flashscoreMatchUrl}" target="_blank" rel="noopener noreferrer">
        ${escapeHtml(t('openFlashscore'))}
      </a>
    </div>

    <div class="mp-hero-card">
      <div class="mp-hero-grid">
        <button type="button" class="mp-team-box mp-team-btn" data-open-team="${escapeHtml(fx.home.id)}" data-team-league="${escapeHtml(fx.leagueId)}">
          <div class="mp-team-logo-wrap">
            ${fx.home.logo ? `<img src="${fx.home.logo}" alt="${escapeHtml(fx.home.name)}" />` : '<span>⚽</span>'}
          </div>
          <div class="mp-team-name">${escapeHtml(fx.home.name)}</div>
          ${homeRank ? `<span class="mp-team-rank">${escapeHtml(t('mpRankBadge', { rank: homeRank }))}</span>` : ''}
        </button>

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

        <button type="button" class="mp-team-box mp-team-btn" data-open-team="${escapeHtml(fx.away.id)}" data-team-league="${escapeHtml(fx.leagueId)}">
          <div class="mp-team-logo-wrap">
            ${fx.away.logo ? `<img src="${fx.away.logo}" alt="${escapeHtml(fx.away.name)}" />` : '<span>⚽</span>'}
          </div>
          <div class="mp-team-name">${escapeHtml(fx.away.name)}</div>
          ${awayRank ? `<span class="mp-team-rank">${escapeHtml(t('mpRankBadge', { rank: awayRank }))}</span>` : ''}
        </button>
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
  if (pushHash) {
    state.returnToTeam = state.teamPage
      ? { teamId: state.teamPage.teamId, leagueId: state.teamPage.leagueId }
      : null;
    state.returnToCompetitionId =
      !state.returnToTeam && state.activeView === 'competitions'
        ? state.competitionPage?.leagueId || '__dir__'
        : null;
  }
  state.teamPage = null;

  state.matchPage = {
    eventId,
    leagueId: leagueId || getLeagueQueryParam(),
    data: null,
    error: null,
    tab: 'overview',
    h2hMode: 'overall',
  };

  if (pushHash) {
    const newHash = `#match=${encodeURIComponent(eventId)}&league=${encodeURIComponent(state.matchPage.leagueId)}`;
    if (window.location.hash !== newHash) {
      window.history.pushState(null, '', newHash);
    }
  }

  syncMainViews();
  renderMatchPage();
  window.scrollTo({ top: 0, behavior: 'smooth' });

  try {
    const data = await fetchJson(
      `/api/match/${encodeURIComponent(eventId)}?leagueId=${encodeURIComponent(state.matchPage.leagueId)}`,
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
  const returnTeam = state.returnToTeam;
  const returnCompId = state.returnToCompetitionId;
  state.matchPage = null;

  if (returnTeam) {
    state.returnToTeam = null;
    openTeamPage(returnTeam.teamId, returnTeam.leagueId, updateHash);
    return;
  }

  if (returnCompId) {
    state.returnToCompetitionId = null;
    if (returnCompId === '__dir__') {
      openCompetitionsDirectory(updateHash);
    } else {
      openCompetitionPage(returnCompId, updateHash);
    }
    return;
  }

  if (updateHash && window.location.hash.startsWith('#match=')) {
    window.history.pushState(null, '', window.location.pathname + window.location.search);
  }
  syncMainViews();
}

/* Custom Bet Slip & Saved Slips */
function openSlipDrawer(tab = 'active') {
  state.slipTab = tab;
  state.slipDrawerOpen = true;
  renderSlipDrawer();
}

function closeSlipDrawer() {
  state.slipDrawerOpen = false;
  renderSlipDrawer();
}

function togglePickInSlip(leg) {
  const existingIdx = state.slip.findIndex(
    (s) => s.eventId === leg.eventId && s.key === leg.key,
  );
  if (existingIdx >= 0) {
    state.slip.splice(existingIdx, 1);
  } else {
    // Replace any other market on the same match to prevent conflicting parlay legs
    state.slip = state.slip.filter((s) => s.eventId !== leg.eventId);
    state.slip.push({
      eventId: leg.eventId,
      leagueId: leg.leagueId,
      key: leg.key,
      label: leg.label || leg.key,
      prob: leg.prob,
      probPct: Number((leg.prob * 100).toFixed(1)),
      home: { name: leg.home.name, shortName: leg.home.shortName, logo: leg.home.logo || null },
      away: { name: leg.away.name, shortName: leg.away.shortName, logo: leg.away.logo || null },
      kickoffTs: leg.kickoffTs,
      bookieOdd: '',
    });
  }
  persistSlip();
  if (state.slipDrawerOpen) renderSlipDrawer();
  renderAccumulator();
  if (state.matchPage) renderMatchPage();
}

function saveLegsToSavedSlips(legs, defaultLabel = null) {
  if (!legs || legs.length === 0) return;
  const combinedProb = legs.reduce((a, b) => a * b.prob, 1);
  const entry = {
    id: `slip_${Date.now()}`,
    name: defaultLabel || t('slipDefaultName', { count: legs.length }),
    createdAt: Date.now(),
    combinedProbPct: Number((combinedProb * 100).toFixed(2)),
    legs: legs.map((l) => ({
      eventId: l.eventId,
      leagueId: l.leagueId,
      key: l.key,
      label: l.label || l.key,
      prob: l.prob,
      probPct: Number((l.prob * 100).toFixed(1)),
      home: { name: l.home.name, shortName: l.home.shortName },
      away: { name: l.away.name, shortName: l.away.shortName },
      kickoffTs: l.kickoffTs,
      status: 'pending',
      score: null,
    })),
  };
  state.savedSlips.unshift(entry);
  persistSavedSlips();
  state.slipToast = t('slipSavedMsg');
  setTimeout(() => {
    state.slipToast = '';
    if (state.slipDrawerOpen) renderSlipDrawer();
  }, 2000);
}

async function checkSavedSlipsResults() {
  if (state.savedSlips.length === 0 || state.slipChecking) return;
  state.slipChecking = true;
  renderSlipDrawer();

  try {
    const itemTokens = [];
    for (const slip of state.savedSlips) {
      for (const leg of slip.legs) {
        if (leg.eventId && leg.leagueId) {
          itemTokens.push(
            `${encodeURIComponent(leg.eventId)}:${encodeURIComponent(leg.leagueId)}:${encodeURIComponent(leg.key)}`,
          );
        }
      }
    }
    if (itemTokens.length > 0) {
      const data = await fetchJson(`/api/check-results?items=${itemTokens.join(',')}`);
      const resMap = new Map();
      for (const r of data.results || []) {
        resMap.set(`${r.eventId}:${r.key}`, r);
      }
      for (const slip of state.savedSlips) {
        for (const leg of slip.legs) {
          const hit = resMap.get(`${leg.eventId}:${leg.key}`);
          if (hit) {
            leg.status = hit.status;
            leg.score = hit.score;
          }
        }
      }
      persistSavedSlips();
    }
  } catch {
    // Keep existing statuses on error
  } finally {
    state.slipChecking = false;
    if (state.slipDrawerOpen) renderSlipDrawer();
  }
}

function renderSlipEvHtml() {
  if (state.slip.length === 0) return '';
  const combinedProb = state.slip.reduce((a, b) => a * b.prob, 1);
  const legOddsComplete = state.slip.every((l) => Number(l.bookieOdd) > 1);
  const effectiveOdd = legOddsComplete
    ? state.slip.reduce((acc, l) => acc * Number(l.bookieOdd), 1)
    : Number(state.slipBookieOdd);
  const evMetrics = computeEvMetrics(combinedProb, effectiveOdd, state.slipStake);
  if (!evMetrics) return '';
  return `
    <div class="slip-ev-results">
      <div class="slip-summary-row">
        <span>${escapeHtml(t('slipEvLabel'))}</span>
        <strong class="mono ${evMetrics.isPositive ? 'text-emerald' : 'text-rose'}">${evMetrics.evPct > 0 ? '+' : ''}${evMetrics.evPct}%</strong>
      </div>
      <div class="slip-summary-row">
        <span>${escapeHtml(t('slipKellyLabel'))}</span>
        <strong class="mono text-sky">${evMetrics.quarterKellyPct}%</strong>
      </div>
      <div class="slip-summary-row">
        <span>${escapeHtml(t('slipPotentialReturn'))}</span>
        <strong class="mono">€${evMetrics.potentialReturn}</strong>
      </div>
    </div>
  `;
}

function updateSlipEvSection() {
  const wrap = document.getElementById('slip-ev-results-wrap');
  if (wrap) wrap.innerHTML = renderSlipEvHtml();
  const totalInput = document.getElementById('slip-total-odd-input');
  if (totalInput && state.slip.length > 0) {
    const legOddsComplete = state.slip.every((l) => Number(l.bookieOdd) > 1);
    totalInput.disabled = legOddsComplete;
    if (legOddsComplete) {
      const prod = state.slip.reduce((acc, l) => acc * Number(l.bookieOdd), 1);
      totalInput.value = prod.toFixed(2);
    }
  }
}

function renderSlipDrawer() {
  const backdrop = document.getElementById('slip-backdrop');
  const drawer = document.getElementById('slip-drawer');
  const content = document.getElementById('slip-drawer-content');
  if (!backdrop || !drawer || !content) return;

  backdrop.classList.toggle('hidden', !state.slipDrawerOpen);
  drawer.classList.toggle('hidden', !state.slipDrawerOpen);
  if (!state.slipDrawerOpen) return;

  const activeTab = state.slipTab === 'saved' ? 'saved' : 'active';
  const combinedProb = state.slip.length ? state.slip.reduce((a, b) => a * b.prob, 1) : 0;
  const combinedPct = combinedProb ? (combinedProb * 100).toFixed(2) : '0.00';
  const fairTotalOdd = formatFairOdd(combinedProb);

  // If user entered per-leg odds on all legs, compute product; otherwise use slipBookieOdd
  const legOddsComplete =
    state.slip.length > 0 && state.slip.every((l) => Number(l.bookieOdd) > 1);
  const effectiveOdd = legOddsComplete
    ? state.slip.reduce((acc, l) => acc * Number(l.bookieOdd), 1)
    : Number(state.slipBookieOdd);
  const evMetrics = state.slip.length > 0 ? computeEvMetrics(combinedProb, effectiveOdd, state.slipStake) : null;

  let bodyHtml = '';
  if (activeTab === 'saved') {
    bodyHtml = `
      <div class="slip-saved-top">
        <button type="button" id="slip-check-results-btn" class="btn btn-primary" ${state.slipChecking || state.savedSlips.length === 0 ? 'disabled' : ''}>
          ${escapeHtml(state.slipChecking ? t('slipChecking') : t('slipCheckResults'))}
        </button>
      </div>
      ${
        state.savedSlips.length === 0
          ? `<div class="empty-hint">${escapeHtml(t('slipNoSaved'))}</div>`
          : state.savedSlips
              .map((slip) => {
                const allWon = slip.legs.every((l) => l.status === 'won' || l.status === 'push');
                const anyLost = slip.legs.some((l) => l.status === 'lost');
                const slipBadge = anyLost
                  ? `<span class="slip-status lost">${escapeHtml(t('slipStatusLost'))}</span>`
                  : allWon
                    ? `<span class="slip-status won">${escapeHtml(t('slipStatusWon'))}</span>`
                    : `<span class="slip-status pending">${escapeHtml(t('slipStatusPending'))}</span>`;
                return `
                  <div class="saved-slip-card">
                    <div class="saved-slip-head">
                      <div>
                        <strong>${escapeHtml(slip.name)}</strong>
                        <div class="muted" style="font-size:11px;">${escapeHtml(formatFullDateTime(slip.createdAt))} · ${slip.combinedProbPct}%</div>
                      </div>
                      ${slipBadge}
                    </div>
                    <div class="saved-slip-legs">
                      ${slip.legs
                        .map((leg) => {
                          const statusKey =
                            leg.status === 'won'
                              ? 'slipStatusWon'
                              : leg.status === 'lost'
                                ? 'slipStatusLost'
                                : leg.status === 'push'
                                  ? 'slipStatusPush'
                                  : 'slipStatusPending';
                          return `
                            <div class="saved-leg-row">
                              <div class="saved-leg-info">
                                <span>${escapeHtml(leg.home.shortName)} vs ${escapeHtml(leg.away.shortName)}</span>
                                <small>${escapeHtml(translateSelection(leg.key, leg, leg.label))}</small>
                              </div>
                              <div class="saved-leg-status">
                                ${leg.score ? `<span class="mono">${leg.score.home}-${leg.score.away}</span>` : ''}
                                <span class="slip-status ${leg.status}">${escapeHtml(t(statusKey))}</span>
                              </div>
                            </div>
                          `;
                        })
                        .join('')}
                    </div>
                    <div class="saved-slip-actions">
                      <button type="button" class="btn btn-sm" data-load-saved-slip="${slip.id}">${escapeHtml(t('slipLoadToDrawer'))}</button>
                      <button type="button" class="btn btn-sm" data-delete-saved-slip="${slip.id}">${escapeHtml(t('slipDelete'))}</button>
                    </div>
                  </div>
                `;
              })
              .join('')
      }
    `;
  } else {
    bodyHtml =
      state.slip.length === 0
        ? `<div class="empty-hint">${escapeHtml(t('slipEmpty'))}</div>`
        : `
          <div class="slip-legs-list">
            ${state.slip
              .map(
                (leg, idx) => `
              <div class="slip-leg-card">
                <div class="slip-leg-top">
                  <button type="button" class="slip-leg-match" data-open-match="${leg.eventId}" data-league="${leg.leagueId}">
                    ${idx + 1}. ${escapeHtml(leg.home.name)} vs ${escapeHtml(leg.away.name)}
                  </button>
                  <button type="button" class="slip-remove-btn" data-remove-slip-leg="${leg.eventId}" aria-label="Remove">✕</button>
                </div>
                <div class="slip-leg-bottom">
                  <div>
                    <span class="pick-badge medium">${escapeHtml(translateSelection(leg.key, leg, leg.label))}</span>
                    <div class="muted mono" style="font-size:11px;margin-top:4px;">${leg.probPct}% · @${formatFairOdd(leg.prob)}</div>
                  </div>
                  <input
                    type="number"
                    step="0.01"
                    min="1.01"
                    class="slip-odd-input mono"
                    data-slip-leg-odd="${leg.eventId}"
                    value="${escapeHtml(leg.bookieOdd || '')}"
                    placeholder="${escapeHtml(t('slipLegOddPlaceholder'))}"
                  />
                </div>
              </div>
            `,
              )
              .join('')}
          </div>

          <div class="slip-calc-box">
            <div class="slip-summary-row">
              <span>${escapeHtml(t('slipCombinedProb'))}</span>
              <strong class="mono text-emerald">${combinedPct}%</strong>
            </div>
            <div class="slip-summary-row">
              <span>${escapeHtml(t('slipFairOdd'))}</span>
              <strong class="mono text-amber">@${fairTotalOdd}</strong>
            </div>
            <div class="slip-inputs-grid">
              <label>
                <span>${escapeHtml(t('slipBookieOddLabel'))}</span>
                <input
                  id="slip-total-odd-input"
                  type="number"
                  step="0.01"
                  min="1.01"
                  class="slip-odd-input mono"
                  value="${escapeHtml(legOddsComplete ? effectiveOdd.toFixed(2) : state.slipBookieOdd)}"
                  ${legOddsComplete ? 'disabled' : ''}
                  placeholder="${escapeHtml(t('slipBookieOddPlaceholder'))}"
                />
              </label>
              <label>
                <span>${escapeHtml(t('slipStakeLabel'))}</span>
                <input
                  id="slip-stake-input"
                  type="number"
                  step="1"
                  min="1"
                  class="slip-odd-input mono"
                  value="${escapeHtml(state.slipStake)}"
                />
              </label>
            </div>
            <div id="slip-ev-results-wrap">${renderSlipEvHtml()}</div>
          </div>

          <div class="slip-drawer-actions">
            <button type="button" id="slip-save-btn" class="btn btn-primary">${escapeHtml(t('slipSave'))}</button>
            <button type="button" id="slip-share-btn" class="btn">${escapeHtml(t('slipShare'))}</button>
            <button type="button" id="slip-copy-btn" class="btn">${escapeHtml(t('slipCopy'))}</button>
            <button type="button" id="slip-clear-btn" class="btn">${escapeHtml(t('slipClear'))}</button>
          </div>
        `;
  }

  content.innerHTML = `
    <div class="slip-drawer-header">
      <div>
        <h2>${escapeHtml(t('slipTitle'))}</h2>
        ${state.slipToast ? `<div class="text-emerald" style="font-size:12px;font-weight:700;">${escapeHtml(state.slipToast)}</div>` : ''}
      </div>
      <button type="button" id="slip-close-btn" class="btn btn-sm">✕</button>
    </div>
    <div class="segmented" style="width:100%;margin-bottom:14px;">
      <button type="button" style="flex:1;" class="${activeTab === 'active' ? 'active' : ''}" data-slip-tab="active">${escapeHtml(t('slipTabActive'))} (${state.slip.length})</button>
      <button type="button" style="flex:1;" class="${activeTab === 'saved' ? 'active' : ''}" data-slip-tab="saved">${escapeHtml(t('slipTabSaved'))} (${state.savedSlips.length})</button>
    </div>
    <div class="slip-drawer-body">${bodyHtml}</div>
  `;
}

function handleHashRoute() {
  const h = window.location.hash || '';
  if (h.startsWith('#slip=')) {
    const decoded = decodeSlipShareHash(h);
    if (decoded && decoded.length > 0) {
      state.slip = decoded;
      persistSlip();
      openSlipDrawer('active');
    }
    return;
  }
  if (h.startsWith('#match=')) {
    const params = new URLSearchParams(h.slice(1));
    const eventId = params.get('match');
    const leagueId = params.get('league') || getLeagueQueryParam();
    if (eventId && state.matchPage?.eventId !== eventId) {
      openMatchPage(eventId, leagueId, false);
    }
  } else if (h.startsWith('#team=')) {
    const params = new URLSearchParams(h.slice(1));
    const teamId = params.get('team');
    const leagueId = params.get('league') || '';
    if (teamId && state.teamPage?.teamId !== teamId) {
      openTeamPage(teamId, leagueId, false);
    }
  } else if (h.startsWith('#competition=')) {
    const leagueId = decodeURIComponent(h.slice('#competition='.length));
    if (leagueId) {
      openCompetitionPage(leagueId, false);
    }
  } else if (h === '#competitions') {
    openCompetitionsDirectory(false);
  } else if (h === '#accuracy') {
    openAccuracyView(false);
  } else {
    state.matchPage = null;
    state.teamPage = null;
    state.returnToCompetitionId = null;
    state.returnContext = null;
    state.activeView = 'home';
    state.competitionPage = null;
    syncMainViews();
  }
}

function setCount(val) {
  state.count = Math.min(20, Math.max(2, Number(val) || 5));
  syncCountUI();
}

function setupEventListeners() {
  document.getElementById('lang-toggle').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-lang]');
    if (!btn) return;
    setLanguage(btn.dataset.lang);
  });

  document.getElementById('main-nav').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-nav]');
    if (!btn) return;
    const nav = btn.dataset.nav;
    if (nav === 'competitions') {
      if (state.competitionPage) {
        openCompetitionPage(state.competitionPage.leagueId, true);
      } else {
        openCompetitionsDirectory(true);
      }
    } else if (nav === 'accuracy') {
      openAccuracyView(true);
    } else {
      state.matchPage = null;
      state.teamPage = null;
      state.returnToCompetitionId = null;
      state.returnContext = null;
      state.activeView = 'home';
      if (window.location.hash) {
        window.history.pushState(null, '', window.location.pathname + window.location.search);
      }
      syncMainViews();
    }
  });

  document.getElementById('brand-home').addEventListener('click', () => {
    state.matchPage = null;
    state.teamPage = null;
    state.returnToCompetitionId = null;
    state.returnContext = null;
    state.activeView = 'home';
    if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    syncMainViews();
  });

  document.getElementById('slip-toggle-btn').addEventListener('click', () => {
    openSlipDrawer(state.slipTab);
  });

  document.getElementById('slip-backdrop').addEventListener('click', closeSlipDrawer);

  document.getElementById('refresh-btn').addEventListener('click', () => {
    if (state.matchPage) {
      openMatchPage(state.matchPage.eventId, state.matchPage.leagueId, false);
    } else if (state.teamPage) {
      openTeamPage(state.teamPage.teamId, state.teamPage.leagueId, false);
    } else if (state.activeView === 'competitions' && state.competitionPage) {
      openCompetitionPage(state.competitionPage.leagueId, false, true);
    } else if (state.activeView === 'accuracy') {
      openAccuracyView(false, true);
    } else {
      generateAccumulator(true);
    }
  });

  document.getElementById('league-dropdown-trigger').addEventListener('click', (e) => {
    e.stopPropagation();
    state.dropdownOpen = !state.dropdownOpen;
    if (!state.dropdownOpen && state.selectedLeagues.size === 0) {
      state.leagues.forEach((l) => state.selectedLeagues.add(l.id));
      generateAccumulator();
    }
    renderLeagueOptions();
  });

  document.getElementById('league-dropdown-menu').addEventListener('click', (e) => {
    e.stopPropagation();
    if (e.target.closest('[data-md-select-all]')) {
      state.selectedLeagues = new Set(state.leagues.map((l) => l.id));
      state.excludedIds = [];
      state.seedOffset = 0;
      renderLeagueOptions();
      generateAccumulator();
      return;
    }
    if (e.target.closest('[data-md-clear]')) {
      state.selectedLeagues.clear();
      renderLeagueOptions();
      return;
    }
    const onlyBtn = e.target.closest('[data-md-only]');
    if (onlyBtn) {
      state.selectedLeagues = new Set([onlyBtn.dataset.mdOnly]);
      state.excludedIds = [];
      state.seedOffset = 0;
      renderLeagueOptions();
      generateAccumulator();
      return;
    }
    const checkInput = e.target.closest('input[data-md-check]');
    if (checkInput) {
      const id = checkInput.dataset.mdCheck;
      if (checkInput.checked) state.selectedLeagues.add(id);
      else state.selectedLeagues.delete(id);
      state.excludedIds = [];
      state.seedOffset = 0;
      renderLeagueOptions();
      if (state.selectedLeagues.size > 0) {
        generateAccumulator();
      }
      return;
    }
    const row = e.target.closest('[data-md-row]');
    if (row && !e.target.closest('label')) {
      const id = row.dataset.mdRow;
      if (state.selectedLeagues.has(id)) state.selectedLeagues.delete(id);
      else state.selectedLeagues.add(id);
      state.excludedIds = [];
      state.seedOffset = 0;
      renderLeagueOptions();
      if (state.selectedLeagues.size > 0) {
        generateAccumulator();
      }
    }
  });

  document.addEventListener('click', (e) => {
    if (state.dropdownOpen && !e.target.closest('#league-dropdown')) {
      state.dropdownOpen = false;
      if (state.selectedLeagues.size === 0) {
        state.leagues.forEach((l) => state.selectedLeagues.add(l.id));
        generateAccumulator();
      }
      renderLeagueOptions();
    }
  });

  document.getElementById('count-slider').addEventListener('input', (e) => {
    setCount(e.target.value);
  });
  document.getElementById('count-slider').addEventListener('change', () => {
    generateAccumulator();
  });

  document.getElementById('count-dec').addEventListener('click', () => {
    setCount(state.count - 1);
    generateAccumulator();
  });

  document.getElementById('count-inc').addEventListener('click', () => {
    setCount(state.count + 1);
    generateAccumulator();
  });

  document.getElementById('count-presets').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-count]');
    if (!btn) return;
    setCount(btn.dataset.count);
    generateAccumulator();
  });

  document.getElementById('days-filter').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-days]');
    if (!btn) return;
    state.days = btn.dataset.days;
    state.excludedIds = [];
    state.seedOffset = 0;
    document.querySelectorAll('#days-filter button').forEach((b) => {
      b.classList.toggle('active', b === btn);
    });
    generateAccumulator();
  });

  document.getElementById('risk-filter').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-risk]');
    if (!btn) return;
    state.risk = btn.dataset.risk;
    state.excludedIds = [];
    state.seedOffset = 0;
    document.querySelectorAll('#risk-filter button').forEach((b) => {
      b.classList.toggle('active', b === btn);
    });
    generateAccumulator();
  });

  document.getElementById('market-focus-filter').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-focus]');
    if (!btn) return;
    state.marketFocus = btn.dataset.focus;
    state.excludedIds = [];
    state.seedOffset = 0;
    document.querySelectorAll('#market-focus-filter button').forEach((b) => {
      b.classList.toggle('active', b === btn);
    });
    generateAccumulator();
  });

  document.getElementById('min-quality-filter').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-quality]');
    if (!btn) return;
    state.minQuality = btn.dataset.quality;
    state.excludedIds = [];
    state.seedOffset = 0;
    document.querySelectorAll('#min-quality-filter button').forEach((b) => {
      b.classList.toggle('active', b === btn);
    });
    generateAccumulator();
  });

  document.getElementById('staggered-toggle').addEventListener('click', (e) => {
    state.staggered = !state.staggered;
    e.currentTarget.classList.toggle('btn-primary', state.staggered);
    state.excludedIds = [];
    state.seedOffset = 0;
    generateAccumulator();
  });

  document.getElementById('highlights-container').addEventListener('click', (e) => {
    const card = e.target.closest('[data-open-match]');
    if (card) {
      openMatchPage(card.dataset.openMatch, card.dataset.league);
    }
  });

  document.getElementById('generate-btn').addEventListener('click', () => {
    state.excludedIds = [];
    state.seedOffset = 0;
    generateAccumulator();
  });

  document.getElementById('shuffle-btn').addEventListener('click', () => {
    state.seedOffset += 1;
    generateAccumulator();
  });

  document.getElementById('team-search').addEventListener('input', (e) => {
    state.search = e.target.value;
    renderFixtures();
  });

  document.getElementById('acca-container').addEventListener('click', async (e) => {
    const lockBtn = e.target.closest('[data-lock-leg]');
    if (lockBtn && state.accumulator) {
      e.stopPropagation();
      const evId = lockBtn.dataset.lockLeg;
      if (state.lockedPicks.has(evId)) {
        state.lockedPicks.delete(evId);
      } else {
        const pick = state.accumulator.picks.find((p) => p.eventId === evId);
        if (pick) state.lockedPicks.set(evId, pick);
      }
      renderAccumulator();
      return;
    }

    const addLegBtn = e.target.closest('[data-add-acca-leg]');
    if (addLegBtn && state.accumulator) {
      e.stopPropagation();
      const evId = addLegBtn.dataset.addAccaLeg;
      const pick = state.accumulator.picks.find((p) => p.eventId === evId);
      if (pick) togglePickInSlip(pick);
      return;
    }

    const swapBtn = e.target.closest('[data-swap-leg]');
    if (swapBtn) {
      e.stopPropagation();
      const evId = swapBtn.dataset.swapLeg;
      state.lockedPicks.delete(evId);
      if (!state.excludedIds.includes(evId)) state.excludedIds.push(evId);
      generateAccumulator();
      return;
    }

    if (e.target.closest('#load-acca-slip-btn') && state.accumulator) {
      state.slip = state.accumulator.picks.map((p) => ({
        eventId: p.eventId,
        leagueId: p.leagueId,
        key: p.key,
        label: p.label,
        prob: p.prob,
        probPct: p.probPct,
        home: { name: p.home.name, shortName: p.home.shortName, logo: p.home.logo || null },
        away: { name: p.away.name, shortName: p.away.shortName, logo: p.away.logo || null },
        kickoffTs: p.kickoffTs,
        bookieOdd: '',
      }));
      persistSlip();
      openSlipDrawer('active');
      return;
    }

    if (e.target.closest('#save-acca-btn') && state.accumulator) {
      saveLegsToSavedSlips(
        state.accumulator.picks,
        `${t('accaTitle')} (${state.accumulator.actualCount} · ${getRiskLabel(state.accumulator.risk)})`,
      );
      openSlipDrawer('saved');
      return;
    }

    const copyBtn = e.target.closest('#copy-acca-btn');
    if (copyBtn && state.accumulator) {
      const acca = state.accumulator;
      const lines = [
        `PitchEdge · ${t('accaTitle')} (${acca.actualCount} · ${getRiskLabel(acca.risk)})`,
        ...acca.picks.map(
          (p, i) =>
            `${i + 1}. ${p.home.name} vs ${p.away.name} -> ${translateSelection(p.key, p, p.label)} (${p.probPct}%)`,
        ),
        `${t('statCombinedProb')}: ${acca.combinedWinProbPct}%`,
      ];
      try {
        await navigator.clipboard.writeText(lines.join('\n'));
        copyBtn.textContent = t('copiedBtn');
        setTimeout(() => {
          copyBtn.textContent = t('copyBtn');
        }, 1800);
      } catch {}
      return;
    }

    const matchCard = e.target.closest('[data-open-match]');
    if (matchCard) {
      openMatchPage(matchCard.dataset.openMatch, matchCard.dataset.league);
    }
  });

  document.getElementById('fixtures-container').addEventListener('click', (e) => {
    const matchCard = e.target.closest('[data-open-match]');
    if (matchCard) {
      openMatchPage(matchCard.dataset.openMatch, matchCard.dataset.league);
    }
  });

  document.getElementById('competitions-container').addEventListener('click', (e) => {
    const teamBtn = e.target.closest('[data-open-team]');
    if (teamBtn) {
      openTeamPage(teamBtn.dataset.openTeam, teamBtn.dataset.teamLeague || '');
      return;
    }
    const openCompBtn = e.target.closest('[data-open-competition]');
    if (openCompBtn) {
      openCompetitionPage(openCompBtn.dataset.openCompetition, true);
      return;
    }
    const groupBtn = e.target.closest('[data-comp-group]');
    if (groupBtn) {
      state.compGroup = groupBtn.dataset.compGroup;
      document.querySelectorAll('#comp-group-pills .comp-pill').forEach((b) => {
        b.classList.toggle('active', b === groupBtn);
      });
      renderCompetitionGrid();
      return;
    }
    if (e.target.closest('#comp-only-active-btn')) {
      state.compOnlyActive = !state.compOnlyActive;
      const btn = document.getElementById('comp-only-active-btn');
      if (btn) btn.classList.toggle('btn-primary', state.compOnlyActive);
      renderCompetitionGrid();
      return;
    }
    if (e.target.closest('#comp-back-btn')) {
      openCompetitionsDirectory(true);
      return;
    }
    const tabBtn = e.target.closest('[data-comp-tab]');
    if (tabBtn && state.competitionPage) {
      state.competitionPage.tab = tabBtn.dataset.compTab;
      renderCompetitionDetail();
      return;
    }
    const daysBtn = e.target.closest('[data-comp-days]');
    if (daysBtn && state.competitionPage) {
      state.competitionPage.days = daysBtn.dataset.compDays;
      document.querySelectorAll('#comp-window-filter button').forEach((b) => {
        b.classList.toggle('active', b === daysBtn);
      });
      renderCompetitionMatchesList();
      return;
    }
    const matchCard = e.target.closest('[data-open-match]');
    if (matchCard) {
      openMatchPage(matchCard.dataset.openMatch, matchCard.dataset.league);
    }
  });

  document.getElementById('competitions-container').addEventListener('input', (e) => {
    if (e.target.id === 'comp-search') {
      state.compSearch = e.target.value;
      renderCompetitionGrid();
      return;
    }
    if (e.target.id === 'comp-match-search' && state.competitionPage) {
      state.competitionPage.search = e.target.value;
      renderCompetitionMatchesList();
    }
  });

  document.getElementById('competitions-container').addEventListener('change', (e) => {
    if (e.target.id === 'comp-switcher' && e.target.value) {
      openCompetitionPage(e.target.value, true);
    }
  });

  document.getElementById('accuracy-container').addEventListener('click', (e) => {
    const openCompBtn = e.target.closest('[data-open-competition]');
    if (openCompBtn) {
      openCompetitionPage(openCompBtn.dataset.openCompetition, true);
    }
  });

  document.getElementById('team-page-container').addEventListener('click', (e) => {
    if (e.target.closest('#team-back-btn')) {
      closeTeamPage(true);
      return;
    }
    const openCompBtn = e.target.closest('[data-open-competition]');
    if (openCompBtn) {
      openCompetitionPage(openCompBtn.dataset.openCompetition, true);
      return;
    }
    const matchCard = e.target.closest('[data-open-match]');
    if (matchCard) {
      openMatchPage(matchCard.dataset.openMatch, matchCard.dataset.league);
    }
  });

  document.getElementById('match-page-container').addEventListener('click', (e) => {
    if (e.target.closest('#mp-back-btn')) {
      closeMatchPage(true);
      return;
    }
    const teamBtn = e.target.closest('[data-open-team]');
    if (teamBtn) {
      openTeamPage(teamBtn.dataset.openTeam, teamBtn.dataset.teamLeague || '');
      return;
    }
    const addMktBtn = e.target.closest('[data-add-market-slip]');
    if (addMktBtn && state.matchPage) {
      const data = state.matchPage.data || {};
      const fx =
        data.fixture ||
        state.fixtures.find((f) => f.eventId === state.matchPage.eventId) ||
        state.competitionPage?.data?.fixtures?.find((f) => f.eventId === state.matchPage.eventId);
      if (fx) {
        const key = addMktBtn.dataset.addMarketSlip;
        const prob = Number(addMktBtn.dataset.marketProb);
        togglePickInSlip({
          eventId: fx.eventId,
          leagueId: fx.leagueId,
          key,
          label: translateSelection(key, fx, key),
          prob,
          home: fx.home,
          away: fx.away,
          kickoffTs: fx.kickoffTs,
        });
      }
      return;
    }
    const openCompBtn = e.target.closest('[data-open-competition]');
    if (openCompBtn) {
      openCompetitionPage(openCompBtn.dataset.openCompetition, true);
      return;
    }
    const tabBtn = e.target.closest('[data-mp-tab]');
    if (tabBtn && state.matchPage) {
      state.matchPage.tab = tabBtn.dataset.mpTab;
      renderMatchPage();
      return;
    }
    const h2hModeBtn = e.target.closest('[data-mp-h2h-mode]');
    if (h2hModeBtn && state.matchPage) {
      state.matchPage.h2hMode = h2hModeBtn.dataset.mpH2hMode;
      renderMatchPage();
    }
  });

  document.getElementById('slip-drawer-content').addEventListener('click', async (e) => {
    if (e.target.closest('#slip-close-btn')) {
      closeSlipDrawer();
      return;
    }
    const tabBtn = e.target.closest('[data-slip-tab]');
    if (tabBtn) {
      state.slipTab = tabBtn.dataset.slipTab;
      renderSlipDrawer();
      return;
    }
    const rmBtn = e.target.closest('[data-remove-slip-leg]');
    if (rmBtn) {
      state.slip = state.slip.filter((l) => l.eventId !== rmBtn.dataset.removeSlipLeg);
      persistSlip();
      renderSlipDrawer();
      renderAccumulator();
      if (state.matchPage) renderMatchPage();
      return;
    }
    const matchBtn = e.target.closest('[data-open-match]');
    if (matchBtn) {
      closeSlipDrawer();
      openMatchPage(matchBtn.dataset.openMatch, matchBtn.dataset.league);
      return;
    }
    if (e.target.closest('#slip-clear-btn')) {
      state.slip = [];
      state.slipBookieOdd = '';
      persistSlip();
      renderSlipDrawer();
      renderAccumulator();
      if (state.matchPage) renderMatchPage();
      return;
    }
    if (e.target.closest('#slip-save-btn')) {
      saveLegsToSavedSlips(state.slip);
      state.slipTab = 'saved';
      renderSlipDrawer();
      return;
    }
    if (e.target.closest('#slip-share-btn')) {
      const shareUrl = `${window.location.origin}${window.location.pathname}${encodeSlipShareHash(state.slip)}`;
      try {
        await navigator.clipboard.writeText(shareUrl);
        state.slipToast = t('slipSharedMsg');
        renderSlipDrawer();
        setTimeout(() => {
          state.slipToast = '';
          if (state.slipDrawerOpen) renderSlipDrawer();
        }, 2000);
      } catch {}
      return;
    }
    if (e.target.closest('#slip-copy-btn')) {
      const combined = state.slip.reduce((a, b) => a * b.prob, 1);
      const lines = [
        `PitchEdge · ${t('slipTitle')} (${state.slip.length})`,
        ...state.slip.map(
          (l, i) => `${i + 1}. ${l.home.name} vs ${l.away.name} -> ${translateSelection(l.key, l, l.label)} (${l.probPct}% · @${formatFairOdd(l.prob)})`,
        ),
        `${t('slipCombinedProb')}: ${(combined * 100).toFixed(2)}% · ${t('slipFairOdd')}: @${formatFairOdd(combined)}`,
      ];
      try {
        await navigator.clipboard.writeText(lines.join('\n'));
      } catch {}
      return;
    }
    if (e.target.closest('#slip-check-results-btn')) {
      checkSavedSlipsResults();
      return;
    }
    const loadSavedBtn = e.target.closest('[data-load-saved-slip]');
    if (loadSavedBtn) {
      const found = state.savedSlips.find((s) => s.id === loadSavedBtn.dataset.loadSavedSlip);
      if (found) {
        state.slip = found.legs.map((l) => ({ ...l, bookieOdd: '' }));
        state.slipTab = 'active';
        persistSlip();
        renderSlipDrawer();
      }
      return;
    }
    const delSavedBtn = e.target.closest('[data-delete-saved-slip]');
    if (delSavedBtn) {
      state.savedSlips = state.savedSlips.filter((s) => s.id !== delSavedBtn.dataset.deleteSavedSlip);
      persistSavedSlips();
      renderSlipDrawer();
    }
  });

  document.getElementById('slip-drawer-content').addEventListener('input', (e) => {
    if (e.target.dataset.slipLegOdd) {
      const legId = e.target.dataset.slipLegOdd;
      const leg = state.slip.find((l) => l.eventId === legId);
      if (leg) {
        leg.bookieOdd = e.target.value;
        persistSlip();
        updateSlipEvSection();
      }
      return;
    }
    if (e.target.id === 'slip-total-odd-input') {
      state.slipBookieOdd = e.target.value;
      updateSlipEvSection();
      return;
    }
    if (e.target.id === 'slip-stake-input') {
      state.slipStake = Math.max(1, Number(e.target.value) || 10);
      updateSlipEvSection();
    }
  });

  window.addEventListener('hashchange', handleHashRoute);
}

async function init() {
  setupEventListeners();
  syncCountUI();
  persistSlip();
  applyStaticTranslations();

  const data = await fetchJson('/api/leagues');
  state.allLeagues = data.leagues || [];
  renderLeagueOptions();
  handleHashRoute();
  await generateAccumulator();
}

init();
