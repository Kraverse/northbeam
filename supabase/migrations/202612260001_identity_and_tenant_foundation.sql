-- Northbeam identity and tenant foundation.
-- Apply only to a dedicated Northbeam Supabase project (Mumbai / ap-south-1).
-- This migration is intentionally not applied to the unrelated Dhobixpert project.

create type public.workspace_role as enum ('employee', 'staff', 'admin');
create type public.membership_status as enum ('active', 'invited', 'suspended');

create table public.workspaces (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) between 2 and 120),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  email_domain text,
  created_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint workspaces_email_domain_format check (
    email_domain is null or email_domain = lower(email_domain)
  )
);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.memberships (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.workspace_role not null default 'employee',
  status public.membership_status not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (workspace_id, user_id)
);

create table public.workspace_invites (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  email text not null check (email = lower(trim(email))),
  role public.workspace_role not null default 'employee',
  token_hash text not null unique check (token_hash ~ '^[a-f0-9]{64}$'),
  invited_by uuid not null references auth.users(id) on delete restrict,
  expires_at timestamptz not null,
  accepted_at timestamptz,
  created_at timestamptz not null default now(),
  constraint workspace_invites_no_admin_role check (role in ('employee', 'staff'))
);

create index memberships_user_workspace_idx
  on public.memberships (user_id, workspace_id)
  where status = 'active';
create index workspace_invites_workspace_email_idx
  on public.workspace_invites (workspace_id, email);

create or replace function public.is_workspace_member(target_workspace_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1 from public.memberships m
    where m.workspace_id = target_workspace_id
      and m.user_id = (select auth.uid())
      and m.status = 'active'
  );
$$;

create or replace function public.has_workspace_role(
  target_workspace_id uuid,
  allowed_roles public.workspace_role[]
)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1 from public.memberships m
    where m.workspace_id = target_workspace_id
      and m.user_id = (select auth.uid())
      and m.status = 'active'
      and m.role = any(allowed_roles)
  );
$$;

