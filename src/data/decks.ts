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

/** Returns null when there is no deck with this id. */
export async function getDeck(id: string): Promise<Deck | null> {
  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name")
    .eq("id", id)
    .maybeSingle()
    .overrideTypes<Deck, { merge: false }>();
  if (error) throw new Error(`Could not load deck: ${error.message}`);
  return data;
}

export async function updateDeckName(id: string, name: string): Promise<void> {
  const { data, error } = await getSupabase()
    .from("decks")
    .update({ name })
    .eq("id", id)
    .select("id");
  if (error) throw new Error(`Could not rename deck: ${error.message}`);
  if (data.length === 0) throw new Error("Could not rename deck: not found");
}
