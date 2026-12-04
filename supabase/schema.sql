-- ============================================================
-- sunMax · Supabase 初始化脚本
-- 使用方法：Supabase 控制台 → SQL Editor → 新建查询 → 粘贴全部 → Run
-- 可重复执行（幂等）
-- ============================================================

create extension if not exists pgcrypto;

-- ---------- 统一内容表 ----------
create table if not exists public.posts (
  id          uuid primary key default gen_random_uuid(),
  client_id   text not null,
  kind        text not null check (kind in ('post', 'reply', 'wall')),
  parent_id   uuid references public.posts(id) on delete cascade,
  type        text check (type in ('worry', 'story', 'question')),
  nick        text not null check (char_length(nick) between 1 and 16),
  avatar      text not null check (char_length(avatar) <= 500),
  age         int check (age between 3 and 99),
  content     text not null check (char_length(content) <= 500),
  images      text[] not null default '{}',
  hug         int not null default 0,
  created_at  timestamptz not null default now()
);

create index if not exists posts_kind_created_idx on public.posts (kind, created_at desc);
create index if not exists posts_parent_idx on public.posts (parent_id);

alter table public.posts enable row level security;

drop policy if exists posts_read on public.posts;
create policy posts_read on public.posts
  for select using (true);

drop policy if exists posts_insert on public.posts;
create policy posts_insert on public.posts
  for insert to anon, authenticated with check (true);

grant select, insert on public.posts to anon, authenticated;

-- ---------- 抱抱（每个浏览器对同一条只能 +1） ----------
create table if not exists public.hugs (
  post_id   uuid not null references public.posts(id) on delete cascade,
  client_id text not null,
  created_at timestamptz not null default now(),
  primary key (post_id, client_id)
);

alter table public.hugs enable row level security;

create or replace function public.hug_post(p_post uuid, p_client text)
returns int
language plpgsql
security definer
set search_path = public
as $$
declare n int;
begin
  insert into public.hugs (post_id, client_id)
  values (p_post, p_client)
  on conflict do nothing;

  if not found then
    select hug into n from public.posts where id = p_post;
    return coalesce(n, 0);
  end if;

  update public.posts set hug = hug + 1 where id = p_post returning hug into n;
  return coalesce(n, 0);
end $$;

grant execute on function public.hug_post(uuid, text) to anon, authenticated;

-- ---------- 写入校验：长度 / 屏蔽词 / 频率 ----------
create or replace function public.validate_post()
returns trigger
language plpgsql
as $$
declare
  bad text;
  words text[] := array['傻逼', '操你', '婊子', '去死', '滚开', '贱人', '废物'];
begin
  new.content := btrim(new.content);

  if new.kind = 'wall' and char_length(new.content) > 30 then
    raise exception 'wall content too long';
  end if;

  if new.kind <> 'wall'
     and char_length(new.content) < 1
     and coalesce(array_length(new.images, 1), 0) = 0 then
    raise exception 'empty post';
  end if;

  foreach bad in array words loop
    if position(bad in new.content) > 0 then
      raise exception 'blocked word';
    end if;
  end loop;

  if exists (
    select 1 from public.posts p
    where p.client_id = new.client_id
      and p.kind = new.kind
      and p.created_at > now() - case when new.kind = 'reply'
        then interval '3 seconds' else interval '8 seconds' end
  ) then
    raise exception 'too frequent';
  end if;

  return new;
end $$;

drop trigger if exists trg_validate_post on public.posts;
create trigger trg_validate_post
  before insert on public.posts
  for each row execute function public.validate_post();

-- ---------- 图片存储桶 ----------
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do update set public = true;

drop policy if exists media_public_read on storage.objects;
create policy media_public_read on storage.objects
  for select using (bucket_id = 'media');

drop policy if exists media_anon_insert on storage.objects;
create policy media_anon_insert on storage.objects
  for insert to anon, authenticated with check (bucket_id = 'media');

-- ---------- 初始示例内容（可删） ----------
insert into public.posts
  (id, client_id, kind, parent_id, type, nick, avatar, age, content, images, hug, created_at)
values
  ('aaaaaaaa-0000-4000-8000-000000000001', 'seed', 'post', null, 'story', '想被温柔对待', '🫧', 15,
   '周末一个人去看海，什么都没想，就坐着吹风。突然觉得那些纠结好像也没那么糟了。🌊 你们难过的时候会去哪里？',
   array['assets/videos/poster-1.jpg'], 12, '2024-11-02 18:40+08'),
  ('aaaaaaaa-0000-4000-8000-000000000002', 'seed', 'post', null, 'worry', '一个普通的孩子', '🌱', 14,
   '妈妈说我已经"长大了"，但我连月经来的时候怎么跟老师请假都不知道。上课的时候突然感觉很尴尬，躲在厕所好久才敢出来。',
   '{}', 0, '2024-06-12 21:34+08'),
  ('aaaaaaaa-0000-4000-8000-000000000003', 'seed', 'post', null, 'story', '想被听见', '🌙', 16,
   '我喜欢了一个男生，他先跟我表白的，我们在一起三个月。最近他说"如果你真的爱我就不要穿那件外套"。我有点不对，但不知道为什么不对。',
   '{}', 0, '2024-07-02 23:05+08'),
  ('aaaaaaaa-0000-4000-8000-000000000004', 'seed', 'post', null, 'question', '偷偷困惑', '☁️', 15,
   '我闺蜜总是跟我说她男朋友有多好，但有时候我觉得她在勉强自己。我要不要多问她？又怕她觉得我管太多。',
   '{}', 0, '2024-08-15 15:27+08')
