"use client";

import { useActionState, useLayoutEffect } from "react";
import { EditFormButtons } from "@/app/ui/edit-form-buttons";
import { useEditing } from "@/app/ui/use-editing";
import type { Card } from "@/data/cards";
import { editCard } from "./actions";
import { CardFields } from "./card-fields";

export function CardItem({ card }: { card: Card }) {
  const { editing, returnFocus, open, close } = useEditing();

  if (editing) return <EditCardForm card={card} onClose={close} />;

  return (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0 wrap-anywhere">
        <p className="font-medium">{card.front}</p>
        <p className="mt-1 text-slate-600">{card.back}</p>
      </div>
      <div className="flex shrink-0 gap-4 text-sm">
        <span className="text-slate-600">Box {card.box}</span>
        <button
          type="button"
          autoFocus={returnFocus}
          onClick={open}
          aria-label={`Edit card: ${card.front}`}
          className="text-indigo-700 underline"
        >
          Edit
        </button>
      </div>
    </div>
  );
}

type EditCardFormProps = { card: Card; onClose: () => void };

function EditCardForm({ card, onClose }: EditCardFormProps) {
  const [state, formAction, pending] = useActionState(
    editCard.bind(null, card.id),
    {
      typed: { front: card.front, back: card.back },
      errors: { front: null, back: null },
      saveError: null,
      saved: false,
    },
  );

  // Closes before the browser paints, so the cleared form is never seen.
  useLayoutEffect(() => {
    if (state.saved) onClose();
  }, [state, onClose]);

  return (
    <form action={formAction} className="space-y-3">
      <CardFields state={state} pending={pending} autoFocus />
      <EditFormButtons pending={pending} onCancel={onClose} />
    </form>
  );
}
