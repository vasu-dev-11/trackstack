create extension if not exists "pgcrypto";

create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  amount numeric(12, 2) not null check (amount >= 0),
  type text not null check (type in ('income', 'expense')),
  category text not null,
  date timestamptz not null default timezone('utc', now()),
  created_at timestamptz not null default timezone('utc', now()),
  is_recurring boolean not null default false,
  recurring_interval text check (recurring_interval in ('monthly')),
  next_occurrence_at timestamptz,
  source_transaction_id uuid references public.transactions(id) on delete set null
);

create table if not exists public.budgets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  category text not null,
  limit_amount numeric(12, 2) not null check (limit_amount >= 0),
  created_at timestamptz not null default timezone('utc', now()),
  unique (user_id, category)
);

create index if not exists transactions_user_id_idx on public.transactions (user_id);
create index if not exists transactions_user_id_date_idx on public.transactions (user_id, date desc);
create index if not exists budgets_user_id_idx on public.budgets (user_id);

alter table public.transactions enable row level security;
alter table public.budgets enable row level security;

create policy "Users can view their transactions"
on public.transactions
for select
to authenticated
using (auth.uid() = user_id);

create policy "Users can insert their transactions"
on public.transactions
for insert
to authenticated
with check (auth.uid() = user_id);

create policy "Users can update their transactions"
on public.transactions
for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Users can delete their transactions"
on public.transactions
for delete
to authenticated
using (auth.uid() = user_id);

create policy "Users can view their budgets"
on public.budgets
for select
to authenticated
using (auth.uid() = user_id);

create policy "Users can insert their budgets"
on public.budgets
for insert
to authenticated
with check (auth.uid() = user_id);

create policy "Users can update their budgets"
on public.budgets
for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Users can delete their budgets"
on public.budgets
for delete
to authenticated
using (auth.uid() = user_id);

alter publication supabase_realtime add table public.transactions;
alter publication supabase_realtime add table public.budgets;

insert into storage.buckets (id, name, public)
values ('exports', 'exports', false)
on conflict (id) do nothing;

create policy "Users can read their CSV exports"
on storage.objects
for select
to authenticated
using (bucket_id = 'exports' and auth.uid()::text = (storage.foldername(name))[1]);

create policy "Users can upload their CSV exports"
on storage.objects
for insert
to authenticated
with check (bucket_id = 'exports' and auth.uid()::text = (storage.foldername(name))[1]);

create policy "Users can update their CSV exports"
on storage.objects
for update
to authenticated
using (bucket_id = 'exports' and auth.uid()::text = (storage.foldername(name))[1]);
