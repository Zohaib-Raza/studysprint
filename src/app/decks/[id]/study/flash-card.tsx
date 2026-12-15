type FlashCardProps = {
  front: string;
  back: string;
  flipped: boolean;
  onFlip: () => void;
};

const face =
  "col-start-1 row-start-1 flex flex-col items-center justify-center rounded-2xl border border-line bg-card px-5 py-8 text-center shadow-lg shadow-ink/5 backface-hidden wrap-anywhere sm:px-10";

/** Tapping the card is a shortcut; the "Show answer" button does the same. */
export function FlashCard({ front, back, flipped, onFlip }: FlashCardProps) {
  return (
    <div
      onClick={flipped ? undefined : onFlip}
      className={`mt-4 perspective-distant ${flipped ? "" : "cursor-pointer"}`}
    >
      <div
        className={`grid min-h-72 transition-transform duration-400 transform-3d motion-reduce:transition-none sm:min-h-80 ${flipped ? "rotate-y-180" : ""}`}
      >
        <div className={face} aria-hidden={flipped}>
          <p className={`font-semibold ${textSize(front)}`}>{front}</p>
        </div>
        {/* Added only after the flip, so the answer can't be seen early. */}
        {flipped && (
          <div className={`${face} rotate-y-180`}>
            <p className="text-muted">{front}</p>
            <p className={`mt-4 font-semibold ${textSize(back)}`}>{back}</p>
          </div>
        )}
      </div>
    </div>
  );
}

/** Longer text gets smaller, so a full card still fits on a phone. */
function textSize(text: string): string {
  if (text.length <= 40) return "text-3xl sm:text-4xl";
  if (text.length <= 100) return "text-2xl sm:text-3xl";
  return "text-xl sm:text-2xl";
}
