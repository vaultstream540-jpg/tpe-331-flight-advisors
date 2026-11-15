import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Phone, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  deleteEnquiry,
  listEnquiries,
  setEnquiryStatus,
} from "@/lib/admin.functions";
import { telHref } from "@/lib/site";
import {
  ConfirmButton,
  Empty,
  PanelHeader,
  Pill,
  formatDate,
  useAdminMutation,
  useAdminQuery,
} from "./ui";

const STATUSES = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "in_progress", label: "In progress" },
  { value: "completed", label: "Completed" },
] as const;

const TONE: Record<string, "gold" | "blue" | "green" | "neutral"> = {
  new: "gold",
  contacted: "blue",
  in_progress: "blue",
  completed: "green",
};

export function EnquiriesPanel() {
  const fetchEnquiries = useServerFn(listEnquiries);
  const { data, isPending } = useAdminQuery(["enquiries"], () => fetchEnquiries());
  const [filter, setFilter] = useState<string>("all");
  const [openId, setOpenId] = useState<string | null>(null);

  const changeStatus = useAdminMutation(useServerFn(setEnquiryStatus), {
    success: "Status updated",
    invalidate: [["enquiries"]],
  });
  const remove = useAdminMutation(useServerFn(deleteEnquiry), {
    success: "Enquiry deleted",
    invalidate: [["enquiries"]],
  });

  const rows = (data ?? []).filter((r) => filter === "all" || r.status === filter);

  return (
    <div className="space-y-5">
      <PanelHeader
        title="Enquiries"
        description="Every enquiry submitted through the website, with its lead assessment."
      >
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-44">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            {STATUSES.map((s) => (
              <SelectItem key={s.value} value={s.value}>
                {s.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </PanelHeader>

      {isPending && <p className="text-sm text-muted-foreground">Loading enquiries…</p>}
      {!isPending && rows.length === 0 && <Empty>No enquiries match this filter.</Empty>}

      {rows.map((row) => {
        const a = row.assessment;
        const expanded = openId === row.id;
        return (
          <article key={row.id} className="rounded-lg border border-border bg-card p-4 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="truncate font-semibold text-navy">{row.full_name}</h2>
                  <Pill tone={TONE[row.status] ?? "neutral"}>
                    {STATUSES.find((s) => s.value === row.status)?.label ?? row.status}
                  </Pill>
                  {a?.worth_call && <Pill tone="gold">Worth a call</Pill>}
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {row.email}
                  {row.phone ? ` · ${row.phone}` : ""}
                  {row.company ? ` · ${row.company}` : ""}
                  {row.aircraft_type ? ` · ${row.aircraft_type}` : ""}
                  {row.aircraft_location ? ` · ${row.aircraft_location}` : ""}
                </p>
                <p className="text-xs text-muted-foreground">
                  {row.service_required} · {formatDate(row.created_at)} · via {row.source}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {row.phone && (
                  <Button asChild size="sm" variant="outline">
                    <a href={telHref(row.phone)}>
                      <Phone className="h-3.5 w-3.5" />
                      Call
                    </a>
                  </Button>
                )}
                <Select
                  value={row.status}
                  onValueChange={(status) =>
                    changeStatus.mutate({ id: row.id, status: status as (typeof STATUSES)[number]["value"] })
                  }
                >
                  <SelectTrigger className="h-8 w-36">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {STATUSES.map((s) => (
                      <SelectItem key={s.value} value={s.value}>
                        {s.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {a && (
              <div className="mt-3 rounded-md bg-muted/60 p-3 text-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-navy">Lead score {a.score ?? 0}/100</span>
                  <Pill tone={a.worth_call ? "gold" : "neutral"}>
                    {a.worth_call ? "Call" : "No call yet"}
                  </Pill>
                  {a.status !== "completed" && <Pill tone="red">Assessment {a.status}</Pill>}
                </div>
                {a.summary && <p className="mt-1.5 text-muted-foreground">{a.summary}</p>}
                {Array.isArray(a.missing_details) && a.missing_details.length > 0 && (
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    Still needed: {(a.missing_details as string[]).join(", ")}
                  </p>
                )}
                {a.reason && <p className="mt-1.5 text-xs text-muted-foreground">{a.reason}</p>}
              </div>
            )}

            <div className="mt-3">
              <Textarea
                readOnly
                value={row.message}
                className={expanded ? "min-h-40" : "h-16 resize-none"}
                aria-label="Enquiry message"
              />
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <Button size="sm" variant="ghost" onClick={() => setOpenId(expanded ? null : row.id)}>
                  {expanded ? "Show less" : "Show full message"}
                </Button>
                <ConfirmButton
                  label="Delete"
                  title="Delete this enquiry?"
                  description="The enquiry and its lead assessment are removed permanently."
                  busy={remove.isPending}
                  onConfirm={() => remove.mutate({ id: row.id })}
                />
              </div>
            </div>
          </article>
        );
      })}

      {rows.length > 0 && (
        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <PhoneCall className="h-3.5 w-3.5" />
          Call flags follow the rules saved for your ideal customer: engine details, an overhaul need
          and contact details.
        </p>
      )}
    </div>
  );
}
