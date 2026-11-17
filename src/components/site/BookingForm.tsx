import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { Calendar, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { bookConsultation, getBookingSlots } from "@/lib/booking.functions";
import { BOOKING_TIME_ZONE } from "@/lib/booking";

export const bookingQuery = (duration: 30 | 60) => queryOptions({ queryKey: ["booking", duration], queryFn: () => getBookingSlots({ data: { duration } }), staleTime: 0 });

export function BookingForm() {
  const [duration, setDuration] = useState<30 | 60>(30);
  return <div className="mx-auto max-w-3xl px-5 py-14">
    <h1 className="font-display text-4xl font-semibold text-primary">Book a consultation</h1>
    <p className="mt-3 text-muted-foreground">Google Meet appointments: 30 or 60 minutes, daily from 7 AM to 8 PM Eastern.</p>
    <div className="my-6 flex gap-2" role="group" aria-label="Appointment length">
      {([30, 60] as const).map(n => <Button key={n} variant={duration === n ? "navy" : "outline"} aria-pressed={duration === n} onClick={() => setDuration(n)}>{n} minutes</Button>)}
    </div>
    <Slots key={duration} duration={duration} />
  </div>;
}

function Slots({ duration }: { duration: 30 | 60 }) {
  const { data, refetch } = useSuspenseQuery(bookingQuery(duration));
  const book = useServerFn(bookConsultation);
  const [start, setStart] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; message: string; meetUrl: string | null } | null>(null);
  const [requestId, setRequestId] = useState("");
  const format = new Intl.DateTimeFormat("en-US", { timeZone: BOOKING_TIME_ZONE, weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZoneName: "short" });
  if (result?.ok) return <div className="space-y-4 border-t py-8"><CheckCircle2 className="h-10 w-10 text-gold"/><h2 className="font-display text-3xl text-primary">Consultation booked</h2><p>{format.format(new Date(start))} · {duration} minutes</p><p>{result.message}</p>{result.meetUrl && <Button asChild variant="navy"><a href={result.meetUrl} target="_blank" rel="noreferrer">Open Google Meet</a></Button>}</div>;
  return <form className="grid gap-5" onSubmit={async e => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const id = requestId || crypto.randomUUID(); setRequestId(id); setBusy(true);
    try { setResult(await book({ data: { requestId: id, start, duration, name: String(form.get("name")), email: String(form.get("email")), message: String(form.get("message") ?? ""), website: String(form.get("website") ?? "") } })); }
    catch { setResult({ ok: false, message: "Booking could not be confirmed. Please send an enquiry.", meetUrl: null }); }
    finally { setBusy(false); }
  }}>
    <Label htmlFor="appointment">Available appointment (Eastern time)</Label>
    <select id="appointment" required disabled={busy} value={start} onChange={e => { setStart(e.target.value); setRequestId(""); setResult(null); }} className="h-12 w-full min-w-0 rounded-md border border-input bg-card px-3 text-sm">
      <option value="">Choose a time…</option>{data.slots.map(s => <option key={s} value={s}>{format.format(new Date(s))}</option>)}
    </select>
    {data.error && <p role="alert" className="text-destructive">{data.error}</p>}
    {!data.error && !data.slots.length && <p>No appointments are currently available.</p>}
    <Button type="button" variant="outline" disabled={busy} onClick={() => { void refetch(); }}>Refresh available times</Button>
    <Label htmlFor="booking-name">Full name</Label><Input id="booking-name" name="name" required maxLength={100} autoComplete="name" />
    <Label htmlFor="booking-email">Email for your invitation</Label><Input id="booking-email" name="email" type="email" required maxLength={255} autoComplete="email" />
    <Label htmlFor="booking-message">Aircraft and consultation details</Label><Textarea id="booking-message" name="message" maxLength={3000} rows={4} placeholder="Describe your aircraft, engine and the question you want to discuss." />
    <input name="website" className="hidden" aria-hidden="true" tabIndex={-1} autoComplete="off" />
    {result && <p role="alert" className="text-destructive">{result.message}</p>}
    <Button variant="navy" size="xl" disabled={!start || busy}><Calendar className="mr-2 h-4 w-4"/>{busy ? "Booking…" : "Book consultation"}</Button>
  </form>;
}