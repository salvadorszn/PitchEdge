# PitchEdge Build & Session Log

**Date:** 2026-12-01  
**Source Thread:** `12738708-a514-4733-9126-07e7625f4c78` (originally created in Scratch workspace `/Users/salvador/.t3/scratch/2026-12-01-create-a-website-to-help-625f4c78` and promoted to `/Users/salvador/Documents/GitHub/PitchEdge`)

## Summary of Implementation
1. **Data Source Verification**:
   - Verified Flashscore `/fixtures/` pages return HTTP 200 across all 10 requested leagues with embedded `initialFeeds['fixtures']` and `initialFeeds['results']`.
   - Verified Flashscore match odds GraphQL endpoint (`https://global.ds.lsapp.eu/odds/pq_graphql?_hash=oce&eventId=...&projectId=2&geoIpCode=GB&geoIpSubdivisionCode=`) returns multi-bookmaker odds (20 bookmakers on sampled fixtures) across `HOME_DRAW_AWAY`, `OVER_UNDER`, `BOTH_TEAMS_TO_SCORE`, `DOUBLE_CHANCE`, and `DRAW_NO_BET`, including opening and current prices.
2. **Analytics Engine (`src/analytics.mjs`)**:
   - Computes per-team overall and home/away venue splits, PPG, Over 2.5%, BTTS%, clean sheet%, and last-6 form from competition results.
   - Blends domestic league team ratings into UEFA club matches via global Flashscore team IDs (`PX`/`PY`).
   - Runs a Dixon-Coles adjusted Poisson model (`rho = -0.07`, Bayesian empirical shrinkage) and blends statistical probabilities 50/50 with de-vigged Flashscore market consensus to produce calibrated `EV%` and Quarter-Kelly stake recommendations.
3. **Frontend & Interactive Slip (`public/`)**:
   - League filter bar, time-window selector (`24h` / `48h` / `7d` / `14d` / `All`), market switcher (`1X2`, `O/U 2.5`, `BTTS`, `Double Chance`, `DNB`), edge/steam filters, team search, and Decimal/Fractional/American odds toggle.
   - Deep Match Analysis modal showing likely scorelines, home/away splits, all-market EV matrix, and bookmaker-by-bookmaker comparison table.
   - Interactive Bet Slip calculating combined odds, win probability, combined EV%, and Quarter-Kelly stake.
4. **Verification**:
   - `npm test`: 4/4 tests passing (`tests/analytics.test.mjs`).
   - Live HTTP smoke tests verified `/api/health`, `/`, `/api/fixtures`, `/api/odds/batch`, and `/api/odds/:eventId`.
