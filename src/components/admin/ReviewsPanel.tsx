import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { deleteReview, listReviews, updateReview } from "@/lib/admin.functions";
import {
  ConfirmButton,
  Empty,
  Field,
  PanelHeader,
  Pill,
  Stars,
  formatDate,
  useAdminMutation,
  useAdminQuery,
} from "./ui";

const FILTERS = ["pending", "approved", "rejected", "all"] as const;
const FILTER_LABELS: Record<(typeof FILTERS)[number], string> = {
  pending: "Pending",
  approved: "Approved",
  rejected: "Rejected",
  all: "All reviews",
};

type Draft = {
  customer_name: string;
  company: string;
  aircraft_type: string;
  service_received: string;
  rating: number;
  body: string;
};

export function ReviewsPanel() {
  const fetchReviews = useServerFn(listReviews);
  const { data, isPending } = useAdminQuery(["reviews"], () => fetchReviews());
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("pending");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);

  const save = useAdminMutation(useServerFn(updateReview), {
    success: "Review updated",
    invalidate: [["reviews"], ["site"]],
  });
  const remove = useAdminMutation(useServerFn(deleteReview), {
    success: "Review deleted",
    invalidate: [["reviews"], ["site"]],
  });

  const rows = (data ?? []).filter((r) => filter === "all" || r.status === filter);

  const startEdit = (r: NonNullable<typeof data>[number]) => {
    setEditingId(r.id);
    setDraft({
      customer_name: r.customer_name,
      company: r.company ?? "",
      aircraft_type: r.aircraft_type ?? "",
      service_received: r.service_received ?? "",
      rating: r.rating,
      body: r.body,
    });
  };

  const commitEdit = (id: string) => {
    if (!draft) return;
    save.mutate({
      id,
      customer_name: draft.customer_name,
      company: draft.company.trim() || null,
      aircraft_type: draft.aircraft_type.trim() || null,
      service_received: draft.service_received,
      rating: draft.rating,
      body: draft.body,
    });
    setEditingId(null);
    setDraft(null);
  };

  return (
    <div className="space-y-5">
      <PanelHeader
        title="Reviews"
        description="New submissions wait here until you approve them. Nothing publishes on its own."
      >
        <Select value={filter} onValueChange={(v) => setFilter(v as (typeof FILTERS)[number])}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {FILTERS.map((f) => (
              <SelectItem key={f} value={f}>
                {FILTER_LABELS[f]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </PanelHeader>

      {isPending && <p className="text-sm text-muted-foreground">Loading reviews…</p>}
      {!isPending && rows.length === 0 && <Empty>No reviews in this view.</Empty>}

      {rows.map((r) => {
        const editing = editingId === r.id && draft;
        return (
          <article key={r.id} className="rounded-lg border border-border bg-card p-4 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-semibold text-navy">{r.customer_name}</h2>
                  <Pill tone={r.status === "approved" ? "green" : r.status === "rejected" ? "red" : "gold"}>
                    {r.status}
                  </Pill>
                  {r.featured && <Pill tone="blue">Featured</Pill>}
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {r.company ? `${r.company} · ` : ""}
                  {r.aircraft_type ? `${r.aircraft_type} · ` : ""}
                  {r.service_received || "Service not stated"}
                </p>
                <div className="mt-1 flex items-center gap-2">
                  <Stars rating={r.rating} />
                  <span className="text-xs text-muted-foreground">{formatDate(r.created_at)}</span>
                </div>
              </div>
            </div>

            {editing ? (
              <div className="mt-4 space-y-3 rounded-md border border-border bg-muted/40 p-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Name">
                    <Input
                      value={draft.customer_name}
                      onChange={(e) => setDraft({ ...draft, customer_name: e.target.value })}
                    />
                  </Field>
                  <Field label="Company (optional)">
                    <Input
                      value={draft.company}
                      onChange={(e) => setDraft({ ...draft, company: e.target.value })}
                    />
                  </Field>
                  <Field label="Aircraft type (optional)">
                    <Input
                      value={draft.aircraft_type}
                      onChange={(e) => setDraft({ ...draft, aircraft_type: e.target.value })}
                    />
                  </Field>
                  <Field label="Service received">
                    <Input
                      value={draft.service_received}
                      onChange={(e) => setDraft({ ...draft, service_received: e.target.value })}
                    />
                  </Field>
                </div>
                <Field label="Star rating">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Button
                        key={n}
                        type="button"
                        size="sm"
                        variant={n <= draft.rating ? "gold" : "outline"}
                        onClick={() => setDraft({ ...draft, rating: n })}
                      >
                        {n}
                      </Button>
                    ))}
                  </div>
                </Field>
                <Field label="Review text">
                  <Textarea
                    value={draft.body}
                    className="min-h-28"
                    onChange={(e) => setDraft({ ...draft, body: e.target.value })}
                  />
                </Field>
                <div className="flex gap-2">
                  <Button size="sm" variant="navy" onClick={() => commitEdit(r.id)} disabled={save.isPending}>
                    Save changes
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      setEditingId(null);
                      setDraft(null);
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed">{r.body}</p>
            )}

            <div className="mt-3 flex flex-wrap gap-2">
              {r.status !== "approved" && (
                <Button
                  size="sm"
                  variant="navy"
                  disabled={save.isPending}
                  onClick={() => save.mutate({ id: r.id, status: "approved" })}
                >
                  Approve
                </Button>
              )}
              {r.status !== "rejected" && (
                <Button
                  size="sm"
                  variant="outline"
                  disabled={save.isPending}
                  onClick={() => save.mutate({ id: r.id, status: "rejected" })}
                >
                  Reject
                </Button>
              )}
              <Button
                size="sm"
                variant={r.featured ? "gold" : "outline"}
                disabled={save.isPending}
                onClick={() => save.mutate({ id: r.id, featured: !r.featured })}
              >
                {r.featured ? "Featured" : "Feature"}
              </Button>
              <Button size="sm" variant="ghost" onClick={() => startEdit(r)}>
                Edit
              </Button>
              <ConfirmButton
                label="Delete"
                title="Delete this review?"
                description="The review is removed permanently and cannot be restored."
                busy={remove.isPending}
                onConfirm={() => remove.mutate({ id: r.id })}
              />
            </div>
          </article>
        );
      })}
    </div>
  );
}
