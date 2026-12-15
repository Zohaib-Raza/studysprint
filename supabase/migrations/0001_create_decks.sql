create table public.decks (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz not null default now(),
  -- Same rules as validateDeckName in src/domain/deck.ts.
  constraint decks_name_not_blank check (name ~ '\S'),
  constraint decks_name_max_length check (char_length(name) <= 100)
);

-- No policies on purpose: only the server, using the secret key, reads or writes.
alter table public.decks enable row level security;

grant select, insert on table public.decks to service_role;
