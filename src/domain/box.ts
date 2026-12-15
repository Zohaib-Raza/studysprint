const BOXES = [1, 2, 3, 4, 5];

export type BoxCount = { box: number; count: number };

/** Always returns all five boxes, in order, including empty ones. */
export function countByBox(cards: { box: number }[]): BoxCount[] {
  return BOXES.map((box) => ({
    box,
    count: cards.filter((card) => card.box === box).length,
  }));
}
