"use client";

import { useActionState, useLayoutEffect } from "react";
import { textLink } from "@/app/ui/button-styles";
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
        <p className="text-lg font-medium">{card.front}</p>
        <p className="mt-1 text-muted">{card.back}</p>
      </div>
      <div className="-my-2 flex shrink-0 items-center gap-3 sm:gap-4">
        <span className="text-sm text-muted">Box {card.box}</span>
        <button
          type="button"
          autoFocus={returnFocus}
          onClick={open}
          aria-label={`Edit card: ${card.front}`}
          className={`px-1 ${textLink}`}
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
