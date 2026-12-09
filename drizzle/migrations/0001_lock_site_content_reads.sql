DO $$ DECLARE r record; BEGIN FOR r IN SELECT policyname FROM pg_policies WHERE schemaname='public' AND tablename='site_content' LOOP EXECUTE format('DROP POLICY %I ON public.site_content', r.policyname); END LOOP; END $$;
REVOKE ALL ON public.site_content FROM anon, authenticated;
GRANT ALL ON public.site_content TO service_role;