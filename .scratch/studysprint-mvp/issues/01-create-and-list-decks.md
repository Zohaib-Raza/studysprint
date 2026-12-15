# 01: Create and list decks, live on Vercel

**What to build:** A visitor opens the public URL without logging in, creates a deck by name and sees it in the list of decks. This first slice also sets up the project (Next.js, Tailwind, Vitest), the Supabase connection, the `decks` table and the Vercel deployment.

**Spec:** `.scratch/studysprint-mvp/spec.md`, user stories 1-5 and 35.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

**Needs a human:** create the Supabase project, connect a Vercel project to the GitHub repo, add the keys to `.env.local` and Vercel, and apply the SQL migration if the agent has no database access.

- [ ] `npm run dev`, `npm test`, `npm run lint` and `npm run build` all work
- [ ] Deck name validation was written test-first: missing, empty, whitespace-only, trimmed, exactly 100 characters, 101 characters
- [ ] A SQL migration in the repo creates `decks` with the name rules enforced and Row Level Security enabled with no public policies
- [ ] Creating a deck with a valid name adds it to the list, and it is still there after a refresh
- [ ] An empty or too-long name shows a clear error from the server and keeps the typed text
- [ ] Duplicate deck names are allowed
- [ ] With no decks, the page says what to do first
- [ ] The Supabase key is used only in server code, and no `.env` file is committed
- [ ] Creating and listing decks works at the public Vercel URL

