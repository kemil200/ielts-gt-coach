-- IELTS GT Coach: cloud sync schema (idempotent)
create table if not exists sync_users (
  id          uuid primary key default gen_random_uuid(),
  key_hash    text not null unique,            -- sha256 of the device sync key; the key itself is never stored
  state       jsonb,
  rev         integer not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table if not exists recordings (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references sync_users(id) on delete cascade,
  object_key    text not null unique,          -- key in the "uploads" bucket
  content_type  text not null,
  size_bytes    integer not null,
  label         text,
  duration_sec  real,
  transcript    text,
  created_at    timestamptz not null default now()
);

create index if not exists recordings_user_created on recordings (user_id, created_at desc);
