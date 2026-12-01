# PitchEdge — Football Betting & Value Terminal

A local web application for analyzing upcoming European football fixtures, comparing live bookmaker odds from Flashscore, and identifying positive Expected Value (+EV) opportunities using a Dixon-Coles adjusted Poisson model.

## Leagues Covered (10)
- **Top 5 European Leagues**: Premier League (England), LaLiga (Spain), Bundesliga (Germany), Serie A (Italy), Ligue 1 (France)
- **Other European Leagues**: Liga Portugal (Portugal), Eredivisie (Netherlands)
- **UEFA Club Competitions**: Champions League, Europa League, Conference League

## Quick Start
```bash
npm start
# Open http://127.0.0.1:3000
```

## Tests
```bash
npm test
```

## Architecture
- `src/leagues.mjs` — Metadata and Flashscore URLs for all 10 competitions
- `src/flashscore.mjs` — Flashscore `/fixtures/` feed parser + `global.ds.lsapp.eu/odds/pq_graphql` odds fetcher & normalizer with 5-minute TTL cache
- `src/analytics.mjs` — Team form/splits, standings builder, Dixon-Coles Poisson xG model, 50/50 market-anchored +EV & Quarter-Kelly calculator
- `src/server.mjs` — Dependency-free Node.js HTTP server & REST API
- `public/` — Dark-mode betting terminal UI, Deep Match Analysis modal, League Table & Trends view, and interactive Bet Slip / Parlay EV Builder
