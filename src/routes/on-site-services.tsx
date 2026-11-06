import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { IMAGE_LIBRARY } from "@/lib/images";
import { pageHead } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/on-site-services")({
  head: () => pageHead("On-Site Technical Services | TPE 331 CONSULTING", "On-site technical consultation, inspections, troubleshooting and maintenance support at your facility or designated aircraft location."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="TPE 331 CONSULTING" title="On-Site Technical Services" intro="On-site technical consultation, inspections, troubleshooting and maintenance support at your facility or designated aircraft location." image={IMAGE_LIBRARY.inspection.src} alt={IMAGE_LIBRARY.inspection.alt}>
        <Button asChild variant="gold" size="xl"><Link to="/contact">Request On-Site Service</Link></Button>
      </PageHero>
      <section className="mx-auto max-w-4xl px-5 py-20 text-lg leading-relaxed text-foreground/85"><p>Travel policy: travel, accommodation and other applicable expenses are the responsibility of the customer. All applicable expenses must be discussed and agreed upon before travel arrangements are made. Maintenance and inspection work is performed subject to applicable FAA regulations, authorization and maintenance requirements.</p></section>
      <CtaBand />
    </>
  );
}