create or replace function public.can_view_profile(target_user_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select target_user_id = (select auth.uid())
    or exists (
      select 1
      from public.memberships mine
      join public.memberships theirs
        on theirs.workspace_id = mine.workspace_id
      where mine.user_id = (select auth.uid())
        and theirs.user_id = target_user_id
        and mine.status = 'active'
        and theirs.status = 'active'
    );
$$;

create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    coalesce(new.raw_user_meta_data ->> 'avatar_url', new.raw_user_meta_data ->> 'picture')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_auth_user();

create or replace function public.create_workspace(
  p_name text,
  p_slug text,
  p_email_domain text default null
)
returns uuid
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  actor_id uuid := (select auth.uid());
  workspace_id uuid;
  normalized_domain text;
begin
  if actor_id is null then
    raise exception 'Authentication required' using errcode = '42501';
  end if;
  if p_name is null or length(trim(p_name)) not between 2 and 120 then
    raise exception 'Workspace name must be between 2 and 120 characters' using errcode = '22023';
  end if;
  if p_slug is null or p_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$' then
    raise exception 'Workspace slug must be lowercase letters, numbers and single hyphens' using errcode = '22023';
  end if;

  normalized_domain := nullif(lower(trim(p_email_domain)), '');
  if normalized_domain is not null and normalized_domain !~ '^[a-z0-9.-]+\.[a-z]{2,}$' then
    raise exception 'Invalid company email domain' using errcode = '22023';
  end if;

  insert into public.workspaces (name, slug, email_domain, created_by)
  values (trim(p_name), p_slug, normalized_domain, actor_id)
  returning id into workspace_id;

  insert into public.memberships (workspace_id, user_id, role, status)
  values (workspace_id, actor_id, 'admin', 'active');

  return workspace_id;
end;
$$;

create or replace function public.accept_workspace_invite(p_token_hash text)
returns uuid
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  actor_id uuid := (select auth.uid());
  actor_email text;
  invite_row public.workspace_invites%rowtype;
begin
  if actor_id is null then
    raise exception 'Authentication required' using errcode = '42501';
  end if;
  select lower(u.email) into actor_email
  from auth.users u where u.id = actor_id;

  select * into invite_row
  from public.workspace_invites i
  where i.token_hash = p_token_hash
    and i.email = actor_email
    and i.accepted_at is null
    and i.expires_at > now()
  for update;

  if not found then
    raise exception 'Invite is invalid, expired, already used, or belongs to another email' using errcode = '22023';
  end if;

  insert into public.memberships (workspace_id, user_id, role, status)
  values (invite_row.workspace_id, actor_id, invite_row.role, 'active')
  on conflict (workspace_id, user_id)
  do update set role = excluded.role, status = 'active', updated_at = now();

  update public.workspace_invites
  set accepted_at = now()
  where id = invite_row.id;

  return invite_row.workspace_id;
end;
$$;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public, pg_temp
as $
begin
  new.updated_at = now();
  return new;
end;
$;

create trigger workspaces_set_updated_at
  before update on public.workspaces
  for each row execute function public.set_updated_at();
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();
create trigger memberships_set_updated_at
  before update on public.memberships
  for each row execute function public.set_updated_at();

alter table public.workspaces enable row level security;
alter table public.profiles enable row level security;
alter table public.memberships enable row level security;
alter table public.workspace_invites enable row level security;

create policy workspaces_select_member
  on public.workspaces for select to authenticated
  using (public.is_workspace_member(id));
create policy workspaces_update_admin
  on public.workspaces for update to authenticated
  using (public.has_workspace_role(id, array['admin']::public.workspace_role[]))
  with check (public.has_workspace_role(id, array['admin']::public.workspace_role[]));

create policy profiles_select_self_or_teammate
  on public.profiles for select to authenticated
  using (public.can_view_profile(id));
create policy profiles_update_self
  on public.profiles for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

create policy memberships_select_workspace_member
  on public.memberships for select to authenticated
  using (public.is_workspace_member(workspace_id));
create policy memberships_update_workspace_admin
  on public.memberships for update to authenticated
  using (public.has_workspace_role(workspace_id, array['admin']::public.workspace_role[]))
  with check (public.has_workspace_role(workspace_id, array['admin']::public.workspace_role[]));

create policy workspace_invites_select_admin
  on public.workspace_invites for select to authenticated
  using (public.has_workspace_role(workspace_id, array['admin']::public.workspace_role[]));
create policy workspace_invites_insert_admin
  on public.workspace_invites for insert to authenticated
  with check (
    invited_by = (select auth.uid())
    and public.has_workspace_role(workspace_id, array['admin']::public.workspace_role[])
  );
create policy workspace_invites_update_admin
  on public.workspace_invites for update to authenticated
  using (public.has_workspace_role(workspace_id, array['admin']::public.workspace_role[]))
  with check (public.has_workspace_role(workspace_id, array['admin']::public.workspace_role[]));

revoke all on table public.workspaces, public.profiles, public.memberships, public.workspace_invites
  from public, anon, authenticated;

grant select on public.workspaces to authenticated;
grant update (name, email_domain) on public.workspaces to authenticated;
grant select, update (full_name, avatar_url) on public.profiles to authenticated;
grant select on public.profiles to authenticated;
grant select, update (role, status) on public.memberships to authenticated;
grant select, insert, update on public.workspace_invites to authenticated;
grant execute on function public.is_workspace_member(uuid) to authenticated;
grant execute on function public.has_workspace_role(uuid, public.workspace_role[]) to authenticated;
grant execute on function public.can_view_profile(uuid) to authenticated;
grant execute on function public.create_workspace(text, text, text) to authenticated;
grant execute on function public.accept_workspace_invite(text) to authenticated;

revoke all on function public.handle_new_auth_user() from public, anon, authenticated;
revoke all on function public.is_workspace_member(uuid) from public, anon;
revoke all on function public.has_workspace_role(uuid, public.workspace_role[]) from public, anon;
revoke all on function public.can_view_profile(uuid) from public, anon;
revoke all on function public.create_workspace(text, text, text) from public, anon;
revoke all on function public.accept_workspace_invite(text) from public, anon;
grant execute on function public.is_workspace_member(uuid) to authenticated;
grant execute on function public.has_workspace_role(uuid, public.workspace_role[]) to authenticated;
grant execute on function public.can_view_profile(uuid) to authenticated;
grant execute on function public.create_workspace(text, text, text) to authenticated;
grant execute on function public.accept_workspace_invite(text) to authenticated;
),
  invited_by uuid not null references auth.users(id) on delete restrict,
  expires_at timestamptz not null,
  accepted_at timestamptz,
  created_at timestamptz not null default now(),
  constraint workspace_invites_no_admin_role check (role in ('employee', 'staff'))
);

