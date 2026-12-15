import { describe, expect, it } from "vitest";
import { isUuid } from "./uuid";

describe("isUuid", () => {
  it.each([
    "3f2b8c1e-9a4d-4e6f-8b2a-1c5d7e9f0a3b",
    "3F2B8C1E-9A4D-4E6F-8B2A-1C5D7E9F0A3B",
  ])("accepts %s", (id) => {
    expect(isUuid(id)).toBe(true);
  });

  it.each([
    ["empty", ""],
    ["a plain word", "abc"],
    ["too short", "3f2b8c1e-9a4d-4e6f-8b2a-1c5d7e9f0a3"],
    ["followed by extra text", "3f2b8c1e-9a4d-4e6f-8b2a-1c5d7e9f0a3b-x"],
    ["not hexadecimal", "zf2b8c1e-9a4d-4e6f-8b2a-1c5d7e9f0a3b"],
  ])("rejects an id that is %s", (_case, id) => {
    expect(isUuid(id)).toBe(false);
  });
});
