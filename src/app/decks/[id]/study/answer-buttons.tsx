import { primaryButton, secondaryButton } from "@/app/ui/button-styles";

type AnswerButtonsProps = {
  flipped: boolean;
  saving: boolean;
  onFlip: () => void;
  onAnswer: (correct: boolean) => void;
};

const large = "min-h-14 w-full text-lg";

export function AnswerButtons(props: AnswerButtonsProps) {
  const { flipped, saving, onFlip, onAnswer } = props;

  if (!flipped) {
    return (
      <div className="mt-4">
        <button
          type="button"
          onClick={onFlip}
          className={`${primaryButton} ${large}`}
        >
          Show answer
        </button>
      </div>
    );
  }

  return (
    <div className="mt-4 grid grid-cols-2 gap-3">
      <button
        type="button"
        disabled={saving}
        onClick={() => onAnswer(false)}
        className={`${secondaryButton} ${large}`}
      >
        Missed it
      </button>
      <button
        type="button"
        disabled={saving}
        onClick={() => onAnswer(true)}
        className={`${primaryButton} ${large}`}
      >
        Got it
      </button>
    </div>
  );
}
