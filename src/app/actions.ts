"use server";

import { refresh } from "next/cache";
import { insertDeck } from "@/data/decks";
import { validateDeckName } from "@/domain/deck";

export type CreateDeckState = { name: string; error: string | null };

export async function createDeck(
  _previous: CreateDeckState,
  formData: FormData,
): Promise<CreateDeckState> {
  const input = formData.get("name");
  const typed = typeof input === "string" ? input : "";

  const result = validateDeckName(input);
  if (!result.ok) return { name: typed, error: result.error };

  try {
    await insertDeck(result.value);
  } catch (error) {
    console.error(error);
    return { name: typed, error: "Couldn't save the deck. Please try again." };
  }

  refresh();
  return { name: "", error: null };
}
