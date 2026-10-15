GRANT SELECT ON public.farms TO anon;
CREATE POLICY "public farms read" ON public.farms FOR SELECT TO anon, authenticated USING (true);