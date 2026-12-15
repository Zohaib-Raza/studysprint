import { describe, expect, it } from "vitest";
import { orderForStudy } from "./study-order";

const early = "2026-01-01T10:00:00+00:00";
const late = "2026-01-02T10:00:00+00:00";

describe("orderForStudy", () => {
  it("puts lower boxes first, whatever their age", () => {
    const cards = [
      { id: "a", box: 5, createdAt: early },
      { id: "b", box: 1, createdAt: late },
      { id: "c", box: 3, createdAt: early },
    ];
    expect(orderForStudy(cards).map((card) => card.id)).toEqual(["b", "c", "a"]);
  });

  it("gives the box 1 card next when cards are in boxes 3, 1 and 2", () => {
    const cards = [
      { id: "a", box: 3, createdAt: early },
      { id: "b", box: 1, createdAt: early },
      { id: "c", box: 2, createdAt: early },
    ];
    expect(orderForStudy(cards)[0].box).toBe(1);
  });

  it("puts the oldest first within a box", () => {
    const cards = [
      { id: "a", box: 2, createdAt: late },
      { id: "b", box: 2, createdAt: early },
    ];
    expect(orderForStudy(cards).map((card) => card.id)).toEqual(["b", "a"]);
  });

  it("uses the id when box and age are the same", () => {
    const cards = [
      { id: "b", box: 1, createdAt: early },
      { id: "c", box: 1, createdAt: early },
      { id: "a", box: 1, createdAt: early },
    ];
    expect(orderForStudy(cards).map((card) => card.id)).toEqual(["a", "b", "c"]);
  });

  it("returns an empty list for an empty deck", () => {
    expect(orderForStudy([])).toEqual([]);
  });

  it("doesn't change the list it is given", () => {
    const cards = [
      { id: "a", box: 2, createdAt: early },
      { id: "b", box: 1, createdAt: early },
    ];
    orderForStudy(cards);
    expect(cards.map((card) => card.id)).toEqual(["a", "b"]);
  });
});