create index memberships_user_workspace_idx
  on public.memberships (user_id, workspace_id)
  where status = 'active';
create index workspace_invites_workspace_email_idx
  on public.workspace_invites (workspace_id, email);

create or replace function public.is_workspace_member(target_workspace_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1 from public.memberships m
    where m.workspace_id = target_workspace_id
      and m.user_id = (select auth.uid())
      and m.status = 'active'
  );
$$;

create or replace function public.has_workspace_role(
  target_workspace_id uuid,
  allowed_roles public.workspace_role[]
)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1 from public.memberships m
    where m.workspace_id = target_workspace_id
      and m.user_id = (select auth.uid())
      and m.status = 'active'
      and m.role = any(allowed_roles)
  );
$$;

create or replace function public.can_view_profile(target_user_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select target_user_id = (select auth.uid())
    or exists (
      select 1
      from public.memberships mine
      join public.memberships theirs
        on theirs.workspace_id = mine.workspace_id
      where mine.user_id = (select auth.uid())
        and theirs.user_id = target_user_id
        and mine.status = 'active'
        and theirs.status = 'active'
    );
$$;

create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    coalesce(new.raw_user_meta_data ->> 'avatar_url', new.raw_user_meta_data ->> 'picture')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_auth_user();

create or replace function public.create_workspace(
  p_name text,
  p_slug text,
  p_email_domain text default null
)
returns uuid
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  actor_id uuid := (select auth.uid());
  workspace_id uuid;
  normalized_domain text;
begin
  if actor_id is null then
    raise exception 'Authentication required' using errcode = '42501';
  end if;
  if p_name is null or length(trim(p_name)) not between 2 and 120 then
    raise exception 'Workspace name must be between 2 and 120 characters' using errcode = '22023';
  end if;
  if p_slug is null or p_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$' then
    raise exception 'Workspace slug must be lowercase letters, numbers and single hyphens' using errcode = '22023';
  end if;

  normalized_domain := nullif(lower(trim(p_email_domain)), '');
  if normalized_domain is not null and normalized_domain !~ '^[a-z0-9.-]+\.[a-z]{2,}$' then
    raise exception 'Invalid company email domain' using errcode = '22023';
  end if;

  insert into public.workspaces (name, slug, email_domain, created_by)
  values (trim(p_name), p_slug, normalized_domain, actor_id)
  returning id into workspace_id;

  insert into public.memberships (workspace_id, user_id, role, status)
  values (workspace_id, actor_id, 'admin', 'active');

  return workspace_id;
end;
$$;

create or replace function public.accept_workspace_invite(p_token_hash text)
returns uuid
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  actor_id uuid := (select auth.uid());
  actor_email text;
  invite_row public.workspace_invites%rowtype;
begin
  if actor_id is null then
    raise exception 'Authentication required' using errcode = '42501';
  end if;
  select lower(u.email) into actor_email
  from auth.users u where u.id = actor_id;

  select * into invite_row
  from public.workspace_invites i
  where i.token_hash = p_token_hash
    and i.email = actor_email
    and i.accepted_at is null
    and i.expires_at > now()
  for update;

  if not found then
    raise exception 'Invite is invalid, expired, already used, or belongs to another email' using errcode = '22023';
  end if;

  insert into public.memberships (workspace_id, user_id, role, status)
  values (invite_row.workspace_id, actor_id, invite_row.role, 'active')
  on conflict (workspace_id, user_id)
  do update set role = excluded.role, status = 'active', updated_at = now();

  update public.workspace_invites
  set accepted_at = now()
  where id = invite_row.id;

  return invite_row.workspace_id;
end;
$$;

alter table public.workspaces enable row level security;
alter table public.profiles enable row level security;
alter table public.memberships enable row level security;
alter table public.workspace_invites enable row level security;

create policy workspaces_select_member
  on public.workspaces for select to authenticated
  using (public.is_workspace_member(id));
create policy workspaces_update_admin
  on public.workspaces for update to authenticated
  using (public.has_workspace_role(id, array['admin']::public.workspace_role[]))
  with check (public.has_workspace_role(id, array['admin']::public.workspace_role[]));

create policy profiles_select_self_or_teammate
  on public.profiles for select to authenticated
  using (public.can_view_profile(id));
create policy profiles_update_self
  on public.profiles for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

create policy memberships_select_workspace_member
  on public.memberships for select to authenticated
  using (public.is_workspace_member(workspace_id));
create policy memberships_update_workspace_admin
  on public.memberships for update to authenticated
  using (public.has_workspace_role(workspace_id, array['admin']::public.workspace_role[]))
  with check (public.has_workspace_role(workspace_id, array['admin']::public.workspace_role[]));

create policy workspace_invites_select_admin
  on public.workspace_invites for select to authenticated
  using (public.has_workspace_role(workspace_id, array['admin']::public.workspace_role[]));
create policy workspace_invites_insert_admin
  on public.workspace_invites for insert to authenticated
  with check (
    invited_by = (select auth.uid())
    and public.has_workspace_role(workspace_id, array['admin']::public.workspace_role[])
  );
create policy workspace_invites_update_admin
  on public.workspace_invites for update to authenticated
  using (public.has_workspace_role(workspace_id, array['admin']::public.workspace_role[]))
  with check (public.has_workspace_role(workspace_id, array['admin']::public.workspace_role[]));

grant select on public.workspaces to authenticated;
grant update (name, email_domain) on public.workspaces to authenticated;
grant select, update (full_name, avatar_url) on public.profiles to authenticated;
grant select on public.profiles to authenticated;
grant select, update (role, status) on public.memberships to authenticated;
grant select, insert, update on public.workspace_invites to authenticated;
grant execute on function public.is_workspace_member(uuid) to authenticated;
grant execute on function public.has_workspace_role(uuid, public.workspace_role[]) to authenticated;
grant execute on function public.can_view_profile(uuid) to authenticated;
grant execute on function public.create_workspace(text, text, text) to authenticated;
grant execute on function public.accept_workspace_invite(text) to authenticated;

revoke all on function public.handle_new_auth_user() from public, anon, authenticated;
revoke all on function public.is_workspace_member(uuid) from public, anon;
revoke all on function public.has_workspace_role(uuid, public.workspace_role[]) from public, anon;
revoke all on function public.can_view_profile(uuid) from public, anon;
revoke all on function public.create_workspace(text, text, text) from public, anon;
revoke all on function public.accept_workspace_invite(text) from public, anon;
grant execute on function public.is_workspace_member(uuid) to authenticated;
grant execute on function public.has_workspace_role(uuid, public.workspace_role[]) to authenticated;
grant execute on function public.can_view_profile(uuid) to authenticated;
grant execute on function public.create_workspace(text, text, text) to authenticated;
grant execute on function public.accept_workspace_invite(text) to authenticated;
),
  invited_by uuid not null references auth.users(id) on delete restrict,
  expires_at timestamptz not null,
  accepted_at timestamptz,
  created_at timestamptz not null default now(),
  constraint workspace_invites_no_admin_role check (role in ('employee', 'staff'))
);

