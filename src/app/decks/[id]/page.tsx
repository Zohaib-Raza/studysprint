import Link from "next/link";
import { notFound } from "next/navigation";
import { primaryButton, textLink } from "@/app/ui/button-styles";
import { listCards } from "@/data/cards";
import { getDeck } from "@/data/decks";
import { isUuid } from "@/domain/uuid";
import { BoxTray } from "./box-tray";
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
      <Link href="/" className={textLink}>
        All decks
      </Link>
      <DeckHeading deck={deck} />

      <BoxTray cards={cards} />

      <Link
        href={`/decks/${deck.id}/study`}
        className={`mt-4 flex items-center justify-center sm:inline-flex ${primaryButton}`}
      >
        Study this deck
      </Link>

      <h3 className="mt-8 mb-3 text-xl font-bold">Add a card</h3>
      <CreateCardForm deckId={deck.id} />

      <h3 className="mt-8 text-xl font-bold">Cards</h3>
      {cards.length === 0 ? (
        <p className="mt-3 text-muted">
          No cards yet. Add your first one above.
        </p>
      ) : (
        <ul className="mt-3 space-y-2">
          {cards.map((card) => (
            <li
              key={card.id}
              className="rounded-lg border border-line bg-card px-4 py-3"
            >
              <CardItem card={card} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
