CREATE TABLE public.pi_photos (
  id bigserial PRIMARY KEY,
  device_id text NOT NULL,
  path text NOT NULL,
  bytes integer NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX pi_photos_device_idx ON public.pi_photos (device_id, id DESC);
REVOKE ALL ON public.pi_photos FROM anon, authenticated;
GRANT ALL ON public.pi_photos TO service_role;
GRANT USAGE, SELECT ON SEQUENCE public.pi_photos_id_seq TO service_role;
ALTER TABLE public.pi_photos ENABLE ROW LEVEL SECURITY;