import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, GraduationCap, Settings2, Wrench } from "lucide-react";
import { useSite, COMPLIANCE_NOTE } from "@/lib/site";
import { IMAGE_LIBRARY, resolveImage } from "@/lib/images";
import { pageHead } from "@/lib/seo";
import { PageHero, SectionHeading } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { AircraftExperience } from "@/components/site/AircraftExperience";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About Our Experience | TPE 331 CONSULTING", "40+ years in aviation, 25 years building and overhauling turboprops and 20 years with TPE 331 engines. FAA A&P credentials belong to the individual professional.", { path: "/about", image: IMAGE_LIBRARY.aircraft.src }),
  component: About,
});

const CREDS = [
  { icon: Award, title: "40+ years", text: "Aviation experience as an FAA-licensed Airframe and Powerplant (A&P) professional." },
  { icon: GraduationCap, title: "Embry-Riddle", text: "Degree in Aircraft Maintenance, Embry-Riddle Aeronautical University, Daytona Beach, Florida." },
  { icon: Settings2, title: "25 years", text: "Building new and overhauling turboprop engines." },
  { icon: Wrench, title: "20 years", text: "Specializing in TPE 331 engines and the aircraft they power." },
];

function About() {
  const { about } = useSite();
  const img = resolveImage(about.image, "hangar");
  return (
    <>
      <PageHero eyebrow="About us" title={about.heading || "About TPE 331 CONSULTING"} image={IMAGE_LIBRARY.aircraft.src} alt={IMAGE_LIBRARY.aircraft.alt} />
      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-24 lg:grid-cols-[1.1fr_1fr]">
        <div className="space-y-5 text-lg leading-relaxed text-foreground/85">
          {(about.body || "").split(/\n\n+/).map((p, i) => <p key={i} className={i === 0 ? "font-display text-2xl text-primary" : ""}>{p}</p>)}
        </div>
        <img src={img.src} alt={img.alt} loading="lazy" width={1600} height={1072} className="rounded-lg object-cover shadow-elegant" />
      </section>
      <section className="bg-navy-deep text-navy-foreground">
        <div className="mx-auto max-w-7xl px-5 py-24">
          <p className="eyebrow">Experience & credentials</p>
          <h2 className="mt-3 text-4xl font-semibold md:text-5xl">Turboprop experience and qualifications</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CREDS.map((c) => (
              <div key={c.title} className="rounded-lg border border-navy-foreground/15 bg-navy-foreground/5 p-7">
                <c.icon className="h-7 w-7 text-gold" />
                <p className="mt-5 font-display text-3xl font-semibold">{c.title}</p>
                <p className="mt-2 text-sm text-silver">{c.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-xs leading-relaxed text-silver/80">{COMPLIANCE_NOTE}</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-24">
        <SectionHeading eyebrow="Technical consultation" title="Support for owners, operators and buyers" intro="Consultation covers troubleshooting, engine performance and pre-purchase assessment. The work depends on the aircraft, the issue and the agreed scope." />
      </section>
      <p className="mx-auto max-w-7xl px-5 pb-8 text-muted-foreground">See the <Link to="/services" className="underline">TPE 331 service details</Link> or <Link to="/contact" className="underline">tell us about your aircraft</Link>.</p>
      <AircraftExperience />
      <CtaBand />
    </>
  );
}
