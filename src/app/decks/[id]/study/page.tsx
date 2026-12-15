import Link from "next/link";
import { notFound } from "next/navigation";
import { textLink } from "@/app/ui/button-styles";
import { listCards } from "@/data/cards";
import { getDeck } from "@/data/decks";
import { orderForStudy } from "@/domain/study-order";
import { isUuid } from "@/domain/uuid";
import { StudySession } from "./study-session";

export default async function StudyPage({
  params,
}: PageProps<"/decks/[id]/study">) {
  const { id } = await params;
  if (!isUuid(id)) notFound();

  const [deck, cards] = await Promise.all([getDeck(id), listCards(id)]);
  if (!deck) notFound();

  return (
    <>
      <Link
        href={`/decks/${deck.id}`}
        className={textLink}
      >
        Back to deck
      </Link>
      {cards.length === 0 ? (
        <>
          <h2 className="text-xl font-bold wrap-anywhere">{deck.name}</h2>
          <p className="mt-3 text-muted">Add a card first.</p>
        </>
      ) : (
        <StudySession deckName={deck.name} cards={orderForStudy(cards)} />
      )}
    </>
  );
}
