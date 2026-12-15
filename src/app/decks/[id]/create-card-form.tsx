"use client";

import { useActionState, useEffect, useRef } from "react";
import { primaryButton } from "@/app/ui/button-styles";
import { createCard, type CardFormState } from "./actions";
import { CardFields } from "./card-fields";

const initialState: CardFormState = {
  typed: { front: "", back: "" },
  errors: { front: null, back: null },
  saveError: null,
  saved: false,
};

export function CreateCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(
    createCard.bind(null, deckId),
    initialState,
  );
  const frontRef = useRef<HTMLInputElement>(null);

  // After a save, go back to the front field, ready for the next card.
  useEffect(() => {
    if (state.saved) frontRef.current?.focus();
  }, [state]);

  return (
    <form action={formAction} className="space-y-3">
      <CardFields state={state} pending={pending} frontRef={frontRef} />
      <button type="submit" disabled={pending} className={primaryButton}>
        {pending ? "Adding…" : "Add card"}
      </button>
    </form>
  );
}
