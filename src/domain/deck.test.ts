import { describe, expect, it } from "vitest";
import { validateDeckName } from "./deck";

describe("validateDeckName", () => {
  it("accepts a valid name", () => {
    expect(validateDeckName("Spanish verbs")).toEqual({
      ok: true,
      value: "Spanish verbs",
    });
  });

  it("trims surrounding whitespace", () => {
    expect(validateDeckName("  Spanish verbs \n")).toEqual({
      ok: true,
      value: "Spanish verbs",
    });
  });

  it.each([
    ["empty", ""],
    ["whitespace-only", " \t\n "],
  ])("rejects a name that is %s", (_case, input) => {
    expect(validateDeckName(input)).toEqual({
      ok: false,
      error: "Enter a deck name.",
    });
  });

  it.each([
    ["undefined", undefined],
    ["null", null],
    ["not text", 42],
  ])("treats a name that is %s as missing", (_case, input) => {
    expect(validateDeckName(input)).toEqual({
      ok: false,
      error: "Enter a deck name.",
    });
  });

  it("rejects a name of 101 characters", () => {
    expect(validateDeckName("a".repeat(101))).toEqual({
      ok: false,
      error: "Deck name must be 100 characters or fewer.",
    });
  });

  it("accepts a name of exactly 100 characters", () => {
    const name = "a".repeat(100);
    expect(validateDeckName(name)).toEqual({ ok: true, value: name });
  });

  it("measures the length after trimming", () => {
    const name = "a".repeat(100);
    expect(validateDeckName(`  ${name}  `)).toEqual({ ok: true, value: name });
  });

  it("counts an emoji as one character, like the database does", () => {
    const name = "🧠".repeat(100);
    expect(validateDeckName(name)).toEqual({ ok: true, value: name });
    expect(validateDeckName(name + "🧠").ok).toBe(false);
  });
});
