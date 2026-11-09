CREATE TABLE public.consultation_bookings (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 request_id uuid NOT NULL UNIQUE,
 starts_at timestamptz NOT NULL,
 ends_at timestamptz NOT NULL,
 full_name text NOT NULL,
 email text NOT NULL,
 message text NOT NULL DEFAULT '',
 status text NOT NULL DEFAULT 'reserved' CHECK (status IN ('reserved','confirmed','failed','unknown')),
 google_event_id text,
 meet_url text,
 created_at timestamptz NOT NULL DEFAULT now(),
 CHECK (ends_at > starts_at)
);
GRANT SELECT ON public.consultation_bookings TO authenticated;
GRANT ALL ON public.consultation_bookings TO service_role;
ALTER TABLE public.consultation_bookings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read consultation bookings" ON public.consultation_bookings FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE OR REPLACE FUNCTION public.reserve_consultation(_request_id uuid, _starts_at timestamptz, _ends_at timestamptz, _full_name text, _email text, _message text) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE result uuid;
BEGIN
 PERFORM pg_advisory_xact_lock(331700);
 SELECT id INTO result FROM public.consultation_bookings WHERE request_id = _request_id;
 IF result IS NOT NULL THEN RETURN result; END IF;
 IF EXISTS (SELECT 1 FROM public.consultation_bookings WHERE status IN ('reserved','confirmed','unknown') AND starts_at < _ends_at AND ends_at > _starts_at) THEN RAISE EXCEPTION 'Slot unavailable'; END IF;
 INSERT INTO public.consultation_bookings(request_id,starts_at,ends_at,full_name,email,message) VALUES (_request_id,_starts_at,_ends_at,_full_name,_email,_message) RETURNING id INTO result;
 RETURN result;
END $$;
REVOKE ALL ON FUNCTION public.reserve_consultation(uuid,timestamptz,timestamptz,text,text,text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.reserve_consultation(uuid,timestamptz,timestamptz,text,text,text) TO service_role;