create index memberships_user_workspace_idx
  on public.memberships (user_id, workspace_id)
  where status = 'active';
create index workspace_invites_workspace_email_idx
  on public.workspace_invites (workspace_id, email);

create or replace function public.is_workspace_member(target_workspace_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1 from public.memberships m
    where m.workspace_id = target_workspace_id
      and m.user_id = (select auth.uid())
      and m.status = 'active'
  );
$$;

create or replace function public.has_workspace_role(
  target_workspace_id uuid,
  allowed_roles public.workspace_role[]
)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1 from public.memberships m
    where m.workspace_id = target_workspace_id
      and m.user_id = (select auth.uid())
      and m.status = 'active'
      and m.role = any(allowed_roles)
  );
$$;

create or replace function public.can_view_profile(target_user_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select target_user_id = (select auth.uid())
    or exists (
      select 1
      from public.memberships mine
      join public.memberships theirs
        on theirs.workspace_id = mine.workspace_id
      where mine.user_id = (select auth.uid())
        and theirs.user_id = target_user_id
        and mine.status = 'active'
        and theirs.status = 'active'
    );
$$;

create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    coalesce(new.raw_user_meta_data ->> 'avatar_url', new.raw_user_meta_data ->> 'picture')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_auth_user();

create or replace function public.create_workspace(
  p_name text,
  p_slug text,
  p_email_domain text default null
)
returns uuid
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  actor_id uuid := (select auth.uid());
  workspace_id uuid;
  normalized_domain text;
begin
  if actor_id is null then
    raise exception 'Authentication required' using errcode = '42501';
  end if;
  if p_name is null or length(trim(p_name)) not between 2 and 120 then
    raise exception 'Workspace name must be between 2 and 120 characters' using errcode = '22023';
  end if;
  if p_slug is null or p_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$' then
    raise exception 'Workspace slug must be lowercase letters, numbers and single hyphens' using errcode = '22023';
  end if;

  normalized_domain := nullif(lower(trim(p_email_domain)), '');
  if normalized_domain is not null and normalized_domain !~ '^[a-z0-9.-]+\.[a-z]{2,}$' then
    raise exception 'Invalid company email domain' using errcode = '22023';
  end if;

  insert into public.workspaces (name, slug, email_domain, created_by)
  values (trim(p_name), p_slug, normalized_domain, actor_id)
  returning id into workspace_id;

  insert into public.memberships (workspace_id, user_id, role, status)
  values (workspace_id, actor_id, 'admin', 'active');

  return workspace_id;
end;
$$;

create or replace function public.accept_workspace_invite(p_token_hash text)
returns uuid
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  actor_id uuid := (select auth.uid());
  actor_email text;
  invite_row public.workspace_invites%rowtype;
begin
  if actor_id is null then
    raise exception 'Authentication required' using errcode = '42501';
  end if;
  select lower(u.email) into actor_email
  from auth.users u where u.id = actor_id;

  select * into invite_row
  from public.workspace_invites i
  where i.token_hash = p_token_hash
    and i.email = actor_email
    and i.accepted_at is null
    and i.expires_at > now()
  for update;

  if not found then
    raise exception 'Invite is invalid, expired, already used, or belongs to another email' using errcode = '22023';
  end if;

  insert into public.memberships (workspace_id, user_id, role, status)
  values (invite_row.workspace_id, actor_id, invite_row.role, 'active')
  on conflict (workspace_id, user_id)
  do update set role = excluded.role, status = 'active', updated_at = now();

  update public.workspace_invites
  set accepted_at = now()
  where id = invite_row.id;

  return invite_row.workspace_id;
end;
$$;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public, pg_temp
as $
begin
  new.updated_at = now();
  return new;
end;
$;

create trigger workspaces_set_updated_at
  before update on public.workspaces
  for each row execute function public.set_updated_at();
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();
create trigger memberships_set_updated_at
  before update on public.memberships
  for each row execute function public.set_updated_at();

alter table public.workspaces enable row level security;
alter table public.profiles enable row level security;
alter table public.memberships enable row level security;
alter table public.workspace_invites enable row level security;

create policy workspaces_select_member
  on public.workspaces for select to authenticated
  using (public.is_workspace_member(id));
create policy workspaces_update_admin
  on public.workspaces for update to authenticated
  using (public.has_workspace_role(id, array['admin']::public.workspace_role[]))
  with check (public.has_workspace_role(id, array['admin']::public.workspace_role[]));

create policy profiles_select_self_or_teammate
  on public.profiles for select to authenticated
  using (public.can_view_profile(id));
create policy profiles_update_self
  on public.profiles for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

create policy memberships_select_workspace_member
  on public.memberships for select to authenticated
  using (public.is_workspace_member(workspace_id));
create policy memberships_update_workspace_admin
  on public.memberships for update to authenticated
  using (public.has_workspace_role(workspace_id, array['admin']::public.workspace_role[]))
  with check (public.has_workspace_role(workspace_id, array['admin']::public.workspace_role[]));

create policy workspace_invites_select_admin
  on public.workspace_invites for select to authenticated
  using (public.has_workspace_role(workspace_id, array['admin']::public.workspace_role[]));
create policy workspace_invites_insert_admin
  on public.workspace_invites for insert to authenticated
  with check (
    invited_by = (select auth.uid())
    and public.has_workspace_role(workspace_id, array['admin']::public.workspace_role[])
  );
create policy workspace_invites_update_admin
  on public.workspace_invites for update to authenticated
  using (public.has_workspace_role(workspace_id, array['admin']::public.workspace_role[]))
  with check (public.has_workspace_role(workspace_id, array['admin']::public.workspace_role[]));

revoke all on table public.workspaces, public.profiles, public.memberships, public.workspace_invites
  from public, anon, authenticated;

grant select on public.workspaces to authenticated;
grant update (name, email_domain) on public.workspaces to authenticated;
grant select, update (full_name, avatar_url) on public.profiles to authenticated;
grant select on public.profiles to authenticated;
grant select, update (role, status) on public.memberships to authenticated;
grant select, insert, update on public.workspace_invites to authenticated;
grant execute on function public.is_workspace_member(uuid) to authenticated;
grant execute on function public.has_workspace_role(uuid, public.workspace_role[]) to authenticated;
grant execute on function public.can_view_profile(uuid) to authenticated;
grant execute on function public.create_workspace(text, text, text) to authenticated;
grant execute on function public.accept_workspace_invite(text) to authenticated;

revoke all on function public.handle_new_auth_user() from public, anon, authenticated;
revoke all on function public.is_workspace_member(uuid) from public, anon;
revoke all on function public.has_workspace_role(uuid, public.workspace_role[]) from public, anon;
revoke all on function public.can_view_profile(uuid) from public, anon;
revoke all on function public.create_workspace(text, text, text) from public, anon;
revoke all on function public.accept_workspace_invite(text) from public, anon;
grant execute on function public.is_workspace_member(uuid) to authenticated;
grant execute on function public.has_workspace_role(uuid, public.workspace_role[]) to authenticated;
grant execute on function public.can_view_profile(uuid) to authenticated;
grant execute on function public.create_workspace(text, text, text) to authenticated;
grant execute on function public.accept_workspace_invite(text) to authenticated;
),
  invited_by uuid not null references auth.users(id) on delete restrict,
  expires_at timestamptz not null,
  accepted_at timestamptz,
  created_at timestamptz not null default now(),
  constraint workspace_invites_no_admin_role check (role in ('employee', 'staff'))
);

