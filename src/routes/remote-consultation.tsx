import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { IMAGE_LIBRARY } from "@/lib/images";
import { pageHead } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/remote-consultation")({
  head: () => pageHead("Remote TPE 331 Consultation | TPE 331 CONSULTING", "Discuss TPE 331 troubleshooting, engine performance or a pre-purchase assessment remotely. Enquiries welcome from the United States and internationally.", { path: "/remote-consultation", image: IMAGE_LIBRARY.aircraft.src }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="TPE 331 CONSULTING" title="Remote TPE 331 consultation" intro="Remote technical, troubleshooting, performance and pre-purchase consultation for customers in the US and internationally, including Europe." image={IMAGE_LIBRARY.aircraft.src} alt={IMAGE_LIBRARY.aircraft.alt}>
        <Button asChild variant="gold" size="xl"><Link to="/contact">Send a Consultation Enquiry</Link></Button>
        <Button asChild variant="outlineLight" size="xl"><Link to="/book">Book a Google Meet consultation</Link></Button>
        <Button asChild variant="outlineLight" size="xl"><Link to="/ask">Ask a quick question</Link></Button>
      </PageHero>
      <section className="mx-auto max-w-4xl px-5 py-20 text-lg leading-relaxed text-foreground/85"><p>Use the <Link to="/contact" className="underline">enquiry form</Link> to describe an engine problem, discuss performance or request pre-purchase guidance. You can also <Link to="/book" className="underline">choose an available Google Meet appointment</Link>.</p><p className="mt-5">For a general question about the services available, use the <Link to="/ask" className="underline">website Q&amp;A helper</Link>. Its answers are not aircraft-specific maintenance advice.</p></section>
      <CtaBand />
    </>
  );
}
