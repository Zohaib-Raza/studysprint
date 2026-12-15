import "server-only";
import { getSupabase } from "./supabase";

export type Deck = { id: string; name: string };

/** Newest first, so a deck you just created is at the top. */
export async function listDecks(): Promise<Deck[]> {
  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name")
    .order("created_at", { ascending: false })
    .order("id")
    .overrideTypes<Deck[], { merge: false }>();
  if (error) throw new Error(`Could not list decks: ${error.message}`);
  return data;
}

export async function insertDeck(name: string): Promise<void> {
  const { error } = await getSupabase().from("decks").insert({ name });
  if (error) throw new Error(`Could not create deck: ${error.message}`);
}
