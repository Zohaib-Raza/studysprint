# 05: Calm visual design

**What to build:** StudySprint looks and feels like a calm study app: a warm off-white background, one strong accent colour, and a big readable card in the centre of study mode that flips to show the answer, with clear "Got it" and "Missed it" buttons. It works on a phone screen.

**Spec:** `.scratch/studysprint-mvp/spec.md` for behaviour, which doesn't change. The visual direction above comes from the assignment.

**Blocked by:** 04 (Rename decks and edit cards)

**Status:** ready-for-human

- [x] Every page uses the warm off-white background and one accent colour, pine green
- [x] Study mode shows one large, centred card that turns over to show the answer, by tapping it or pressing "Show answer"
- [x] The answer isn't on the page before the flip, and the next card starts face up
- [x] With reduced motion turned on, the card switches without the animation
- [x] "Got it" and "Missed it" are at least 56px tall and differ by more than colour
- [x] A card with 200 characters on each side fits without being cut off
- [x] No page scrolls sideways at 320px wide
- [x] Text meets WCAG AA contrast
- [x] Adding, editing and studying cards still behave as before

## Comments

- 2026-12-15: every item was checked in a browser at 320px, 375px and 1280px wide, against a local stand-in database, and the earlier add, edit and study checks were repeated. Still open, and needing a human: look at it on a real phone.
- 2026-12-15: `npm run build` now succeeds on the Windows machine where it had been crashing, on `main` as well as this branch. The cause of the earlier crash is still unknown.
