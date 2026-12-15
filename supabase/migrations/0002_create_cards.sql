create table public.cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references public.decks (id),
  front text not null,
  back text not null,
  box integer not null default 1,
  created_at timestamptz not null default now(),
  -- Same rules as validateCard in src/domain/card.ts.
  constraint cards_front_not_blank check (front ~ '\S'),
  constraint cards_front_max_length check (char_length(front) <= 200),
  constraint cards_back_not_blank check (back ~ '\S'),
  constraint cards_back_max_length check (char_length(back) <= 200),
  constraint cards_box_range check (box between 1 and 5)
);

create index cards_deck_id_idx on public.cards (deck_id);

-- No policies on purpose: only the server, using the secret key, reads or writes.
alter table public.cards enable row level security;

grant select, insert on table public.cards to service_role;
