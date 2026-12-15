import Link from "next/link";
import { notFound } from "next/navigation";
import { primaryButton } from "@/app/ui/button-styles";
import { listCards } from "@/data/cards";
import { getDeck } from "@/data/decks";
import { countByBox } from "@/domain/box";
import { isUuid } from "@/domain/uuid";
import { CardItem } from "./card-item";
import { CreateCardForm } from "./create-card-form";
import { DeckHeading } from "./deck-heading";

export default async function DeckPage({ params }: PageProps<"/decks/[id]">) {
  const { id } = await params;
  if (!isUuid(id)) notFound();

  const [deck, cards] = await Promise.all([getDeck(id), listCards(id)]);
  if (!deck) notFound();

  return (
    <>
      <Link href="/" className="text-sm text-indigo-700 underline">
        All decks
      </Link>
      <DeckHeading deck={deck} />

      <ul aria-label="Cards in each box" className="mt-4 grid grid-cols-5 gap-2">
        {countByBox(cards).map(({ box, count }) => (
          <li
            key={box}
            className="rounded-md border border-slate-200 bg-white py-2 text-center"
          >
            <p className="text-sm text-slate-600">Box {box}</p>
            <p className="text-lg font-semibold">{count}</p>
          </li>
        ))}
      </ul>

      <Link
        href={`/decks/${deck.id}/study`}
        className={`mt-4 inline-block ${primaryButton}`}
      >
        Study this deck
      </Link>

      <h3 className="mt-8 mb-3 text-lg font-semibold">Add a card</h3>
      <CreateCardForm deckId={deck.id} />

      <h3 className="mt-8 text-lg font-semibold">Cards</h3>
      {cards.length === 0 ? (
        <p className="mt-3 text-slate-600">
          No cards yet. Add your first one above.
        </p>
      ) : (
        <ul className="mt-3 space-y-2">
          {cards.map((card) => (
            <li
              key={card.id}
              className="rounded-md border border-slate-200 bg-white px-4 py-3"
            >
              <CardItem card={card} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
