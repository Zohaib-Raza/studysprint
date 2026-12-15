"use server";

import { refresh } from "next/cache";
import { insertDeck, updateDeckName } from "@/data/decks";
import { validateDeckName } from "@/domain/deck";
import { isUuid } from "@/domain/uuid";

export type DeckFormState = {
  name: string;
  error: string | null;
  saved: boolean;
};

export async function createDeck(
  _previous: DeckFormState,
  formData: FormData,
): Promise<DeckFormState> {
  return saveDeckName(formData, insertDeck);
}

export async function renameDeck(
  deckId: string,
  _previous: DeckFormState,
  formData: FormData,
): Promise<DeckFormState> {
  return saveDeckName(formData, async (name) => {
    // The id comes from the browser, so it can't be trusted.
    if (!isUuid(deckId)) throw new Error("Malformed deck id");
    await updateDeckName(deckId, name);
  });
}

async function saveDeckName(
  formData: FormData,
  save: (name: string) => Promise<void>,
): Promise<DeckFormState> {
  const input = formData.get("name");
  const typed = typeof input === "string" ? input : "";

  const result = validateDeckName(input);
  if (!result.ok) return { name: typed, error: result.error, saved: false };

  try {
    await save(result.value);
  } catch (error) {
    console.error(error);
    const message = "Couldn't save the deck. Please try again.";
    return { name: typed, error: message, saved: false };
  }

  refresh();
  return { name: "", error: null, saved: true };
}
