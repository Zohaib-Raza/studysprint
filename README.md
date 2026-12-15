# StudySprint

A flashcard app: decks of cards, studied with Leitner boxes.

**Live app:** https://studysprint1-sage.vercel.app/

Create a deck, add cards, then study. "Got it" moves a card up one box (max 5), "Missed it" sends it back to box 1, and cards in lower boxes come first. There is no login, so everyone shares the same decks.

Built with Next.js, TypeScript, Tailwind, Supabase Postgres and Vitest, and deployed on Vercel.

## Project documents

| Item | Link |
|---|---|
| GitHub repo | https://github.com/Zohaib-Raza/studysprint |
| Live app | https://studysprint1-sage.vercel.app/ |
| PRD | [spec.md](.scratch/studysprint-mvp/spec.md) |
| Tickets | [docs/tickets](docs/tickets) |
| Project rules for Claude Code | [CLAUDE.md](CLAUDE.md) |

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

## Tests

`npm test` passes: **52 tests in 5 files**.

```
 Test Files  5 passed (5)
      Tests  52 passed (52)
```

They include the examples the assignment requires:

| Logic | Example | Result |
|---|---|---|
| Correct answer | A card in box 2 answered correctly moves to box 3 | Passed |
| Top box | A card in box 5 answered correctly stays in box 5 | Passed |
| Wrong answer | A card in box 4 answered wrong goes to box 1 | Passed |
| Study order | Given cards in boxes 3, 1, 2, the next card is the box 1 card | Passed |
| Validation | A card with an empty front is rejected with "Front is required" | Passed |
| Validation | A card with a 201-character back is rejected | Passed |

The tests cover the app's rules and need no database. Pages and saving were checked separately in a browser.

## Reflection

**1. Which /grill-me recommendation did you disagree with, and why?**
I disagreed with including delete for decks and cards. There is no login, so anyone with the link could have wiped someone else's cards, and leaving it out kept the MVP smaller.

**2. What did you cut from scope, and why?**
I cut login, deleting, due dates, typed answers, study history and resuming a session. Each needed extra tables, screens or rules, and the core loop of creating, studying and moving cards between boxes works without them in a 2-hour build.

**3. Name one bug or mistake that a test or git diff caught (or would have caught).**
Reviewing the git diff for ticket 02 showed that anything typed while a card was saving would be wiped when the form reset. The fields are now read-only during the save, and a browser check with a deliberately slow save confirmed the fix.

**4. What's the difference between your CLAUDE.md rules and a skill like tdd?**
CLAUDE.md is always loaded and sets the rules for this project, such as "ask before adding a package". A skill like tdd is a reusable way of working that loads only when it is needed, and can be used in any project.

**5. Why must .env.local never be committed, and where do the keys live in production?**
It holds the Supabase secret key, which gives full access to the database, and anything committed stays in git history even if it is deleted later. In production the keys live in Vercel's environment variables, and only server code reads them.
