import { primaryButton, secondaryButton } from "./button-styles";

type EditFormButtonsProps = { pending: boolean; onCancel: () => void };

export function EditFormButtons({ pending, onCancel }: EditFormButtonsProps) {
  return (
    <div className="flex gap-2">
      <button type="submit" disabled={pending} className={primaryButton}>
        {pending ? "Saving…" : "Save"}
      </button>
      <button
        type="button"
        disabled={pending}
        onClick={onCancel}
        className={secondaryButton}
      >
        Cancel
      </button>
    </div>
  );
}
