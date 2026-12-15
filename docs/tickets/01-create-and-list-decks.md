# 01: Create and list decks, live on Vercel

**What to build:** A visitor opens the public URL without logging in, creates a deck by name and sees it in the list of decks. This first slice also sets up the project (Next.js, Tailwind, Vitest), the Supabase connection, the `decks` table and the Vercel deployment.

**Spec:** `.scratch/studysprint-mvp/spec.md`, user stories 1-5 and 35.

**Blocked by:** None (can start immediately)

**Status:** ready-for-human

**Needs a human:** create the Supabase project, connect a Vercel project to the GitHub repo, add the keys to `.env.local` and Vercel, and apply the SQL migration if the agent has no database access.

- [x] `npm run dev`, `npm test`, `npm run lint` and `npm run build` all work
- [x] Deck name validation was written test-first: missing, empty, whitespace-only, trimmed, exactly 100 characters, 101 characters
- [x] A SQL migration in the repo creates `decks` with the name rules enforced and Row Level Security enabled with no public policies
- [x] Creating a deck with a valid name adds it to the list, and it is still there after a refresh
- [x] An empty or too-long name shows a clear error from the server and keeps the typed text
- [x] Duplicate deck names are allowed
- [x] With no decks, the page says what to do first
- [x] The Supabase key is used only in server code, and no `.env` file is committed
- [ ] Creating and listing decks works at the public Vercel URL


## Comments

- Creating and refreshing were checked only against a local stand-in (the real migration on an embedded Postgres), not a real Supabase project. Still open, and needing a human: set up Supabase and its keys, apply `supabase/migrations/0001_create_decks.sql`, deploy to Vercel, then check the two unticked items.
- 2026-12-15: creating a deck and refreshing now verified against the real Supabase project. Only the Vercel deployment and its check remain.
