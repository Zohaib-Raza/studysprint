# StudySprint

A flashcard app: decks of cards, studied with Leitner boxes.

## Setup

1. Run `npm install`.
2. Create a Supabase project and run the files in `supabase/migrations/` in order, in its SQL editor.
3. Create `.env.local` (git-ignored) with:
   - `SUPABASE_URL`: the project URL
   - `SUPABASE_SECRET_KEY`: the project's secret key (server-only)
4. Run `npm run dev` and open http://localhost:3000.

On Vercel, set the same two environment variables.

## Commands

`npm run dev` | `npm test` | `npm run lint` | `npm run typecheck` | `npm run build`
