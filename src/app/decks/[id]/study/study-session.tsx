"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { primaryButton } from "@/app/ui/button-styles";
import type { Card } from "@/data/cards";
import { recordAnswer } from "./actions";
import { AnswerButtons } from "./answer-buttons";
import { FlashCard } from "./flash-card";

type StudySessionProps = { deckName: string; cards: Card[] };

export function StudySession({ deckName, cards }: StudySessionProps) {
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
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="min-w-0 text-xl font-bold wrap-anywhere">{deckName}</h2>
        {card && (
          <p className="shrink-0 text-muted">
            Card {position + 1} of {queue.length}
          </p>
        )}
      </div>
      {card ? (
        <>
          {/* The key gives each card a fresh start, so it never turns back over. */}
          <FlashCard
            key={card.id}
            front={card.front}
            back={card.back}
            flipped={flipped}
            onFlip={() => setFlipped(true)}
          />
          <AnswerButtons
            flipped={flipped}
            saving={saving}
            onFlip={() => setFlipped(true)}
            onAnswer={answer}
          />
          <p aria-live="polite" className="mt-3 text-center text-danger">
            {failed && "Couldn't save your answer. Please try again."}
          </p>
        </>
      ) : (
        <div className="mt-12 text-center">
          <p className="text-3xl font-bold">
            {right} right, {missed} missed
          </p>
          <button
            type="button"
            onClick={studyAgain}
            className={`mt-6 ${primaryButton}`}
          >
            Study again
          </button>
        </div>
      )}
    </div>
  );
}
