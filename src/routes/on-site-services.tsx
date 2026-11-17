import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { IMAGE_LIBRARY } from "@/lib/images";
import { pageHead } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/on-site-services")({
  head: () => pageHead("On-Site TPE 331 Support | TPE 331 CONSULTING", "Request TPE 331 troubleshooting, inspection and technical support at your aircraft location. Travel and accommodation expenses are agreed before travel.", { path: "/on-site-services", image: IMAGE_LIBRARY.inspection.src }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="TPE 331 CONSULTING" title="On-site TPE 331 technical support" intro="On-site technical consultation, inspections, troubleshooting and maintenance support at your facility or designated aircraft location." image={IMAGE_LIBRARY.inspection.src} alt={IMAGE_LIBRARY.inspection.alt}>
        <Button asChild variant="gold" size="xl"><Link to="/contact">Request On-Site Service</Link></Button>
      </PageHero>
      <section className="mx-auto max-w-4xl px-5 py-20 text-lg leading-relaxed text-foreground/85"><p>Tell us where your aircraft is located and whether you need troubleshooting, an inspection or other <Link to="/services" className="underline">TPE 331 technical support</Link>.</p><h2 className="mt-8 text-2xl font-semibold text-primary">Travel expenses</h2><p className="mt-3">The customer pays travel, accommodation and other applicable expenses. All expenses must be discussed and agreed before travel arrangements are made.</p><p className="mt-5">Maintenance and inspection work remains subject to applicable FAA regulations, authorization and maintenance requirements.</p></section>
      <CtaBand />
    </>
  );
}
