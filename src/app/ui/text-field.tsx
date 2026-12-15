import { useId, type ReactNode, type Ref } from "react";

type TextFieldProps = {
  name: string;
  label: string;
  typed: string;
  error: string | null;
  pending: boolean;
  autoFocus?: boolean;
  ref?: Ref<HTMLInputElement>;
  /** Shown beside the input, such as a submit button. */
  children?: ReactNode;
};

export function TextField(props: TextFieldProps) {
  const { name, label, typed, error, pending, autoFocus, ref, children } = props;
  // Several forms can be open at once, so the name alone isn't unique.
  const id = useId();

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
      </label>
      <div className="mt-1 flex gap-2">
        {/* React resets the form after the action; defaultValue restores the text. */}
        <input
          ref={ref}
          id={id}
          name={name}
          type="text"
          autoComplete="off"
          autoFocus={autoFocus}
          defaultValue={typed}
          // The reset would wipe anything typed while saving.
          readOnly={pending}
          aria-invalid={error !== null}
          aria-describedby={`${id}-error`}
          className="min-w-0 flex-1 rounded-md border border-slate-400 bg-white px-3 py-2 aria-invalid:border-red-700"
        />
        {children}
      </div>
      <p
        id={`${id}-error`}
        aria-live="polite"
        className="mt-1 text-sm text-red-700"
      >
        {error}
      </p>
    </div>
  );
}
