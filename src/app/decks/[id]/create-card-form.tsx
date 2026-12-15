"use client";

import { useActionState, useEffect, useRef, type Ref } from "react";
import { createCard, type CreateCardState } from "./actions";

const initialState: CreateCardState = {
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
      <CardField
        name="front"
        label="Front (question)"
        typed={state.typed.front}
        error={state.errors.front}
        pending={pending}
        ref={frontRef}
      />
      <CardField
        name="back"
        label="Back (answer)"
        typed={state.typed.back}
        error={state.errors.back}
        pending={pending}
      />
      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-indigo-700 px-4 py-2 font-medium text-white hover:bg-indigo-800 disabled:opacity-60"
      >
        {pending ? "Adding…" : "Add card"}
      </button>
      <p aria-live="polite" className="text-sm text-red-700">
        {state.saveError}
      </p>
    </form>
  );
}

type CardFieldProps = {
  name: "front" | "back";
  label: string;
  typed: string;
  error: string | null;
  pending: boolean;
  ref?: Ref<HTMLInputElement>;
};

function CardField(props: CardFieldProps) {
  const { name, label, typed, error, pending, ref } = props;

  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium">
        {label}
      </label>
      {/* React resets the form after the action; defaultValue restores the text. */}
      <input
        ref={ref}
        id={name}
        name={name}
        type="text"
        autoComplete="off"
        defaultValue={typed}
        // The reset would wipe anything typed while saving.
        readOnly={pending}
        aria-invalid={error !== null}
        aria-describedby={`${name}-error`}
        className="mt-1 w-full rounded-md border border-slate-400 bg-white px-3 py-2 aria-invalid:border-red-700"
      />
      <p
        id={`${name}-error`}
        aria-live="polite"
        className="mt-1 text-sm text-red-700"
      >
        {error}
      </p>
    </div>
  );
}
