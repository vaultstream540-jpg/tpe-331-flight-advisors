import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { IMAGE_LIBRARY } from "@/lib/images";
import { pageHead } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { AircraftExperience } from "@/components/site/AircraftExperience";

export const Route = createFileRoute("/expertise")({
  head: () => pageHead("TPE 331 Expertise | TPE 331 CONSULTING", "Specialist experience with TPE 331 turboprop engines and the aircraft equipped with them."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="TPE 331 CONSULTING" title="TPE 331 Expertise" intro="Specialist experience with TPE 331 turboprop engines and the aircraft equipped with them." image={IMAGE_LIBRARY.commander.src} alt={IMAGE_LIBRARY.commander.alt}>
        <Button asChild variant="gold" size="xl"><Link to="/contact">Request a Consultation</Link></Button>
      </PageHero>
      <section className="mx-auto max-w-4xl px-5 py-20 text-lg leading-relaxed text-foreground/85"><p>With 25 years building new and overhauling turboprop engines and 20 years specializing in the TPE 331, we understand these engines from the inside out — from fuel control and propeller governor behaviour to torque, temperature limits and rigging.</p></section>
      <AircraftExperience />
      <CtaBand />
    </>
  );
}
