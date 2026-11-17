import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { IMAGE_LIBRARY } from "@/lib/images";
import { pageHead } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { AircraftExperience } from "@/components/site/AircraftExperience";

export const Route = createFileRoute("/expertise")({
  head: () => pageHead("TPE 331 Engine Expertise | TPE 331 CONSULTING", "TPE 331 experience covering fuel controls, propeller governors, torque, temperature and rigging, with Merlin, Twin Commander and Mitsubishi MU-2 aircraft.", { path: "/expertise", image: IMAGE_LIBRARY.commander.src }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="TPE 331 CONSULTING" title="TPE 331 engine expertise" intro="Twenty years specializing in TPE 331 engines, supported by 25 years building new and overhauling turboprops." image={IMAGE_LIBRARY.commander.src} alt={IMAGE_LIBRARY.commander.alt}>
        <Button asChild variant="gold" size="xl"><Link to="/contact">Request a Consultation</Link></Button>
      </PageHero>
      <section className="mx-auto max-w-4xl px-5 py-20 text-lg leading-relaxed text-foreground/85"><p>TPE 331 consultation covers fuel controls, propeller governors, torque and temperature limits, and engine and aircraft rigging. That experience supports troubleshooting and performance discussions, as well as engine-condition and pre-purchase assessments. See our <Link to="/services" className="underline">technical services</Link> for the work available.</p></section>
      <AircraftExperience />
      <CtaBand />
    </>
  );
}
