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
      <h2 className="mt-8 text-lg font-semibold">Decks</h2>
      {decks.length === 0 ? (
        <p className="mt-3 text-slate-600">
          No decks yet. Type a name above and create your first one.
        </p>
      ) : (
        <ul className="mt-3 space-y-2">
          {decks.map((deck) => (
            <li key={deck.id}>
              <Link
                href={`/decks/${deck.id}`}
                className="block rounded-md border border-slate-200 bg-white px-4 py-3 wrap-anywhere hover:border-indigo-700"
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
