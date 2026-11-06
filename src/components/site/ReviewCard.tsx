import { Quote } from "lucide-react";
import { Stars } from "./Stars";

export type PublicReview = { id: string; customer_name: string; company: string | null; aircraft_type: string | null; service_received: string; rating: number; body: string; review_date: string };

export function ReviewCard({ r }: { r: PublicReview }) {
  return (
    <article className="flex h-full flex-col rounded-lg border bg-card p-7 shadow-elegant">
      <div className="flex items-center justify-between"><Stars value={r.rating} /><Quote className="h-6 w-6 text-gold/50" /></div>
      <p className="mt-5 flex-1 leading-relaxed text-foreground/85">“{r.body}”</p>
      <div className="mt-6 border-t pt-4">
        <p className="font-semibold text-primary">{r.customer_name}</p>
        <p className="text-sm text-muted-foreground">{[r.company, r.aircraft_type].filter(Boolean).join(" · ")}</p>
        <p className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">{r.service_received} · {new Date(r.review_date + "T00:00:00").toLocaleDateString("en-US", { month: "long", year: "numeric" })}</p>
      </div>
    </article>
  );
}
