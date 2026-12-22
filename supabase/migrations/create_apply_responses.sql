-- 2026-12-22 book-store 프로젝트에 이미 적용했습니다. 다시 실행하지 마세요. (새 프로젝트를 만들 때 쓰는 기록)
create table public.apply_responses (
  id         uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  team       text not null check (char_length(team) between 1 and 100),
  genre      text not null check (char_length(genre) between 1 and 50),
  price      text not null check (char_length(price) between 1 and 50),
  volume     text not null check (char_length(volume) between 1 and 50),
  pains      text[] not null default '{}' check (cardinality(pains) <= 10 and char_length(array_to_string(pains, '')) <= 500),
  pain_note  text not null default '' check (char_length(pain_note) <= 500),
  email      text not null check (char_length(email) <= 254 and email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
  agreed_at  timestamptz not null default now(),
  check (cardinality(pains) > 0 or pain_note <> '')
);
create index apply_responses_created_at_idx on public.apply_responses (created_at desc);

alter table public.apply_responses enable row level security;
revoke all on table public.apply_responses from anon, authenticated;

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
create table private.dashboard_access (
  only_row  boolean primary key default true check (only_row),
  code_hash text not null
);
alter table private.dashboard_access enable row level security;
insert into private.dashboard_access (code_hash)
values (encode(sha256(convert_to('여기에 접속 코드', 'UTF8')), 'hex'));

create function public.submit_apply_response(
  p_team text, p_genre text, p_price text, p_volume text,
  p_pains text[], p_pain_note text, p_email text, p_agreed boolean
) returns uuid
language plpgsql security definer set search_path = '' as $$
declare new_id uuid;
begin
  if p_agreed is not true then
    raise exception 'consent_required' using errcode = '22023';
  end if;
  insert into public.apply_responses (team, genre, price, volume, pains, pain_note, email)
  values (btrim(p_team), p_genre, p_price, p_volume, coalesce(p_pains, '{}'), btrim(coalesce(p_pain_note, '')), btrim(p_email))
  returning id into new_id;
  return new_id;
end $$;

create function public.get_apply_response(p_id uuid) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'id', r.id, 'created_at', r.created_at, 'team', r.team, 'genre', r.genre, 'price', r.price,
    'volume', r.volume, 'pains', to_jsonb(r.pains), 'pain_note', r.pain_note,
    'email', left(r.email, 1) || '***@' || split_part(r.email, '@', 2)
  )
  from public.apply_responses r where r.id = p_id;
$$;

create function public.list_apply_responses(p_code text) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
begin
  if p_code is null or not exists (
    select 1 from private.dashboard_access a
    where a.code_hash = encode(sha256(convert_to(p_code, 'UTF8')), 'hex')
  ) then
    return null;
  end if;
  return (
    select coalesce(jsonb_agg(jsonb_build_object(
      'id', r.id, 'created_at', r.created_at, 'team', r.team, 'genre', r.genre, 'price', r.price,
      'volume', r.volume, 'pains', to_jsonb(r.pains), 'pain_note', r.pain_note, 'email', r.email
    ) order by r.created_at desc), '[]'::jsonb)
    from public.apply_responses r
  );
end $$;

revoke execute on function public.submit_apply_response(text, text, text, text, text[], text, text, boolean) from public, authenticated;
revoke execute on function public.get_apply_response(uuid) from public, authenticated;
revoke execute on function public.list_apply_responses(text) from public, authenticated;
grant execute on function public.submit_apply_response(text, text, text, text, text[], text, text, boolean) to anon;
grant execute on function public.get_apply_response(uuid) to anon;
grant execute on function public.list_apply_responses(text) to anon;
