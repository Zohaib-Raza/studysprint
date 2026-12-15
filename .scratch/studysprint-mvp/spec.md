# StudySprint MVP

Status: ready-for-agent

## Problem Statement

People learning a subject want to test themselves with flashcards and spend most of their effort on the cards they don't know yet. Paper cards are awkward to keep and sort, and many flashcard apps require an account and a lot of setup before the first study session.

## Solution

StudySprint is a small web app with no login. A user creates a deck, adds cards (front = question, back = answer) and studies the deck.

Study mode uses Leitner boxes. Every card sits in a box from 1 to 5. A correct answer moves the card up one box, and a missed answer sends it back to box 1. Cards in lower boxes are shown first, so the least-known cards always come up early.

## User Stories

### Decks

1. As a learner, I want to open the app without logging in, so that I can start straight away.
2. As a learner, I want to see a list of all decks, so that I can pick one to study or change.
3. As a learner, I want a helpful message when there are no decks, so that I know what to do first.
4. As a learner, I want to create a deck with a name, so that I can group cards by topic.
5. As a learner, I want a clear error when a deck name is empty or too long, so that I can fix it.
6. As a learner, I want to rename a deck, so that I can correct or repurpose it.
7. As a learner, I want to open a deck and see its cards, so that I can review what it contains.
8. As a learner, I want a clear "not found" page for a deck that doesn't exist, so that a bad link isn't confusing.

### Cards

9. As a learner, I want to add a card with a front and a back, so that I can test myself on it.
10. As a learner, I want new cards to start in box 1, so that they come up early when I study.
11. As a learner, I want to add several cards one after another from the deck page, so that building a deck is quick.
12. As a learner, I want a clear error when the front or back is empty or over 200 characters, so that I can fix it.
13. As a learner, I want to keep what I typed when there is an error, so that I don't have to type it again.
14. As a learner, I want to edit a card's front and back, so that I can fix mistakes.
15. As a learner, I want an edited card to keep its box, so that fixing a typo doesn't lose my progress.
16. As a learner, I want a helpful message when a deck has no cards, so that I know to add one.

### Progress

17. As a learner, I want to see each card's current box, so that I know how well I know it.
18. As a learner, I want to see how many cards are in each box, so that I can judge my progress on the deck.

### Studying

19. As a learner, I want to start a study session from a deck, so that I can test myself.
20. As a learner, I want cards in lower boxes shown first, so that I work on my weakest cards first.
21. As a learner, I want cards in the same box shown oldest first, so that the order is predictable.
22. As a learner, I want to see only the front at first, so that I can try to recall the answer.
23. As a learner, I want to flip the card to see the back, so that I can check my answer.
24. As a learner, I want to mark a card "Got it" or "Missed it" only after flipping it, so that I grade myself honestly.
25. As a learner, I want a correct answer to move the card up one box, so that known cards come up later.
26. As a learner, I want a correct answer in box 5 to keep the card in box 5, so that the top box is stable.
27. As a learner, I want a missed answer to send the card to box 1, so that I see it early next time.
28. As a learner, I want each card to appear once per session, even if I miss it, so that sessions have a clear end.
29. As a learner, I want to see how far I am through the session, so that I know how much is left.
30. As a learner, I want each answer saved immediately, so that leaving early doesn't lose my box changes.
31. As a learner, I want an error message and a chance to retry if an answer fails to save, so that my progress stays accurate.
32. As a learner, I want to see "X right, Y missed" at the end, so that I know how I did.
33. As a learner, I want a "Study again" button at the end, so that I can start another pass in the updated order.
34. As a learner, I want an "Add a card first" message when I study an empty deck, so that I'm not shown a broken session.

### Deployment

35. As a visitor, I want to use the app at a public URL, so that I can try it without installing anything.

## Implementation Decisions

### Stack

- Next.js (App Router, TypeScript), Tailwind, Supabase Postgres and Vitest, deployed on Vercel. Package manager is npm.
- No AI or paid APIs. Any npm package beyond this stack needs approval first.

### Data

- All data is global and shared. There are no users, owners or per-browser identities.
- Two tables:
  - **decks**: id, name, creation time.
  - **cards**: id, deck reference, front, back, box, creation time. Box is an integer that defaults to 1.
- The database also enforces the rules: required fields, length limits, and box between 1 and 5.
- The schema is kept in the repo as a SQL migration.
- Sessions and answers are not stored. Only a card's current box is.

### Modules

- **Domain module**: plain functions with no database, network or React dependency. It covers:
  - the next box, given the current box and whether the answer was correct
  - study order, given a list of cards
  - the count of cards per box, including empty boxes
  - validation of deck and card input, returning either clean values or readable errors
- **Data access module**: server-only reads and writes to Supabase. It contains no business rules.
- **Server actions**: create deck, rename deck, create card, edit card, record answer. Each one validates its input with the domain module, calls data access and refreshes the affected page.
- **Pages**: deck list, deck detail and study. Pages read current data on every request.
- **Study session component**: a client component that receives the ordered cards and tracks the current position, flipped state and right/missed totals.

### Rules

- Deck name: required, max 100 characters.
- Card front and back: both required, max 200 characters each.
- Text is trimmed before validation, so whitespace alone counts as empty.
- Validation always runs on the server. Browser checks are only a convenience.
- Duplicate deck names and duplicate cards are allowed.
- Editing a card never changes its box.
- Study order is box ascending, then creation time ascending, then id to break any remaining tie.

### Recording an answer

- The client sends only the card id and whether the answer was correct. The server reads the current box and works out the new one, so the client can't set a box directly.
- The grading buttons are disabled while an answer is saving, so a double click can't move a card twice.
- The session moves to the next card only after the save succeeds.
- "Study again" reloads the cards, so the new pass uses the updated boxes.

### Security

- `SUPABASE_SECRET_KEY` is read from the environment and used only in server code. The browser never talks to Supabase directly.
- Row Level Security is enabled on both tables with no public policies.

## Testing Decisions

- A good test checks behaviour through a public interface: given this input, expect this result. It doesn't check internal steps or mock internal helpers.
- **There is one automated test seam: the domain module's public functions.** All the logic that can be subtly wrong lives there, and it runs in Vitest with no database or mocks.
- Tests are written before the code, and are never deleted or weakened to make them pass.
- Behaviour to cover:
  - **Next box**: correct from boxes 1 to 4 moves up one; correct from 5 stays at 5; missed from any box goes to 1.
  - **Study order**: lower boxes first; oldest first within a box; ties broken by id; empty list; the input list isn't changed.
  - **Box counts**: all five boxes are present, including those with zero cards; empty deck.
  - **Validation**: missing, empty and whitespace-only values; exactly at the limit; one over the limit; trimming; errors for both card fields reported together.
- Server actions, data access and pages are kept thin and checked by hand against the running app: create and edit a deck and cards, complete a session, leave one halfway, and open an empty deck.
- There is no prior art. The repo has no application code or tests yet.

## Out of Scope

- **Deleting decks or cards.** Unwanted data is edited in the app or removed in the Supabase dashboard.
- Login, accounts, private decks and per-user progress.
- AI features and paid APIs.
- Due dates and time intervals between reviews.
- Typed answers and automatic answer checking.
- Repeating missed cards within a session.
- Resuming an unfinished session.
- Study history, streaks and charts.
- Search, tags, import/export, images and card reversing.
- Automated browser or database tests.

## Further Notes

- This is a 2-hour assignment. When in doubt, choose the smaller option.
- Because data is shared, anyone with the link can edit any deck, and two people studying the same deck move the same cards. This trade-off is accepted for the MVP.
