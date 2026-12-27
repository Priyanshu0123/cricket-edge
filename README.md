# Cricket Edge

Independent manual cricket trading journal, EV calculator and bankroll analytics starter.

## Included in this starter
- Next.js 15 / React 19 application shell.
- Calculator prototype for decimal-odds Back and Lay positions.
- EV estimate with approximate commission drag.
- EV-derived risk allocation from the calculated expected return and compounded 20% Risk Up / 20% Risk Down.
- Lay liability and stake conversion.
- Available bankroll = net equity - reserved exposure.
- Supabase PostgreSQL schema with owner-scoped RLS policies.
- Navigation scaffold for Stats, Past Trades, Calendar, Insights, Bankroll, Settings and Reports.

## Important calculation notes
1. EV probability is the user's estimated probability, not a prediction.
2. Commission treatment varies by exchange, market and settlement rules. The current calculator uses an explicitly approximate commission drag. Implement provider-specific settlement adapters before relying on it.
3. A portfolio's true worst-case exposure requires settlement-outcome scenario modelling across positions. The current UI accepts reserved exposure manually; it does not yet calculate portfolio netting automatically.
4. Session/fancy markets may settle on specialized rules. Add market-specific settlement definitions before using those calculations.
5. This is a manual analysis and recordkeeping tool. It does not connect to betting providers or place bets.

## Run locally
1. Install Node.js 20+.
2. `npm install`
3. Copy `.env.example` to `.env.local` and add Supabase project URL and anon key.
4. Run the SQL in `supabase/schema.sql` in the Supabase SQL editor.
5. `npm run dev`

Open http://localhost:3000.

## Next implementation milestones
- Supabase auth and user profile provisioning.
- Match and trade CRUD with partial exits.
- Settlement scenario engine for combined exposure across simultaneous markets.
- Provider-specific commission and settlement adapters.
- Calendar week/month grouping and filters.
- Stats aggregation and equity curve based on settled net P&L.
- Unit tests for Back/Lay EV, liability, cash-out, partial exits and portfolio scenarios.
- Production deployment after credentials, domain and legal/jurisdiction review.

## Deployment
Deploy the repository to Vercel and configure `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Do not commit secrets.
