# 02: Add cards and see their boxes

**What to build:** A learner opens a deck from the list, adds several cards one after another, and sees each card's current box along with how many cards are in each box.

**Spec:** `.scratch/studysprint-mvp/spec.md`, user stories 7-13 and 16-18.

**Blocked by:** 01 (Create and list decks, live on Vercel)

**Status:** ready-for-agent

- [ ] Card validation was written test-first: front and back each missing, empty, whitespace-only, trimmed, exactly 200 characters, 201 characters, and both fields' errors reported together
- [ ] Box counts were written test-first: all five boxes are always present, including empty ones, and an empty deck gives all zeros
- [ ] A SQL migration creates `cards` linked to `decks`, with the text rules and box 1 to 5 enforced, box defaulting to 1, and Row Level Security enabled with no public policies
- [ ] Each deck in the list links to its own page, which shows its name and cards
- [ ] Adding a valid card shows it in box 1, updates the counts and clears the form for the next card
- [ ] Invalid input shows clear errors from the server and keeps the typed text
- [ ] Duplicate cards are allowed
- [ ] A deck with no cards shows a message to add one
- [ ] A deck that doesn't exist shows a "not found" page, including when the id in the URL is malformed

