import { describe, expect, it } from "vitest";
import { countByBox, nextBox } from "./box";

describe("countByBox", () => {
  it("counts the cards in each box, including empty boxes", () => {
    const cards = [{ box: 1 }, { box: 3 }, { box: 1 }, { box: 5 }];
    expect(countByBox(cards)).toEqual([
      { box: 1, count: 2 },
      { box: 2, count: 0 },
      { box: 3, count: 1 },
      { box: 4, count: 0 },
      { box: 5, count: 1 },
    ]);
  });

  it("gives zero for all five boxes when the deck is empty", () => {
    expect(countByBox([])).toEqual([
      { box: 1, count: 0 },
      { box: 2, count: 0 },
      { box: 3, count: 0 },
      { box: 4, count: 0 },
      { box: 5, count: 0 },
    ]);
  });
});

describe("nextBox", () => {
  it.each([
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
  ])("moves a correct card from box %i to box %i", (box, expected) => {
    expect(nextBox(box, true)).toBe(expected);
  });

  it("keeps a correct card in box 5", () => {
    expect(nextBox(5, true)).toBe(5);
  });

  it.each([1, 2, 3, 4, 5])("sends a missed card from box %i to box 1", (box) => {
    expect(nextBox(box, false)).toBe(1);
  });
});
