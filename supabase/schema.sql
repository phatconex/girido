-- Girido: bảng dữ liệu cho Supabase.
-- Cách dùng: mở Supabase → SQL Editor → dán cả file này → Run. Chạy lại nhiều lần cũng không sao.
--
-- Mỗi dòng thuộc về một người dùng (user_id). Row Level Security bảo đảm mỗi người chỉ đọc và ghi được dòng của mình.
-- id do app tự sinh (chữ), nên khóa chính là cặp (user_id, id).

create table if not exists public.projects (
  user_id    uuid        not null default auth.uid() references auth.users (id) on delete cascade,
  id         text        not null,
  name       text        not null check (length(trim(name)) > 0),
  created_on date        not null default current_date,
  pos        integer     not null default 0,
  created_at timestamptz not null default now(),
  primary key (user_id, id)
);

create table if not exists public.works (
  user_id    uuid        not null default auth.uid() references auth.users (id) on delete cascade,
  id         text        not null,
  project_id text        not null,
  name       text        not null check (length(trim(name)) > 0),
  sort       integer     not null default 0,
  created_at timestamptz not null default now(),
  primary key (user_id, id),
  foreign key (user_id, project_id) references public.projects (user_id, id) on delete cascade
);

create table if not exists public.todos (
  user_id    uuid        not null default auth.uid() references auth.users (id) on delete cascade,
  id         text        not null,
  work_id    text,                    -- null: việc không nằm trong công việc nào
  project_id text,                    -- chỉ dùng khi work_id null: việc nằm thẳng trong project; cả hai null là việc lẻ
  text       text        not null check (length(trim(text)) > 0),
  date       date,                    -- null: việc trong project chưa hẹn ngày; việc lẻ thì luôn có ngày
  done       boolean     not null default false,
  done_at    timestamptz,
  pomos      integer     not null default 0 check (pomos >= 0),
  subs       jsonb       not null default '[]'::jsonb,   -- các mục con: [{id, text, done}]
  pos        integer     not null default 0,
  created_at timestamptz not null default now(),
  primary key (user_id, id),
  foreign key (user_id, work_id) references public.works (user_id, id) on delete cascade
);

-- Mỗi ngày một dòng: loại cây đã chọn, đã trồng chưa, mức cảm xúc 1 đến 5.
create table if not exists public.days (
  user_id uuid     not null default auth.uid() references auth.users (id) on delete cascade,
  date    date     not null,
  kind    text,
  planted boolean  not null default false,
  mood    smallint check (mood between 1 and 5),
  slot    smallint check (slot between 0 and 35),   -- ô trên khu đất của tháng; null: app tự xếp
  primary key (user_id, date)
);

-- Project đã tạo bảng từ bản trước thì chỉnh ở đây.
alter table public.todos add column if not exists pomos integer not null default 0 check (pomos >= 0);
alter table public.todos alter column work_id drop not null;
alter table public.todos alter column date drop not null;   -- việc trong project có thể chưa hẹn ngày
-- việc lẻ (không thuộc project nào) thì phải có ngày, vì nó chỉ hiện ở màn Hôm nay theo ngày
alter table public.todos drop constraint if exists todos_loose_has_date;
alter table public.todos add constraint todos_loose_has_date check (date is not null or work_id is not null or project_id is not null);
alter table public.days add column if not exists slot smallint check (slot between 0 and 35);
alter table public.todos add column if not exists project_id text;
alter table public.todos add column if not exists subs jsonb not null default '[]'::jsonb;
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'todos_project_fk') then
    alter table public.todos add constraint todos_project_fk foreign key (user_id, project_id) references public.projects (user_id, id) on delete cascade;
  end if;
end $$;

-- Ghi chú, ý tưởng.
create table if not exists public.notes (
  user_id    uuid        not null default auth.uid() references auth.users (id) on delete cascade,
  id         text        not null,
  body       text        not null check (length(trim(body)) > 0),
  pinned     boolean     not null default false,
  noted_at   timestamptz not null default now(),
  edited_at  timestamptz not null default now(),
  pos        integer     not null default 0,
  created_at timestamptz not null default now(),
  primary key (user_id, id)
);

create index if not exists works_project_idx on public.works (user_id, project_id);
create index if not exists todos_work_idx    on public.todos (user_id, work_id);
create index if not exists todos_project_idx on public.todos (user_id, project_id);
create index if not exists todos_date_idx    on public.todos (user_id, date);

alter table public.projects enable row level security;
alter table public.works    enable row level security;
alter table public.todos    enable row level security;
alter table public.days     enable row level security;
alter table public.notes    enable row level security;

do $$
declare t text;
begin
  foreach t in array array['projects', 'works', 'todos', 'days', 'notes'] loop
    execute format('drop policy if exists "%s: chi chu so huu" on public.%I', t, t);
    execute format(
      'create policy "%s: chi chu so huu" on public.%I for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id)',
      t, t
    );
  end loop;
