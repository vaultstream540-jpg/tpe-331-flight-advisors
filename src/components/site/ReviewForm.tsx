import { useRef, useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { CheckCircle2, Star } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SERVICE_OPTIONS } from "@/lib/site";

const schema = z.object({
  customer_name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email address").max(255),
  company: z.string().trim().max(120),
  aircraft_type: z.string().trim().max(120),
  service_received: z.string().trim().min(1, "Please choose the service received").max(160),
  rating: z.coerce.number().int().min(1, "Please choose a rating").max(5),
  body: z.string().trim().min(10, "Please write at least 10 characters").max(2000),
});

export function ReviewForm() {
  // Timing is measured from the visitor's first interaction, not from page load.
  const started = useRef(0);
  const stamp = () => {
    if (!started.current) started.current = Date.now();
  };
  const [rating, setRating] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (fd["website"] || !started.current || Date.now() - started.current < 1200) {
      // Honeypot filled, or no real interaction recorded: never claim it was received.
      setErrors({ form: "Please check your review and submit it again." });
      return;
    }
    const parsed = schema.safeParse({ ...fd, rating });
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => (errs[String(i.path[0])] = i.message));
      setErrors(errs); return;
    }
    setErrors({}); setBusy(true);
    const v = parsed.data;
    const { error } = await supabase.from("reviews").insert({ ...v, company: v.company || null, aircraft_type: v.aircraft_type || null });
    setBusy(false);
    if (error) { toast.error(/already/.test(error.message) ? error.message : "Sorry, your review could not be submitted."); return; }
    setDone(true);
  }

  if (done) return (
    <div className="rounded-lg border bg-card p-10 text-center shadow-elegant">
      <CheckCircle2 className="mx-auto h-12 w-12 text-gold" />
      <h3 className="mt-4 text-3xl font-semibold text-primary">Thank you for your feedback</h3>
      <p className="mt-3 text-muted-foreground">Your review is saved and will appear if approved.</p>
    </div>
  );

  const err = (n: string) => errors[n] && <p className="text-xs text-destructive">{errors[n]}</p>;
  return (
    <form id="share" onSubmit={onSubmit} noValidate onInput={stamp} onChange={stamp} className="grid gap-5 rounded-lg border bg-card p-6 shadow-elegant md:grid-cols-2 md:p-9">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="space-y-1.5"><Label htmlFor="customer_name">Your name *</Label><Input id="customer_name" name="customer_name" maxLength={100} />{err("customer_name")}</div>
      <div className="space-y-1.5"><Label htmlFor="r_email">Email address * <span className="text-muted-foreground">(never published)</span></Label><Input id="r_email" name="email" type="email" maxLength={255} />{err("email")}</div>
      <div className="space-y-1.5"><Label htmlFor="r_company">Company name (optional)</Label><Input id="r_company" name="company" maxLength={120} /></div>
      <div className="space-y-1.5"><Label htmlFor="r_aircraft">Aircraft type (optional)</Label><Input id="r_aircraft" name="aircraft_type" maxLength={120} /></div>
      <div className="space-y-1.5"><Label htmlFor="service_received">Service received *</Label>
        <select id="service_received" name="service_received" defaultValue="" className="flex h-10 w-full rounded-md border border-input bg-card px-3 text-sm">
          <option value="">Choose a service</option>{SERVICE_OPTIONS.map((s) => <option key={s}>{s}</option>)}
        </select>{err("service_received")}</div>
      <div className="space-y-1.5"><Label>Star rating *</Label>
        <div className="flex gap-1" role="radiogroup" aria-label="Star rating">
          {[1, 2, 3, 4, 5].map((i) => (
            <button type="button" key={i} role="radio" aria-checked={rating === i} aria-label={`${i} star${i > 1 ? "s" : ""}`} onClick={() => setRating(i)} className="p-1">
              <Star className={`h-7 w-7 transition-colors ${i <= rating ? "fill-gold text-gold" : "text-silver"}`} />
            </button>
          ))}
        </div>{err("rating")}</div>
      <div className="space-y-1.5 md:col-span-2"><Label htmlFor="body">Your feedback *</Label><Textarea id="body" name="body" rows={5} maxLength={2000} />{err("body")}</div>
      <div className="md:col-span-2"><Button type="submit" variant="navy" size="xl" disabled={busy}>{busy ? "Submitting…" : "Submit review"}</Button>
        {errors["form"] && <p className="mt-3 text-sm text-destructive">{errors["form"]}</p>}
        <p className="mt-3 text-xs text-muted-foreground">Reviews are checked before publication. Your email address is not shown.</p></div>
    </form>
  );
}
