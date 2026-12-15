# 03: Study a deck with Leitner boxes

**What to build:** A learner starts a session from a deck and goes through every card once, weakest boxes first. They flip each card, mark it "Got it" or "Missed it", and see their results at the end. Every answer saves the card's new box immediately.

**Spec:** `.scratch/studysprint-mvp/spec.md`, user stories 19-34, plus "Recording an answer".

**Blocked by:** 02 (Add cards and see their boxes)

**Status:** ready-for-human

- [x] The next-box rule was written test-first: correct from boxes 1 to 4 moves up one, correct from 5 stays at 5, missed from any box goes to 1
- [x] Study order was written test-first: box ascending, then oldest first, then id; an empty list works; the input list isn't changed
- [x] A session can be started from the deck page and shows progress through the cards
- [x] Only the front shows at first, and the grading buttons appear only after flipping
- [x] The client sends only the card id and whether the answer was correct; the server works out the new box
- [x] The grading buttons are disabled while saving, and the next card appears only after the save succeeds
- [x] A failed save shows an error, stays on the same card and can be retried
- [x] Each card appears once per session, even if missed
- [x] The end screen shows "X right, Y missed" and a "Study again" button that starts a new pass using the updated boxes
- [x] Leaving halfway keeps the box changes already made, and they show on the deck page
- [x] Studying an empty deck shows "Add a card first"

## Comments

- 2026-12-15: every item was checked in a browser against a local stand-in (the real migrations on an in-memory Postgres), including slow saves, failed saves and a lost connection. Still open, and needing a human: run `supabase/migrations/0003_allow_box_updates.sql` in Supabase before merging, then complete one study session there.
- Known limit: if a save succeeds but the reply is lost, retrying "Got it" moves the card up twice. Preventing it would mean storing answers, which the spec leaves out.
