"use client";

import { useActionState } from "react";
import { createDeck, type CreateDeckState } from "./actions";

const initialState: CreateDeckState = { name: "", error: null };

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(createDeck, initialState);

  return (
    <form action={formAction}>
      <label htmlFor="name" className="block text-sm font-medium">
        Deck name
      </label>
      <div className="mt-2 flex gap-2">
        {/* React resets the form after the action; defaultValue restores the text. */}
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="off"
          defaultValue={state.name}
          aria-invalid={state.error !== null}
          aria-describedby="name-error"
          className="min-w-0 flex-1 rounded-md border border-slate-400 bg-white px-3 py-2 aria-invalid:border-red-700"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-indigo-700 px-4 py-2 font-medium text-white hover:bg-indigo-800 disabled:opacity-60"
        >
          {pending ? "Creating…" : "Create deck"}
        </button>
      </div>
      <p id="name-error" aria-live="polite" className="mt-2 text-sm text-red-700">
        {state.error}
      </p>
    </form>
  );
}
