import { describe, expect, it } from "vitest";
import { countByBox } from "./box";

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
