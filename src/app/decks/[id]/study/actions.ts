"use server";

import { refresh } from "next/cache";
import { getCardBox, updateCardBox } from "@/data/cards";
import { nextBox } from "@/domain/box";
import { isUuid } from "@/domain/uuid";

/** Returns whether the answer was saved. */
export async function recordAnswer(
  cardId: string,
  correct: boolean,
): Promise<boolean> {
  try {
    // Both values come from the browser, so they can't be trusted.
    if (!isUuid(cardId) || typeof correct !== "boolean") {
      throw new Error("Malformed answer");
    }
    const box = await getCardBox(cardId);
    if (box === null) throw new Error("Card not found");
    await updateCardBox(cardId, nextBox(box, correct));
  } catch (error) {
    console.error(error);
    return false;
  }

  // Updates the boxes for "Study again" and for going back to the deck.
  refresh();
  return true;
}
