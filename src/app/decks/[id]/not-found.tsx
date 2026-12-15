import Link from "next/link";

export default function DeckNotFound() {
  return (
    <>
      <h2 className="text-lg font-semibold">Deck not found</h2>
      <p className="mt-3 text-slate-600">
        This link doesn&apos;t match any deck.
      </p>
      <Link href="/" className="mt-3 inline-block text-indigo-700 underline">
        See all decks
      </Link>
    </>
  );
}
