import Link from "next/link";
import { connection } from "next/server";
import { listDecks } from "@/data/decks";
import { CreateDeckForm } from "./create-deck-form";

export default async function DecksPage() {
  await connection(); // Read current decks on every request.
  const decks = await listDecks();

  return (
    <>
      <CreateDeckForm />
      <h2 className="mt-8 text-2xl font-bold">Decks</h2>
      {decks.length === 0 ? (
        <p className="mt-3 text-muted">
          No decks yet. Type a name above and create your first one.
        </p>
      ) : (
        <ul className="mt-3 space-y-2">
          {decks.map((deck) => (
            <li key={deck.id}>
              <Link
                href={`/decks/${deck.id}`}
                className="block rounded-lg border border-line bg-card px-4 py-4 text-lg wrap-anywhere hover:border-accent"
              >
                {deck.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
