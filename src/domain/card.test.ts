import { describe, expect, it } from "vitest";
import { validateCard } from "./card";

describe("validateCard", () => {
  it("accepts a valid card and trims both sides", () => {
    expect(validateCard("  Capital of France? ", "\tParis\n")).toEqual({
      ok: true,
      value: { front: "Capital of France?", back: "Paris" },
    });
  });

  it.each([
    ["empty", ""],
    ["whitespace-only", " \t\n "],
    ["missing", undefined],
    ["null", null],
    ["not text", 42],
  ])("rejects a front that is %s", (_case, front) => {
    expect(validateCard(front, "Paris")).toEqual({
      ok: false,
      errors: { front: "Enter the front of the card.", back: null },
    });
  });

  it.each([
    ["empty", ""],
    ["whitespace-only", " \t\n "],
    ["missing", undefined],
    ["null", null],
    ["not text", 42],
  ])("rejects a back that is %s", (_case, back) => {
    expect(validateCard("Capital of France?", back)).toEqual({
      ok: false,
      errors: { front: null, back: "Enter the back of the card." },
    });
  });

  it("accepts exactly 200 characters on each side, measured after trimming", () => {
    const text = "a".repeat(200);
    expect(validateCard(` ${text} `, ` ${text} `)).toEqual({
      ok: true,
      value: { front: text, back: text },
    });
  });

  it("rejects a front of 201 characters", () => {
    expect(validateCard("a".repeat(201), "Paris")).toEqual({
      ok: false,
      errors: { front: "Front must be 200 characters or fewer.", back: null },
    });
  });

  it("rejects a back of 201 characters", () => {
    expect(validateCard("Capital of France?", "a".repeat(201))).toEqual({
      ok: false,
      errors: { front: null, back: "Back must be 200 characters or fewer." },
    });
  });

  it("reports the errors for both sides together", () => {
    expect(validateCard("", "a".repeat(201))).toEqual({
      ok: false,
      errors: {
        front: "Enter the front of the card.",
        back: "Back must be 200 characters or fewer.",
      },
    });
  });

  it("counts an emoji as one character, like the database does", () => {
    const text = "🧠".repeat(200);
    expect(validateCard(text, text).ok).toBe(true);
    expect(validateCard(text + "🧠", text).ok).toBe(false);
  });
});
