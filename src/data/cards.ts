import "server-only";
import type { CardText } from "@/domain/card";
import { getSupabase } from "./supabase";

export type Card = CardText & {
  id: string;
  box: number;
  createdAt: string;
};

/** Newest first, so a card you just added is at the top. */
export async function listCards(deckId: string): Promise<Card[]> {
  const { data, error } = await getSupabase()
    .from("cards")
    .select("id, front, back, box, createdAt:created_at")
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

/** Returns null when there is no card with this id. */
export async function getCardBox(id: string): Promise<number | null> {
  const { data, error } = await getSupabase()
    .from("cards")
    .select("box")
    .eq("id", id)
    .maybeSingle()
    .overrideTypes<{ box: number }, { merge: false }>();
  if (error) throw new Error(`Could not load card: ${error.message}`);
  return data?.box ?? null;
}

export async function updateCardBox(id: string, box: number): Promise<void> {
  const { error } = await getSupabase()
    .from("cards")
    .update({ box })
    .eq("id", id);
  if (error) throw new Error(`Could not move card: ${error.message}`);
}

/** Leaves the box alone, so editing a card keeps its progress. */
export async function updateCardText(id: string, card: CardText): Promise<void> {
  const { data, error } = await getSupabase()
    .from("cards")
    .update({ front: card.front, back: card.back })
    .eq("id", id)
    .select("id");
  if (error) throw new Error(`Could not edit card: ${error.message}`);
  if (data.length === 0) throw new Error("Could not edit card: not found");
}
