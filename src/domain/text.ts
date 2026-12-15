/** Anything that isn't text counts as empty. */
export function trimText(input: unknown): string {
  return typeof input === "string" ? input.trim() : "";
}

/** Spread counts code points, matching char_length in Postgres. */
export function isLongerThan(text: string, max: number): boolean {
  return [...text].length > max;
}
