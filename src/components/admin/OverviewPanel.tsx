import { useServerFn } from "@tanstack/react-start";
import { Link } from "@tanstack/react-router";
import { CalendarClock, Inbox, Star, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";
import { listBookings, listEnquiries, listReviews } from "@/lib/admin.functions";
import { formatSlot } from "./ui";
import { useAdminQuery } from "./ui";

function Stat({
  label,
  value,
  hint,
  tone,
}: {
  label: string;
  value: string | number;
  hint: string;
  tone: "gold" | "navy" | "muted";
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-4 shadow-sm">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
      <p
        className={
          "mt-1 font-display text-3xl font-semibold " +
          (tone === "gold" ? "text-gold" : tone === "navy" ? "text-navy" : "text-muted-foreground")
        }
      >
        {value}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
    </div>
  );
}

export function OverviewPanel() {
  const fetchEnquiries = useServerFn(listEnquiries);
  const fetchReviews = useServerFn(listReviews);
  const fetchBookings = useServerFn(listBookings);
  const enquiries = useAdminQuery(["enquiries"], () => fetchEnquiries());
  const reviews = useAdminQuery(["reviews"], () => fetchReviews());
  const bookings = useAdminQuery(["bookings"], () => fetchBookings());

  const enq = enquiries.data ?? [];
  const rev = reviews.data ?? [];
  const bks = bookings.data ?? [];

  const fresh = enq.filter((e) => e.status === "new").length;
  const calls = enq.filter((e) => e.assessment?.worth_call).length;
  const pending = rev.filter((r) => r.status === "pending").length;
  const next = bks
    .filter((b) => new Date(b.starts_at).getTime() >= Date.now() && b.status !== "failed")
    .sort((a, b) => new Date(a.starts_at).getTime() - new Date(b.starts_at).getTime())[0];

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-semibold text-navy">Overview</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          What needs your attention on the website today.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="New enquiries" value={fresh} hint="Not yet marked contacted" tone="navy" />
        <Stat label="Worth a call" value={calls} hint="Matched your ideal customer" tone="gold" />
        <Stat label="Reviews awaiting approval" value={pending} hint="Nothing publishes until approved" tone="muted" />
        <Stat label="Booked consultations" value={bks.length} hint="From the calendar" tone="navy" />
      </div>

      <div className="grid gap-3 lg:grid-cols-2">
        <section className="rounded-lg border border-border bg-card p-4 shadow-sm">
          <h2 className="flex items-center gap-2 font-semibold text-navy">
            <PhoneCall className="h-4 w-4 text-gold" />
            Enquiries worth calling
          </h2>
          {calls === 0 && (
            <p className="mt-2 text-sm text-muted-foreground">
              None yet. A lead is flagged when it names the engine model, serial number and an
              overhaul need or timeline, with contact details.
            </p>
          )}
          <ul className="mt-2 space-y-2">
            {enq
              .filter((e) => e.assessment?.worth_call)
              .slice(0, 5)
              .map((e) => (
                <li key={e.id} className="rounded-md bg-muted/60 p-2.5 text-sm">
                  <span className="font-medium text-navy">{e.full_name}</span>
                  <span className="text-muted-foreground">
                    {" "}
                    · {e.aircraft_type || "aircraft not stated"} · score {e.assessment?.score ?? 0}
                  </span>
                </li>
              ))}
          </ul>
          <Button asChild size="sm" variant="outline" className="mt-3">
            <Link to="/admin">Open enquiries</Link>
          </Button>
        </section>

        <section className="rounded-lg border border-border bg-card p-4 shadow-sm">
          <h2 className="flex items-center gap-2 font-semibold text-navy">
            <CalendarClock className="h-4 w-4 text-gold" />
            Next consultation
          </h2>
          {next ? (
            <p className="mt-2 text-sm">
              <span className="font-medium text-navy">{next.full_name}</span>
              <span className="text-muted-foreground"> · {formatSlot(next.starts_at, next.ends_at)}</span>
            </p>
          ) : (
            <p className="mt-2 text-sm text-muted-foreground">Nothing scheduled ahead.</p>
          )}
          <div className="mt-3 flex flex-wrap gap-2">
            <Button asChild size="sm" variant="outline">
              <Link to="/admin">
                <Inbox className="h-3.5 w-3.5" />
                Enquiries
              </Link>
            </Button>
            <Button asChild size="sm" variant="outline">
              <Link to="/admin">
                <Star className="h-3.5 w-3.5" />
                Reviews
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