on conflict (id) do nothing;

insert into public.posts
  (id, client_id, kind, parent_id, type, nick, avatar, age, content, images, hug, created_at)
values
  ('bbbbbbbb-0000-4000-8000-000000000001', 'seed', 'reply', 'aaaaaaaa-0000-4000-8000-000000000001', null, '想抱抱自己', '🪷', 14,
   '我也喜欢一个人待着，安静的时候反而更容易想明白。', '{}', 0, '2024-11-02 20:05+08'),
  ('bbbbbbbb-0000-4000-8000-000000000002', 'seed', 'reply', 'aaaaaaaa-0000-4000-8000-000000000002', null, '想抱抱自己', '🪷', 15,
   '下次可以提前把卫生巾放在书包的小隔层里，实在不好意思开口就写个小纸条给老师，温柔的老师一般都会懂的。', '{}', 0, '2024-06-13 09:11+08'),
  ('bbbbbbbb-0000-4000-8000-000000000003', 'seed', 'reply', 'aaaaaaaa-0000-4000-8000-000000000003', null, '藏起眼泪的人', '🦊', 15,
   '这句话让你不舒服，这本身就是原因。一段好的关系不会让你觉得要"为了对方改变"。你的感受很重要，别忽略它。', '{}', 0, '2024-07-03 07:40+08')
on conflict (id) do nothing;

insert into public.posts
  (id, client_id, kind, parent_id, type, nick, avatar, age, content, images, hug, created_at)
values
  ('cccccccc-0000-4000-8000-000000000001', 'seed', 'wall', null, null, '想被听见', '🌙', 16,
   '今天考试前深呼吸了三次，好一点点。', '{}', 0, '2024-10-01 08:45+08'),
  ('cccccccc-0000-4000-8000-000000000002', 'seed', 'wall', null, null, '想长大的人', '🌟', 17,
   '给自己买了一束花，放在书桌前。', '{}', 0, '2024-10-01 12:03+08'),
  ('cccccccc-0000-4000-8000-000000000003', 'seed', 'wall', null, null, '藏起眼泪的人', '🪨', 15,
   '说不出口的时候，写下来也有用。', '{}', 0, '2024-10-02 21:18+08'),
  ('cccccccc-0000-4000-8000-000000000004', 'seed', 'wall', null, null, '想抱抱自己', '🪷', 14,
   '今天被夸了，偷偷开心了一整天。', '{}', 0, '2024-10-03 07:30+08')
on conflict (id) do nothing;

-- ---------- 用户资料云同步 ----------
-- 修改头像/昵称/年龄后，历史帖子、回复、留言会一起更新（像微博改资料）。
create table if not exists public.profiles (
  client_id text primary key,
  token text not null,
  nick text not null check (char_length(nick) between 1 and 16),
  avatar text not null check (char_length(avatar) <= 500),
  age int not null check (age between 3 and 99),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists profiles_read on public.profiles;
create policy profiles_read on public.profiles
  for select to anon, authenticated using (true);

-- 只允许读这四列，token 永远不下发
revoke all on public.profiles from anon, authenticated;
grant select (client_id, nick, avatar, age) on public.profiles to anon, authenticated;

-- 写入只能走这个函数：必须带上创建时的 token，防止别人改你的资料
create or replace function public.save_profile(
  p_client text, p_token text, p_nick text, p_avatar text, p_age int
) returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  existing text;
begin
  if p_client is null or char_length(p_client) < 6 then raise exception 'bad client'; end if;
  if p_token is null or char_length(p_token) < 8 then raise exception 'bad token'; end if;
  if p_nick is null or char_length(btrim(p_nick)) < 1 or char_length(btrim(p_nick)) > 16 then
    raise exception 'bad nick';
  end if;
  if p_age is null or p_age < 3 or p_age > 99 then raise exception 'bad age'; end if;
  if p_avatar is null or char_length(p_avatar) > 500 then raise exception 'bad avatar'; end if;

  select token into existing from public.profiles where client_id = p_client;
  if existing is null then
    insert into public.profiles (client_id, token, nick, avatar, age, updated_at)
    values (p_client, p_token, btrim(p_nick), p_avatar, p_age, now());
  elsif existing = p_token then
    update public.profiles
      set nick = btrim(p_nick), avatar = p_avatar, age = p_age, updated_at = now()
      where client_id = p_client;
  else
    raise exception 'token mismatch';
  end if;
end $$;

revoke all on function public.save_profile(text, text, text, text, int) from public;
grant execute on function public.save_profile(text, text, text, text, int) to anon, authenticated;
