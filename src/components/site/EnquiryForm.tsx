import { useRef, useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { CheckCircle2 } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { submitEnquiry } from "@/lib/enquiry.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SERVICE_OPTIONS } from "@/lib/site";

const schema = z.object({
  full_name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email address").max(255),
  phone: z.string().trim().max(40).regex(/^[0-9+()\-.\s]*$/, "Use digits and + ( ) - only"),
  company: z.string().trim().max(120),
  aircraft_type: z.string().trim().max(120),
  aircraft_location: z.string().trim().max(160),
  service_required: z.string().trim().min(1, "Please choose a service").max(160),
  consultation_method: z.string().trim().max(60),
  message: z.string().trim().min(10, "Please write at least 10 characters").max(3000),
});

const selectCls = "flex h-10 w-full rounded-md border border-input bg-card px-3 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring";

export function EnquiryForm({ source = "contact", defaultService = "", defaultMethod = "", compact = false }: { source?: string; defaultService?: string; defaultMethod?: string; compact?: boolean }) {
  const sendEnquiry = useServerFn(submitEnquiry);
  // Timing is measured from the visitor's first keystroke, not from page load,
  // so a slow-hydrating page cannot discard a genuine enquiry.
  const started = useRef(0);
  const stamp = () => {
    if (!started.current) started.current = Date.now();
  };
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (fd["website"] || !started.current || Date.now() - started.current < 1200) {
      // Honeypot filled, or no real interaction recorded: never claim it was received.
      setErrors({ form: "Please check your details and send the enquiry again." });
      return;
    }
    const parsed = schema.safeParse(fd);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => (errs[String(i.path[0])] = i.message));
      setErrors(errs); return;
    }
    setErrors({}); setBusy(true);
    const v = parsed.data;
    try {
      const result = await sendEnquiry({ data: { ...v, source, website: "" } });
      if (!result.ok) { toast.error(result.error ?? "Your enquiry could not be sent."); return; }
      setDone(true);
    } catch { toast.error("We could not confirm your enquiry. Please email or call us before sending it again."); }
    finally { setBusy(false); }
  }

  if (done) return (
    <div role="status" className="rounded-lg border border-gold/40 bg-card p-10 text-center">
      <CheckCircle2 className="mx-auto h-12 w-12 text-gold" />
      <h3 className="mt-4 text-3xl font-semibold text-primary">Thank you. Your enquiry has been received.</h3>
      <p className="mt-3 text-muted-foreground">Your details are saved for review. If you need to add anything, email or call us.</p>
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate onInput={stamp} onChange={stamp} className={compact ? "grid gap-6 md:grid-cols-2" : "grid gap-5 rounded-lg border bg-card p-6 md:grid-cols-2 md:p-9"}>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <F error={errors["full_name"]} name="full_name" label="Full name *"><Input id="full_name" name="full_name" autoComplete="name" maxLength={100} /></F>
      <F error={errors["email"]} name="email" label="Email address *"><Input id="email" name="email" type="email" autoComplete="email" maxLength={255} /></F>
      {compact ? <><input type="hidden" name="phone" value="" /><input type="hidden" name="company" value="" /></> : <>
      <F error={errors["phone"]} name="phone" label="Phone number"><Input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={40} /></F>
      <F error={errors["company"]} name="company" label="Company name (optional)"><Input id="company" name="company" maxLength={120} /></F></>}
      <F error={errors["aircraft_type"]} name="aircraft_type" label="Aircraft type"><Input id="aircraft_type" name="aircraft_type" placeholder="e.g. MU-2B, Turbo Commander" maxLength={120} /></F>
      {compact ? <><input type="hidden" name="aircraft_location" value="" /><input type="hidden" name="service_required" value={defaultService || "Other"} /><input type="hidden" name="consultation_method" value={defaultMethod} /></> : <>
      <F error={errors["aircraft_location"]} name="aircraft_location" label="Aircraft location"><Input id="aircraft_location" name="aircraft_location" placeholder="City, State / Country" maxLength={160} /></F>
      <F error={errors["service_required"]} name="service_required" label="Service required *">
        <select id="service_required" name="service_required" defaultValue={defaultService} className={selectCls}>
          <option value="">Choose a service</option>
          {SERVICE_OPTIONS.map((s) => <option key={s}>{s}</option>)}
        </select>
      </F>
      <F error={errors["consultation_method"]} name="consultation_method" label="Preferred consultation method">
        <select id="consultation_method" name="consultation_method" defaultValue={defaultMethod} className={selectCls}>
          <option value="">No preference</option>
          {["Phone call", "Email", "Video call", "On-site visit", "WhatsApp"].map((s) => <option key={s}>{s}</option>)}
        </select>
      </F></>}
      <div className="md:col-span-2"><F error={errors["message"]} name="message" label="Message *"><Textarea id="message" name="message" rows={6} maxLength={3000} placeholder="Describe the issue and the support you need. If available, include engine model, serial number, time since overhaul and your timing." /></F></div>
      <div className="md:col-span-2"><Button type="submit" variant={compact ? "gold" : "navy"} size="xl" disabled={busy} className="w-full md:w-auto">{busy ? "Sending…" : "Send enquiry"}</Button>
        {errors["form"] && <p className="mt-3 text-sm text-destructive">{errors["form"]}</p>}</div>
    </form>
  );
}

function F({ name, label, error, children }: { name: string; label: string; error?: string | undefined; children: React.ReactNode }) {
  return <div className="space-y-1.5"><Label htmlFor={name}>{label}</Label>{children}{error && <p className="text-xs text-destructive">{error}</p>}</div>;
}
