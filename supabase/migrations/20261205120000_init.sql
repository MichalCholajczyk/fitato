-- Fitato: schemat początkowy (profile i wpisy w dzienniku).
-- Każdy użytkownik widzi i zmienia wyłącznie własne dane (RLS).

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text check (char_length(display_name) between 1 and 40),
  sex text not null check (sex in ('female', 'male')),
  birth_date date not null check (birth_date >= date '1900-01-01'),
  height_cm numeric(5, 1) not null check (height_cm between 100 and 250),
  weight_kg numeric(5, 1) not null check (weight_kg between 30 and 300),
  activity_level smallint not null check (activity_level between 1 and 5),
  goal text not null check (goal in ('lose', 'maintain', 'gain')),
  kcal_target integer not null check (kcal_target between 800 and 10000),
  protein_g_target integer not null check (protein_g_target between 0 and 2000),
  fat_g_target integer not null check (fat_g_target between 0 and 2000),
  carbs_g_target integer not null check (carbs_g_target between 0 and 2000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.food_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  eaten_on date not null,
  meal text not null check (meal in ('breakfast', 'second_breakfast', 'lunch', 'snack', 'dinner')),
  name text not null check (char_length(name) between 1 and 120),
  portion text check (char_length(portion) <= 60),
  kcal integer not null check (kcal between 0 and 5000),
  protein_g numeric(6, 1) not null check (protein_g between 0 and 500),
  fat_g numeric(6, 1) not null check (fat_g between 0 and 500),
  carbs_g numeric(6, 1) not null check (carbs_g between 0 and 500),
  source text not null check (source in ('ai_photo', 'ai_text', 'manual')),
  created_at timestamptz not null default now()
);

create index food_entries_user_day_idx on public.food_entries (user_id, eaten_on);

-- updated_at ustawiane przez bazę, żeby nie zależeć od zegara przeglądarki
create function public.set_updated_at() returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

-- Dostęp przez API tylko dla zalogowanych; resztę ograniczają polityki RLS poniżej.
grant select, insert, update, delete on public.profiles to authenticated;
grant select, insert, update, delete on public.food_entries to authenticated;

alter table public.profiles enable row level security;
alter table public.food_entries enable row level security;

create policy "profil: odczyt własnego" on public.profiles
  for select to authenticated using ((select auth.uid()) = id);
create policy "profil: utworzenie własnego" on public.profiles
  for insert to authenticated with check ((select auth.uid()) = id);
create policy "profil: zmiana własnego" on public.profiles
  for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
create policy "profil: usunięcie własnego" on public.profiles
  for delete to authenticated using ((select auth.uid()) = id);

create policy "wpisy: odczyt własnych" on public.food_entries
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "wpisy: dodanie własnych" on public.food_entries
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "wpisy: zmiana własnych" on public.food_entries
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "wpisy: usunięcie własnych" on public.food_entries
  for delete to authenticated using ((select auth.uid()) = user_id);
