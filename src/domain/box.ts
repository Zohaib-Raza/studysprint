const BOXES = [1, 2, 3, 4, 5];
const FIRST_BOX = 1;
const LAST_BOX = 5;

export type BoxCount = { box: number; count: number };

/** Always returns all five boxes, in order, including empty ones. */
export function countByBox(cards: { box: number }[]): BoxCount[] {
  return BOXES.map((box) => ({
    box,
    count: cards.filter((card) => card.box === box).length,
  }));
}

/** A correct card moves up one box; a missed card goes back to the first. */
export function nextBox(box: number, correct: boolean): number {
  return correct ? Math.min(box + 1, LAST_BOX) : FIRST_BOX;
}
