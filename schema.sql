-- UFAR Student Portal: run this entire file in Supabase SQL Editor.
-- Students can only read/write their own student_data row.
-- Admin role must be assigned manually by the project owner.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  role text not null default 'student' check (role in ('student','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.student_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.student_data enable row level security;

create or replace function public.is_portal_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

drop policy if exists "profile self read" on public.profiles;
create policy "profile self read" on public.profiles
for select to authenticated using (id = auth.uid() or public.is_portal_admin());

drop policy if exists "student data own select" on public.student_data;
create policy "student data own select" on public.student_data
for select to authenticated using (user_id = auth.uid() or public.is_portal_admin());

drop policy if exists "student data own insert" on public.student_data;
create policy "student data own insert" on public.student_data
for insert to authenticated with check (user_id = auth.uid());

drop policy if exists "student data own update" on public.student_data;
create policy "student data own update" on public.student_data
for update to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, role)
  values (new.id, new.email, 'student')
  on conflict (id) do update set email = excluded.email;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

-- Promote YOUR account to admin only after registering it.
-- Replace the email below, then run this statement separately:
-- update public.profiles set role = 'admin' where email = 'YOUR_ADMIN_EMAIL';
