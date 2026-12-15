import { isLongerThan, trimText } from "./text";

export type DeckNameResult =
  | { ok: true; value: string }
  | { ok: false; error: string };

const MAX_DECK_NAME_LENGTH = 100;

/** Trims the name first, so whitespace alone counts as empty. */
export function validateDeckName(input: unknown): DeckNameResult {
  const name = trimText(input);
  if (name === "") return { ok: false, error: "Enter a deck name." };
  if (isLongerThan(name, MAX_DECK_NAME_LENGTH)) {
    return {
      ok: false,
      error: `Deck name must be ${MAX_DECK_NAME_LENGTH} characters or fewer.`,
    };
  }
  return { ok: true, value: name };
}
