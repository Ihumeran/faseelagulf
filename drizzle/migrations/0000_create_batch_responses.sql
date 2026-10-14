CREATE TABLE public.batch_responses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  variety text NOT NULL,
  grade text NOT NULL,
  product_line text NOT NULL,
  estimated_rate text NOT NULL,
  accepted boolean NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT ON public.batch_responses TO authenticated;
GRANT ALL ON public.batch_responses TO service_role;
ALTER TABLE public.batch_responses ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own responses select" ON public.batch_responses FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "own responses insert" ON public.batch_responses FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);