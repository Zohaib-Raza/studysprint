import Link from "next/link";
import { notFound } from "next/navigation";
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
        className="text-sm text-indigo-700 underline"
      >
        Back to deck
      </Link>
      <h2 className="mt-2 mb-4 text-2xl font-semibold wrap-anywhere">
        {deck.name}
      </h2>
      {cards.length === 0 ? (
        <p className="text-slate-600">Add a card first.</p>
      ) : (
        <StudySession cards={orderForStudy(cards)} />
      )}
    </>
  );
}
