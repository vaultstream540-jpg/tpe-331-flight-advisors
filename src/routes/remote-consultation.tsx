import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { IMAGE_LIBRARY } from "@/lib/images";
import { pageHead } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/remote-consultation")({
  head: () => pageHead("Remote Consultation | TPE 331 CONSULTING", "Remote technical, troubleshooting, performance and pre-purchase consultation for customers in the US and internationally, including Europe."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="TPE 331 CONSULTING" title="Remote Consultation" intro="Remote technical, troubleshooting, performance and pre-purchase consultation for customers in the US and internationally, including Europe." image={IMAGE_LIBRARY.aircraft.src} alt={IMAGE_LIBRARY.aircraft.alt}>
        <Button asChild variant="gold" size="xl"><Link to="/contact">Send a Consultation Enquiry</Link></Button>
        <Button asChild variant="outlineLight" size="xl"><Link to="/book">Book a Google Meet consultation</Link></Button>
        <Button asChild variant="outlineLight" size="xl"><Link to="/ask">Ask a quick question</Link></Button>
      </PageHero>
      <section className="mx-auto max-w-4xl px-5 py-20 text-lg leading-relaxed text-foreground/85"><p>We welcome international customer enquiries for remote technical consultation, engine troubleshooting consultation, engine performance consultation, pre-purchase technical guidance and technical discussions.</p></section>
      <CtaBand />
    </>
  );
}
