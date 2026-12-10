create extension if not exists pg_net with schema extensions;

alter table public.pi_devices add column if not exists context text not null default '';

create table public.pi_jobs (
  id bigserial primary key,
  device_id text not null,
  batch text,
  pages int not null,
  photo_ids bigint[] not null,
  status text not null default 'pending',
  cursor int not null default 0,
  base_url text not null,
  context text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant all on public.pi_jobs to service_role;
grant usage, select on sequence public.pi_jobs_id_seq to service_role;
alter table public.pi_jobs enable row level security;
create index pi_jobs_device_idx on public.pi_jobs (device_id, id desc);

create table public.pi_job_items (
  id bigserial primary key,
  job_id bigint not null references public.pi_jobs(id) on delete cascade,
  seq int not null,
  kind text not null,
  page int not null,
  label text not null default '',
  question text not null default '',
  pages int[] not null default '{}',
  status text not null default 'pending',
  attempts int not null default 0,
  steps jsonb not null default '[]'::jsonb,
  error text,
  started_at timestamptz,
  updated_at timestamptz not null default now(),
  unique (job_id, seq)
);
grant all on public.pi_job_items to service_role;
grant usage, select on sequence public.pi_job_items_id_seq to service_role;
alter table public.pi_job_items enable row level security;

create table public.pi_step_key (
  id int primary key default 1 check (id = 1),
  secret text not null default encode(extensions.gen_random_bytes(32), 'hex')
);
grant all on public.pi_step_key to service_role;
alter table public.pi_step_key enable row level security;
insert into public.pi_step_key (id) values (1) on conflict do nothing;

create or replace function public.pi_job_kick()
returns trigger
language plpgsql
security definer
set search_path = public, extensions
as $$
declare k text;
begin
  if new.status <> 'running' then return new; end if;
  if tg_op = 'UPDATE' and old.cursor = new.cursor and old.status = new.status then return new; end if;
  select secret into k from public.pi_step_key where id = 1;
  perform net.http_post(
    url := new.base_url || '/api/public/pi-job-step',
    body := jsonb_build_object('job_id', new.id, 'cursor', new.cursor),
    headers := jsonb_build_object('Content-Type', 'application/json', 'X-Axon-Step-Key', k),
    timeout_milliseconds := 290000
  );
  return new;
end $$;
revoke execute on function public.pi_job_kick() from public, anon, authenticated;

create trigger pi_job_kick after insert or update of cursor, status on public.pi_jobs
for each row execute function public.pi_job_kick();