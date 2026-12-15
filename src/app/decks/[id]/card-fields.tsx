import type { Ref } from "react";
import { TextField } from "@/app/ui/text-field";
import type { CardFormState } from "./actions";

type CardFieldsProps = {
  state: CardFormState;
  pending: boolean;
  autoFocus?: boolean;
  frontRef?: Ref<HTMLInputElement>;
};

/** The front and back fields, shared by the add and edit forms. */
export function CardFields(props: CardFieldsProps) {
  const { state, pending, autoFocus, frontRef } = props;

  return (
    <>
      <TextField
        name="front"
        label="Front (question)"
        typed={state.typed.front}
        error={state.errors.front}
        pending={pending}
        autoFocus={autoFocus}
        ref={frontRef}
      />
      <TextField
        name="back"
        label="Back (answer)"
        typed={state.typed.back}
        error={state.errors.back}
        pending={pending}
      />
      <p aria-live="polite" className="text-sm text-red-700">
        {state.saveError}
      </p>
    </>
  );
}
