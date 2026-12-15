# 03: Study a deck with Leitner boxes

**What to build:** A learner starts a session from a deck and goes through every card once, weakest boxes first. They flip each card, mark it "Got it" or "Missed it", and see their results at the end. Every answer saves the card's new box immediately.

**Spec:** `.scratch/studysprint-mvp/spec.md`, user stories 19-34, plus "Recording an answer".

**Blocked by:** 02 (Add cards and see their boxes)

**Status:** ready-for-agent

- [ ] The next-box rule was written test-first: correct from boxes 1 to 4 moves up one, correct from 5 stays at 5, missed from any box goes to 1
- [ ] Study order was written test-first: box ascending, then oldest first, then id; an empty list works; the input list isn't changed
- [ ] A session can be started from the deck page and shows progress through the cards
- [ ] Only the front shows at first, and the grading buttons appear only after flipping
- [ ] The client sends only the card id and whether the answer was correct; the server works out the new box
- [ ] The grading buttons are disabled while saving, and the next card appears only after the save succeeds
- [ ] A failed save shows an error, stays on the same card and can be retried
- [ ] Each card appears once per session, even if missed
- [ ] The end screen shows "X right, Y missed" and a "Study again" button that starts a new pass using the updated boxes
- [ ] Leaving halfway keeps the box changes already made, and they show on the deck page
- [ ] Studying an empty deck shows "Add a card first"

