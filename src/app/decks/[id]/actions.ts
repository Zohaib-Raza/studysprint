"use server";

import { refresh } from "next/cache";
import { insertCard, updateCardText } from "@/data/cards";
import { validateCard, type CardErrors, type CardText } from "@/domain/card";
import { isUuid } from "@/domain/uuid";

export type CardFormState = {
  typed: CardText;
  errors: CardErrors;
  saveError: string | null;
  saved: boolean;
};

const noErrors: CardErrors = { front: null, back: null };

export async function createCard(
  deckId: string,
  _previous: CardFormState,
  formData: FormData,
): Promise<CardFormState> {
  return saveCard(deckId, formData, insertCard);
}

export async function editCard(
  cardId: string,
  _previous: CardFormState,
  formData: FormData,
): Promise<CardFormState> {
  return saveCard(cardId, formData, updateCardText);
}

async function saveCard(
  id: string,
  formData: FormData,
  save: (id: string, card: CardText) => Promise<void>,
): Promise<CardFormState> {
  const typed = {
    front: readText(formData, "front"),
    back: readText(formData, "back"),
  };

  const result = validateCard(typed.front, typed.back);
  if (!result.ok) {
    return { typed, errors: result.errors, saveError: null, saved: false };
  }

  try {
    // The id comes from the browser, so it can't be trusted.
    if (!isUuid(id)) throw new Error("Malformed id");
    await save(id, result.value);
  } catch (error) {
    console.error(error);
    const saveError = "Couldn't save the card. Please try again.";
    return { typed, errors: noErrors, saveError, saved: false };
  }

  refresh();
  return {
    typed: { front: "", back: "" },
    errors: noErrors,
    saveError: null,
    saved: true,
  };
}

function readText(formData: FormData, name: string): string {
  const input = formData.get(name);
  return typeof input === "string" ? input : "";
}