create index memberships_user_workspace_idx
  on public.memberships (user_id, workspace_id)
  where status = 'active';
create index workspace_invites_workspace_email_idx
  on public.workspace_invites (workspace_id, email);

create or replace function public.is_workspace_member(target_workspace_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1 from public.memberships m
    where m.workspace_id = target_workspace_id
      and m.user_id = (select auth.uid())
      and m.status = 'active'
  );
$$;

create or replace function public.has_workspace_role(
  target_workspace_id uuid,
  allowed_roles public.workspace_role[]
)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1 from public.memberships m
    where m.workspace_id = target_workspace_id
      and m.user_id = (select auth.uid())
      and m.status = 'active'
      and m.role = any(allowed_roles)
  );
$$;

create or replace function public.can_view_profile(target_user_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select target_user_id = (select auth.uid())
    or exists (
      select 1
      from public.memberships mine
      join public.memberships theirs
        on theirs.workspace_id = mine.workspace_id
      where mine.user_id = (select auth.uid())
        and theirs.user_id = target_user_id
        and mine.status = 'active'
        and theirs.status = 'active'
    );
$$;

create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    coalesce(new.raw_user_meta_data ->> 'avatar_url', new.raw_user_meta_data ->> 'picture')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_auth_user();

create or replace function public.create_workspace(
  p_name text,
  p_slug text,
  p_email_domain text default null
)
returns uuid
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  actor_id uuid := (select auth.uid());
  workspace_id uuid;
  normalized_domain text;
begin
  if actor_id is null then
    raise exception 'Authentication required' using errcode = '42501';
  end if;
  if p_name is null or length(trim(p_name)) not between 2 and 120 then
    raise exception 'Workspace name must be between 2 and 120 characters' using errcode = '22023';
  end if;
  if p_slug is null or p_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$' then
    raise exception 'Workspace slug must be lowercase letters, numbers and single hyphens' using errcode = '22023';
  end if;

  normalized_domain := nullif(lower(trim(p_email_domain)), '');
  if normalized_domain is not null and normalized_domain !~ '^[a-z0-9.-]+\.[a-z]{2,}$' then
    raise exception 'Invalid company email domain' using errcode = '22023';
  end if;

  insert into public.workspaces (name, slug, email_domain, created_by)
  values (trim(p_name), p_slug, normalized_domain, actor_id)
  returning id into workspace_id;

  insert into public.memberships (workspace_id, user_id, role, status)
  values (workspace_id, actor_id, 'admin', 'active');

  return workspace_id;
end;
$$;

create or replace function public.accept_workspace_invite(p_token_hash text)
returns uuid
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  actor_id uuid := (select auth.uid());
  actor_email text;
  invite_row public.workspace_invites%rowtype;
begin
  if actor_id is null then
    raise exception 'Authentication required' using errcode = '42501';
  end if;
  select lower(u.email) into actor_email
  from auth.users u where u.id = actor_id;

  select * into invite_row
  from public.workspace_invites i
  where i.token_hash = p_token_hash
    and i.email = actor_email
    and i.accepted_at is null
    and i.expires_at > now()
  for update;

  if not found then
    raise exception 'Invite is invalid, expired, already used, or belongs to another email' using errcode = '22023';
  end if;

  insert into public.memberships (workspace_id, user_id, role, status)
  values (invite_row.workspace_id, actor_id, invite_row.role, 'active')
  on conflict (workspace_id, user_id)
  do update set role = excluded.role, status = 'active', updated_at = now();

  update public.workspace_invites
  set accepted_at = now()
  where id = invite_row.id;

  return invite_row.workspace_id;
end;
$$;

alter table public.workspaces enable row level security;
alter table public.profiles enable row level security;
alter table public.memberships enable row level security;
alter table public.workspace_invites enable row level security;

create policy workspaces_select_member
  on public.workspaces for select to authenticated
  using (public.is_workspace_member(id));
create policy workspaces_update_admin
  on public.workspaces for update to authenticated
  using (public.has_workspace_role(id, array['admin']::public.workspace_role[]))
  with check (public.has_workspace_role(id, array['admin']::public.workspace_role[]));

create policy profiles_select_self_or_teammate
  on public.profiles for select to authenticated
  using (public.can_view_profile(id));
create policy profiles_update_self
  on public.profiles for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

create policy memberships_select_workspace_member
  on public.memberships for select to authenticated
  using (public.is_workspace_member(workspace_id));
create policy memberships_update_workspace_admin
  on public.memberships for update to authenticated
  using (public.has_workspace_role(workspace_id, array['admin']::public.workspace_role[]))
  with check (public.has_workspace_role(workspace_id, array['admin']::public.workspace_role[]));

create policy workspace_invites_select_admin
  on public.workspace_invites for select to authenticated
  using (public.has_workspace_role(workspace_id, array['admin']::public.workspace_role[]));
create policy workspace_invites_insert_admin
  on public.workspace_invites for insert to authenticated
  with check (
    invited_by = (select auth.uid())
    and public.has_workspace_role(workspace_id, array['admin']::public.workspace_role[])
  );
create policy workspace_invites_update_admin
  on public.workspace_invites for update to authenticated
  using (public.has_workspace_role(workspace_id, array['admin']::public.workspace_role[]))
  with check (public.has_workspace_role(workspace_id, array['admin']::public.workspace_role[]));

grant select on public.workspaces to authenticated;
grant update (name, email_domain) on public.workspaces to authenticated;
grant select, update (full_name, avatar_url) on public.profiles to authenticated;
grant select on public.profiles to authenticated;
grant select, update (role, status) on public.memberships to authenticated;
grant select, insert, update on public.workspace_invites to authenticated;
grant execute on function public.is_workspace_member(uuid) to authenticated;
grant execute on function public.has_workspace_role(uuid, public.workspace_role[]) to authenticated;
grant execute on function public.can_view_profile(uuid) to authenticated;
grant execute on function public.create_workspace(text, text, text) to authenticated;
grant execute on function public.accept_workspace_invite(text) to authenticated;

revoke all on function public.handle_new_auth_user() from public, anon, authenticated;
revoke all on function public.is_workspace_member(uuid) from public, anon;
revoke all on function public.has_workspace_role(uuid, public.workspace_role[]) from public, anon;
revoke all on function public.can_view_profile(uuid) from public, anon;
revoke all on function public.create_workspace(text, text, text) from public, anon;
revoke all on function public.accept_workspace_invite(text) from public, anon;
grant execute on function public.is_workspace_member(uuid) to authenticated;
grant execute on function public.has_workspace_role(uuid, public.workspace_role[]) to authenticated;
grant execute on function public.can_view_profile(uuid) to authenticated;
grant execute on function public.create_workspace(text, text, text) to authenticated;
grant execute on function public.accept_workspace_invite(text) to authenticated;
