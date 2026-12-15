"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import type { Card } from "@/data/cards";
import { recordAnswer } from "./actions";

const primaryButton =
  "rounded-md bg-indigo-700 px-4 py-2 font-medium text-white hover:bg-indigo-800 disabled:opacity-60";
const secondaryButton =
  "rounded-md border border-slate-400 bg-white px-4 py-2 font-medium hover:bg-slate-100 disabled:opacity-60";

export function StudySession({ cards }: { cards: Card[] }) {
  // Saving refreshes `cards`, so keep the order this session started with.
  const [queue, setQueue] = useState(cards);
  const [right, setRight] = useState(0);
  const [missed, setMissed] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [failed, setFailed] = useState(false);
  const [saving, startSaving] = useTransition();
  const panelRef = useRef<HTMLDivElement>(null);

  const position = right + missed;
  const card = queue[position];

  // The button just pressed disappears, so move keyboard focus to the new content.
  useEffect(() => {
    panelRef.current?.focus();
  }, [position, flipped]);

  function answer(correct: boolean) {
    setFailed(false);
    startSaving(async () => {
      // A lost connection rejects instead of returning false.
      const saved = await recordAnswer(card.id, correct).catch(() => false);
      startSaving(() => {
        if (!saved) return setFailed(true);
        if (correct) setRight(right + 1);
        else setMissed(missed + 1);
        setFlipped(false);
      });
    });
  }

  function studyAgain() {
    setQueue(cards);
    setRight(0);
    setMissed(0);
  }

  return (
    <div ref={panelRef} tabIndex={-1} className="outline-none">
      {card ? (
        <>
          <p className="text-sm text-slate-600">
            Card {position + 1} of {queue.length}
          </p>
          <div className="mt-2 rounded-md border border-slate-200 bg-white px-6 py-10 text-center wrap-anywhere">
            <p className="text-xl font-medium">{card.front}</p>
            {flipped && (
              <p className="mt-6 border-t border-slate-200 pt-6 text-xl">
                {card.back}
              </p>
            )}
          </div>
          <div className="mt-4 flex justify-center gap-3">
            {flipped ? (
              <>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => answer(false)}
                  className={secondaryButton}
                >
                  Missed it
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => answer(true)}
                  className={primaryButton}
                >
                  Got it
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setFlipped(true)}
                className={primaryButton}
              >
                Show answer
              </button>
            )}
          </div>
          <p
            aria-live="polite"
            className="mt-3 text-center text-sm text-red-700"
          >
            {failed && "Couldn't save your answer. Please try again."}
          </p>
        </>
      ) : (
        <>
          <p className="text-xl font-medium">
            {right} right, {missed} missed
          </p>
          <button
            type="button"
            onClick={studyAgain}
            className={`mt-4 ${primaryButton}`}
          >
            Study again
          </button>
        </>
      )}
    </div>
  );
}
