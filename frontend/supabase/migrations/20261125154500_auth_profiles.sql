create table public.admin_email_allowlist (
  email text primary key check (email = lower(email)),
  created_at timestamptz not null default now()
);

alter table public.admin_email_allowlist enable row level security;
revoke all on table public.admin_email_allowlist from anon, authenticated;

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  nome text not null,
  cargo text not null default 'Colaborador',
  role text not null default 'usuario' check (role in ('admin', 'usuario')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
revoke all on table public.profiles from anon, authenticated;
grant select on table public.profiles to authenticated;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid())
      and role = 'admin'
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

create policy "Users read their profile and admins read all profiles"
on public.profiles
for select
to authenticated
using ((select auth.uid()) = id or (select public.is_admin()));

create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  novo_nome text;
  novo_cargo text;
  novo_role text;
begin
  novo_nome := coalesce(
    nullif(new.raw_user_meta_data ->> 'nome', ''),
    split_part(coalesce(new.email, ''), '@', 1)
  );
  novo_cargo := coalesce(nullif(new.raw_user_meta_data ->> 'cargo', ''), 'Colaborador');

  select case
    when exists (
      select 1
      from public.admin_email_allowlist
      where email = lower(coalesce(new.email, ''))
    ) then 'admin'
    else 'usuario'
  end
  into novo_role;

  insert into public.profiles (id, email, nome, cargo, role)
  values (new.id, lower(new.email), novo_nome, novo_cargo, novo_role);

  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_auth_user();
