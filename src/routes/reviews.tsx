import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { reviewsQuery } from "@/lib/site";
import { IMAGE_LIBRARY } from "@/lib/images";
import { pageHead } from "@/lib/seo";
import { PageHero, SectionHeading } from "@/components/site/PageHero";
import { ReviewCard } from "@/components/site/ReviewCard";
import { ReviewForm } from "@/components/site/ReviewForm";

export const Route = createFileRoute("/reviews")({
  head: () => pageHead("Customer Reviews | TPE 331 CONSULTING", "Read published customer feedback or submit a review of your TPE 331 consulting service. Reviews are checked before publication; email addresses stay private.", { path: "/reviews", image: IMAGE_LIBRARY.aircraft.src }),
  loader: ({ context }) => context.queryClient.ensureQueryData(reviewsQuery(false)),
  component: Reviews,
});

function Reviews() {
  const { data } = useSuspenseQuery(reviewsQuery(false));
  return (
    <>
      <PageHero eyebrow="Customer reviews" title="Customer reviews" image={IMAGE_LIBRARY.aircraft.src} alt={IMAGE_LIBRARY.aircraft.alt} />
      <section className="mx-auto max-w-7xl px-5 py-20">
        {data.length ? <div className="grid gap-6 md:grid-cols-3">{data.map((r) => <ReviewCard key={r.id} r={r} />)}</div>
          : <p className="text-center text-muted-foreground">No published reviews yet.</p>}
      </section>
      <section className="mx-auto max-w-4xl px-5 pb-24">
        <SectionHeading eyebrow="Your feedback" title="Review your consultation" />
        <div className="mt-8"><ReviewForm /></div>
      </section>
    </>
  );
}
