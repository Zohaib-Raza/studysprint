"use client";

import { useActionState } from "react";
import { createDeck, type DeckFormState } from "./actions";
import { primaryButton } from "./ui/button-styles";
import { TextField } from "./ui/text-field";

const initialState: DeckFormState = { name: "", error: null, saved: false };

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(createDeck, initialState);

  return (
    <form action={formAction}>
      <TextField
        name="name"
        label="Deck name"
        typed={state.name}
        error={state.error}
        pending={pending}
      >
        <button type="submit" disabled={pending} className={primaryButton}>
          {pending ? "Creating…" : "Create deck"}
        </button>
      </TextField>
    </form>
  );
}
