CREATE TABLE public.lead_assessments (
 enquiry_id uuid PRIMARY KEY REFERENCES public.enquiries(id) ON DELETE CASCADE,
 status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','completed','failed','paused')),
 score integer CHECK (score BETWEEN 0 AND 100),
 summary text,
 worth_call boolean NOT NULL DEFAULT false,
 missing_details jsonb NOT NULL DEFAULT '[]',
 reason text,
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.lead_assessments TO authenticated;
GRANT ALL ON public.lead_assessments TO service_role;
ALTER TABLE public.lead_assessments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read lead assessments" ON public.lead_assessments FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE TABLE public.lead_ai_control (
 id text PRIMARY KEY,
 paused boolean NOT NULL DEFAULT false,
 reason text,
 updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.lead_ai_control TO authenticated;
GRANT ALL ON public.lead_ai_control TO service_role;
ALTER TABLE public.lead_ai_control ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read AI status" ON public.lead_ai_control FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));