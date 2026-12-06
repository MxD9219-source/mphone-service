CREATE TABLE public.site_content (
  key text PRIMARY KEY,
  value jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.site_content TO anon, authenticated;
GRANT ALL ON public.site_content TO service_role;
ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read site content" ON public.site_content FOR SELECT TO anon, authenticated USING (true);
INSERT INTO public.site_content (key, value) VALUES ('site', '{}'::jsonb);

CREATE TABLE public.admin_auth (
  id integer PRIMARY KEY CHECK (id = 1),
  pin_hash text NOT NULL,
  failed_attempts integer NOT NULL DEFAULT 0,
  locked_until timestamptz
);
GRANT ALL ON public.admin_auth TO service_role;
ALTER TABLE public.admin_auth ENABLE ROW LEVEL SECURITY;
INSERT INTO public.admin_auth (id, pin_hash) VALUES (1, '60513304c4673e6bac30976e0f5c7df2:ce705e66f69af84989e45b9844ee96e7317373c8a076528266223eb103056038');

CREATE TABLE public.admin_sessions (
  token_hash text PRIMARY KEY,
  expires_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX admin_sessions_expires_idx ON public.admin_sessions (expires_at);
GRANT ALL ON public.admin_sessions TO service_role;
ALTER TABLE public.admin_sessions ENABLE ROW LEVEL SECURITY;