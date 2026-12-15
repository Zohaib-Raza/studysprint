# 04: Rename decks and edit cards

**What to build:** A learner can rename a deck and change the front and back of a card to fix mistakes, without losing the card's progress.

**Spec:** `.scratch/studysprint-mvp/spec.md`, user stories 6, 14 and 15.

**Blocked by:** 02 (Add cards and see their boxes)

**Status:** ready-for-human

- [x] Renaming a deck updates it on both the deck page and the deck list
- [x] Editing a card updates its front and back
- [x] An edited card keeps its box, checked with a card that isn't in box 1
- [x] Both forms start with the current text and can be cancelled without saving
- [x] Both use the same validation rules as creating, show clear errors from the server and keep the typed text
- [x] There are no delete actions for decks or cards

## Comments

- 2026-12-15: every item was checked in a browser against a local stand-in (the real migrations on an in-memory Postgres). Still open, and needing a human: run `supabase/migrations/0004_allow_text_edits.sql` in Supabase before merging, then rename a deck and edit a card there.
