# Expense Tracker

A modern expense tracking web app built with React, Vite, TypeScript, Tailwind CSS, and Supabase. It helps users manage transactions, track spending by category, view dashboard insights, and connect securely to their own Supabase-backed data.

## Tech Stack

- React
- Vite
- TypeScript
- Tailwind CSS
- Supabase

## Installation

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd TrackStack
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

## Environment Variables Setup

Create a `.env` file in the project root and add the following:

```env
VITE_SUPABASE_URL=your_url
VITE_SUPABASE_ANON_KEY=your_key
```

### Where to get these values

1. Open your Supabase project dashboard.
2. Go to `Project Settings`.
3. Open the `API` section.
4. Copy:
   - `Project URL` and use it as `VITE_SUPABASE_URL`
   - `anon public` key and use it as `VITE_SUPABASE_ANON_KEY`
5. Paste both values into your `.env` file.

After updating `.env`, restart the dev server if it is already running.

## Supabase Setup

### 1. Create a new Supabase project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign in and create a new project
3. Wait for the database to finish provisioning

### 2. Get your API credentials

1. Open the project
2. Go to `Project Settings` → `API`
3. Copy the project URL
4. Copy the `anon public` key
5. Add both values to the `.env` file

## Database Setup

Run the following SQL inside the Supabase SQL Editor to create the `transactions` table:

```sql
create extension if not exists "pgcrypto";

create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  amount numeric(12, 2) not null,
  type text not null check (type in ('income', 'expense')),
  category text not null,
  date timestamptz not null default now(),
  created_at timestamptz not null default now()
);
```

### Enable Row Level Security (RLS)

Run:

```sql
alter table public.transactions enable row level security;
```

### Add a basic policy so users can only access their own data

```sql
create policy "Users can view their own transactions"
on public.transactions
for select
to authenticated
using (auth.uid() = user_id);

create policy "Users can insert their own transactions"
on public.transactions
for insert
to authenticated
with check (auth.uid() = user_id);

create policy "Users can update their own transactions"
on public.transactions
for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Users can delete their own transactions"
on public.transactions
for delete
to authenticated
using (auth.uid() = user_id);
```

If your project includes more tables like `budgets`, you should enable RLS and add similar policies there too.

## Running the Project

Start the app with:

```bash
npm run dev
```

Vite will print a local development URL in the terminal, usually:

```bash
http://localhost:5173
```

Open that URL in your browser.

## Features

- Add transactions
- Edit transactions
- Delete transactions
- Track expenses by category
- View dashboard summaries
- Visualize data with charts

## Folder Structure

```text
src/
  components/
  context/
  hooks/
  lib/
  pages/
  services/
  store/
  types/
supabase/
  schema.sql
```

## Troubleshooting

### Environment variables are not working

- Make sure the file is named exactly `.env`
- Make sure the variables start with `VITE_`
- Restart the dev server after editing `.env`
- Check for extra spaces or quotes in the values

### Supabase connection errors

- Verify that `VITE_SUPABASE_URL` is correct
- Verify that `VITE_SUPABASE_ANON_KEY` is correct
- Make sure your Supabase project is active
- Confirm the table exists in the database
- Confirm RLS policies allow authenticated users to access their own rows

### App loads but data does not appear

- Check whether the logged-in user has rows in the `transactions` table
- Make sure `user_id` values match the authenticated user's `auth.users.id`
- Verify that the RLS policies were created successfully

## Scripts

```bash
npm run dev
npm run build
npm run lint
```

## Notes

- Use the `.env.example` file as a reference when creating your local `.env`
- For the full project schema used by this app, see [supabase/schema.sql](./supabase/schema.sql)