end $$;

-- ============================================================================
-- Làm chung project: chủ project thêm người khác (đã có tài khoản) bằng email. Thành viên đọc được project
-- và thêm, sửa, xóa công việc, việc trong đó. Dữ liệu vẫn nằm dưới user_id của chủ project.
-- ============================================================================
create table if not exists public.project_members (
  owner_id    uuid        not null references auth.users (id) on delete cascade,
  project_id  text        not null,
  member_id   uuid        not null references auth.users (id) on delete cascade,
  email       text        not null,
  owner_email text        not null,
  added_at    timestamptz not null default now(),
  primary key (owner_id, project_id, member_id),
  foreign key (owner_id, project_id) references public.projects (user_id, id) on delete cascade
);
create index if not exists project_members_member_idx on public.project_members (member_id);
alter table public.project_members enable row level security;

-- Tên gọi chủ project đặt cho từng người trong project: {"email": "tên"}
alter table public.projects add column if not exists names jsonb not null default '{}'::jsonb;

-- Người được giao một việc trong project chung (email); null là việc của cả nhóm.
alter table public.todos add column if not exists assignee text;
-- Ghi chú tự do của một việc (link, kết quả, điều cần nhớ)
alter table public.todos add column if not exists note text check (note is null or char_length(note) <= 2000);

-- Hai hàm dưới chạy với quyền của người tạo (security definer) để chính sách của bảng này hỏi được bảng kia mà không vòng lặp.
-- Chúng nằm trong schema `private`, không lộ ra API; chỉ cơ sở dữ liệu tự gọi khi xét quyền.
create schema if not exists private;
grant usage on schema private to authenticated;
create or replace function private.is_project_member(owner uuid, pid text) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.project_members m
    where m.owner_id = owner and m.project_id = pid and m.member_id = (select auth.uid())
  );
$$;

-- Project mà một việc thuộc về: việc nằm thẳng trong project thì là project_id, việc trong công việc thì tra qua bảng works; việc lẻ thì null.
create or replace function private.todo_project(owner uuid, wid text, pid text) returns text
language sql stable security definer set search_path = '' as $$
  select coalesce(pid, (select w.project_id from public.works w where w.user_id = owner and w.id = wid));
$$;

revoke all on function private.is_project_member(uuid, text) from public, anon;
revoke all on function private.todo_project(uuid, text, text) from public, anon;
grant execute on function private.is_project_member(uuid, text) to authenticated;
grant execute on function private.todo_project(uuid, text, text) to authenticated;

drop policy if exists "members: xem" on public.project_members;
create policy "members: xem" on public.project_members for select to authenticated
  using (owner_id = (select auth.uid()) or member_id = (select auth.uid()) or private.is_project_member(owner_id, project_id));
drop policy if exists "members: chu go, thanh vien tu roi" on public.project_members;
create policy "members: chu go, thanh vien tu roi" on public.project_members for delete to authenticated
  using (owner_id = (select auth.uid()) or member_id = (select auth.uid()));

drop policy if exists "projects: thanh vien doc" on public.projects;
create policy "projects: thanh vien doc" on public.projects for select to authenticated
  using (private.is_project_member(user_id, id));

drop policy if exists "works: thanh vien" on public.works;
create policy "works: thanh vien" on public.works for all to authenticated
  using (private.is_project_member(user_id, project_id))
  with check (private.is_project_member(user_id, project_id));

drop policy if exists "todos: thanh vien" on public.todos;
create policy "todos: thanh vien" on public.todos for all to authenticated
  using (private.is_project_member(user_id, private.todo_project(user_id, work_id, project_id)))
  with check (private.is_project_member(user_id, private.todo_project(user_id, work_id, project_id)));

-- Thêm thành viên bằng email. Chỉ chủ project gọi được, và chỉ thêm được người đã có tài khoản.
create or replace function public.add_project_member(pid text, member_email text) returns public.project_members
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := (select auth.uid());
  my_email text;
  target uuid;
  clean text := lower(trim(member_email));
  row public.project_members;
begin
  if me is null then raise exception 'NOT_SIGNED_IN'; end if;
  if not exists (select 1 from public.projects p where p.user_id = me and p.id = pid) then raise exception 'NOT_OWNER'; end if;
  select u.email into my_email from auth.users u where u.id = me;
  select u.id into target from auth.users u where lower(u.email) = clean limit 1;
  if target is null then raise exception 'NO_ACCOUNT'; end if;
  if target = me then raise exception 'SELF'; end if;
  insert into public.project_members (owner_id, project_id, member_id, email, owner_email)
  values (me, pid, target, clean, coalesce(my_email, ''))
  on conflict (owner_id, project_id, member_id) do update set email = excluded.email
  returning * into row;
  return row;
end;
$$;
revoke all on function public.add_project_member(text, text) from public, anon;
grant execute on function public.add_project_member(text, text) to authenticated;
