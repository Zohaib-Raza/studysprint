export type CardText = { front: string; back: string };

export type CardErrors = { front: string | null; back: string | null };

export type CardResult =
  | { ok: true; value: CardText }
  | { ok: false; errors: CardErrors };

const MAX_CARD_TEXT_LENGTH = 200;

function trimText(input: unknown): string {
  return typeof input === "string" ? input.trim() : "";
}

function findError(side: "front" | "back", text: string): string | null {
  if (text === "") return `Enter the ${side} of the card.`;
  // Spread counts code points, matching char_length in Postgres.
  if ([...text].length > MAX_CARD_TEXT_LENGTH) {
    const label = side === "front" ? "Front" : "Back";
    return `${label} must be ${MAX_CARD_TEXT_LENGTH} characters or fewer.`;
  }
  return null;
}

/** Trims both sides first, so whitespace alone counts as empty. */
export function validateCard(front: unknown, back: unknown): CardResult {
  const value = { front: trimText(front), back: trimText(back) };
  const errors = {
    front: findError("front", value.front),
    back: findError("back", value.back),
  };
  if (errors.front || errors.back) return { ok: false, errors };
  return { ok: true, value };
}
