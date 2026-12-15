"use client";

import { useActionState, useLayoutEffect } from "react";
import { renameDeck } from "@/app/actions";
import { EditFormButtons } from "@/app/ui/edit-form-buttons";
import { TextField } from "@/app/ui/text-field";
import { useEditing } from "@/app/ui/use-editing";
import type { Deck } from "@/data/decks";

export function DeckHeading({ deck }: { deck: Deck }) {
  const { editing, returnFocus, open, close } = useEditing();

  if (editing) return <RenameDeckForm deck={deck} onClose={close} />;

  return (
    <div className="mt-2 flex items-baseline justify-between gap-4">
      <h2 className="min-w-0 text-2xl font-semibold wrap-anywhere">
        {deck.name}
      </h2>
      <button
        type="button"
        autoFocus={returnFocus}
        onClick={open}
        className="shrink-0 text-sm text-indigo-700 underline"
      >
        Rename
      </button>
    </div>
  );
}

type RenameDeckFormProps = { deck: Deck; onClose: () => void };

function RenameDeckForm({ deck, onClose }: RenameDeckFormProps) {
  const [state, formAction, pending] = useActionState(
    renameDeck.bind(null, deck.id),
    { name: deck.name, error: null, saved: false },
  );

  // Closes before the browser paints, so the cleared form is never seen.
  useLayoutEffect(() => {
    if (state.saved) onClose();
  }, [state, onClose]);

  return (
    <form action={formAction} className="mt-2 space-y-2">
      <TextField
        name="name"
        label="Deck name"
        typed={state.name}
        error={state.error}
        pending={pending}
        autoFocus
      />
      <EditFormButtons pending={pending} onCancel={onClose} />
    </form>
  );
}
