-- Renaming decks and editing cards. Each grant covers only the text columns.
grant update (name) on table public.decks to service_role;
grant update (front, back) on table public.cards to service_role;
