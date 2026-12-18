-- 방명록 테이블을 만드는 SQL입니다.
-- Supabase 대시보드 > SQL Editor 에 전체를 붙여 넣고 Run 을 누르세요.

create table if not exists public.guestbook (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(btrim(name)) between 1 and 30),
  message text not null check (char_length(btrim(message)) between 1 and 500),
  approved boolean not null default false
);

alter table public.guestbook enable row level security;

-- 방문자는 승인된 글만 볼 수 있습니다.
drop policy if exists "approved entries are public" on public.guestbook;
create policy "approved entries are public"
  on public.guestbook for select
  to anon, authenticated
  using (approved = true);

-- 방문자는 새 글을 쓸 수 있지만, 처음에는 항상 승인 전 상태로 저장됩니다.
drop policy if exists "anyone can sign" on public.guestbook;
create policy "anyone can sign"
  on public.guestbook for insert
  to anon, authenticated
  with check (approved = false);

-- 방문자에게는 필요한 칸만 쓰고 읽을 수 있게 합니다. 수정과 삭제는 대시보드에서만 할 수 있습니다.
revoke all on public.guestbook from anon, authenticated;
grant select (id, created_at, name, message) on public.guestbook to anon, authenticated;
grant insert (name, message) on public.guestbook to anon, authenticated;
