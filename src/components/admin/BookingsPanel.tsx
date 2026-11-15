import { useServerFn } from "@tanstack/react-start";
import { Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { listBookings } from "@/lib/admin.functions";
import { Empty, PanelHeader, Pill, formatDate, formatSlot, useAdminQuery } from "./ui";

const TONE: Record<string, "green" | "gold" | "red" | "neutral"> = {
  confirmed: "green",
  reserved: "gold",
  failed: "red",
  unknown: "red",
};

export function BookingsPanel() {
  const fetchBookings = useServerFn(listBookings);
  const { data, isPending } = useAdminQuery(["bookings"], () => fetchBookings());

  return (
    <div className="space-y-5">
      <PanelHeader
        title="Consultations"
        description="Slots visitors booked from the calendar, with their Google Meet link."
      />
      {isPending && <p className="text-sm text-muted-foreground">Loading bookings…</p>}
      {!isPending && (data ?? []).length === 0 && <Empty>No consultations booked yet.</Empty>}

      {(data ?? []).map((b) => (
        <article key={b.id} className="rounded-lg border border-border bg-card p-4 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-semibold text-navy">{b.full_name}</h2>
                <Pill tone={TONE[b.status] ?? "neutral"}>{b.status}</Pill>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {b.email} · booked {formatDate(b.created_at)}
              </p>
              <p className="mt-1 text-sm font-medium text-navy">{formatSlot(b.starts_at, b.ends_at)}</p>
              {b.message && <p className="mt-2 whitespace-pre-wrap text-sm">{b.message}</p>}
            </div>
            {b.meet_url && (
              <Button asChild size="sm" variant="outline">
                <a href={b.meet_url} target="_blank" rel="noreferrer">
                  <Video className="h-3.5 w-3.5" />
                  Meet link
                </a>
              </Button>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
