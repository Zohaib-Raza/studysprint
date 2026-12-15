import "server-only";
import type { CardText } from "@/domain/card";
import { getSupabase } from "./supabase";

export type Card = CardText & { id: string; box: number };

/** Newest first, so a card you just added is at the top. */
export async function listCards(deckId: string): Promise<Card[]> {
  const { data, error } = await getSupabase()
    .from("cards")
    .select("id, front, back, box")
    .eq("deck_id", deckId)
    .order("created_at", { ascending: false })
    .order("id")
    .overrideTypes<Card[], { merge: false }>();
  if (error) throw new Error(`Could not list cards: ${error.message}`);
  return data;
}

/** The database puts new cards in box 1. */
export async function insertCard(deckId: string, card: CardText): Promise<void> {
  const { error } = await getSupabase()
    .from("cards")
    .insert({ deck_id: deckId, front: card.front, back: card.back });
  if (error) throw new Error(`Could not create card: ${error.message}`);
}
