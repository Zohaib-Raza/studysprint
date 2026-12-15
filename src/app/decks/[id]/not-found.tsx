import Link from "next/link";
import { textLink } from "@/app/ui/button-styles";

export default function DeckNotFound() {
  return (
    <>
      <h2 className="text-2xl font-bold">Deck not found</h2>
      <p className="mt-3 text-muted">
        This link doesn&apos;t match any deck.
      </p>
      <Link href="/" className={`mt-2 ${textLink}`}>
        See all decks
      </Link>
    </>
  );
}
