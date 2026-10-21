CREATE OR REPLACE FUNCTION public.redeem_seed_code(_code text) RETURNS integer LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE n integer; uid uuid := auth.uid(); c text := trim(_code);
BEGIN
  IF uid IS NULL THEN RAISE EXCEPTION 'Sign in to redeem credits'; END IF;
  IF c !~ '^620[0-9]{2}$' THEN RAISE EXCEPTION 'Invalid code'; END IF;
  n := right(c, 2)::integer;
  INSERT INTO public.seed_codes(code) VALUES (c) ON CONFLICT (code) DO NOTHING;
  UPDATE public.seed_codes SET redeemed_by = uid, redeemed_at = now() WHERE code = c AND redeemed_by IS NULL;
  IF NOT FOUND THEN RAISE EXCEPTION 'Code already used'; END IF;
  INSERT INTO public.credit_accounts(user_id) VALUES (uid) ON CONFLICT DO NOTHING;
  UPDATE public.credit_accounts SET balance = balance + n WHERE user_id = uid;
  INSERT INTO public.credit_ledger(user_id, amount, reason) VALUES (uid, n, 'DATEBIN seed deposit ' || c);
  RETURN n;
END $$;
REVOKE ALL ON FUNCTION public.redeem_seed_code(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.redeem_seed_code(text) TO authenticated;