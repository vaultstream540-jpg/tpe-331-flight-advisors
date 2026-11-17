import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Award, GraduationCap, MapPinned, Plane, Settings2, Wrench, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { reviewsQuery, useSite } from "@/lib/site";
import { resolveImage, IMAGE_LIBRARY } from "@/lib/images";
import { pageHead } from "@/lib/seo";
import { SectionHeading } from "@/components/site/PageHero";
import { ReviewCard } from "@/components/site/ReviewCard";
import { CtaBand } from "@/components/site/CtaBand";
import { AdvisoryCarousel } from "@/components/site/AdvisoryCarousel";

export const Route = createFileRoute("/")({
  head: () => pageHead("TPE 331 Engine Consulting | TPE 331 CONSULTING", "TPE 331 troubleshooting, adjustments, rigging, inspections and pre-purchase consultation. Based in Sebastian, Florida, serving US and international customers.", { path: "/", image: IMAGE_LIBRARY.merlin.src, schemas: [{ "@context": "https://schema.org", "@type": "WebSite", name: "TPE 331 CONSULTING", description: "Technical consultation for TPE 331 engines and the aircraft they power.", inLanguage: "en-US" }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(reviewsQuery(true)),
  component: Home,
});

const HIGHLIGHTS = [
  { icon: Award, big: "40+", text: "Years of Aviation Experience" },
  { icon: GraduationCap, big: "A&P", text: "FAA Airframe and Powerplant (A&P) Licensed Professional" },
  { icon: Settings2, big: "25", text: "Years Building New and Overhauling Turboprop Engines" },
  { icon: Wrench, big: "20", text: "Years of Specialized TPE 331 Experience" },
  { icon: Plane, big: "TPE 331", text: "Aircraft Equipped with TPE 331 Engines" },
  { icon: MapPinned, big: "On-Site", text: "On-Site Technical Services Available" },
];

function Home() {
  const { home, sections, categories } = useSite();
  const { data: featured } = useSuspenseQuery(reviewsQuery(true));
  const hero = IMAGE_LIBRARY.merlin;
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy-deep text-navy-foreground">
        <img src={hero.src} alt={hero.alt} className="absolute inset-x-0 top-0 -z-10 h-auto w-full" width={1290} height={716} fetchPriority="high" />
        <div className="absolute inset-0 -z-10 bg-hero-overlay" />
        <div className="mx-auto flex max-w-7xl flex-col justify-end px-5 pb-10 pt-72 md:min-h-[780px] md:pb-24 md:pt-96">
          <p className="eyebrow animate-rise">Expertise. Precision. Aviation Excellence.</p>
          <h1 className="mt-5 animate-rise text-4xl font-semibold sm:text-5xl md:text-7xl">{home.heading || "TPE 331 CONSULTING"}</h1>
          <p className="mt-5 max-w-3xl animate-rise font-display text-2xl leading-snug text-navy-foreground/95 md:text-3xl">{home.headline}</p>
          <p className="mt-5 max-w-2xl animate-rise text-silver">{home.supporting}</p>
          <div className="mt-9 flex animate-rise flex-wrap gap-3">
            <Button asChild variant="gold" size="xl"><Link to="/contact">Request a Consultation</Link></Button>
            <Button asChild variant="outlineLight" size="xl"><Link to="/services">View our services</Link></Button>
            <Button asChild variant="outlineLight" size="xl"><Link to="/about">About our experience</Link></Button>
            <Button asChild variant="outlineLight" size="xl"><Link to="/contact">Contact Us</Link></Button>
          </div>
        </div>
      </section>

      {sections.show_highlights && (
        <section className="relative z-10 px-5 pt-6 md:pt-0" aria-label="Professional credentials">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px border bg-border shadow-elegant md:-mt-8 md:grid-cols-3 lg:grid-cols-6">
            {HIGHLIGHTS.map((h) => (
              <div key={h.text} className="min-w-0 bg-card px-3 py-5 text-center sm:px-4 md:py-7">
                <h.icon className="mx-auto h-4 w-4 text-gold md:h-5 md:w-5" strokeWidth={1.25} />
                <p className="mt-2 whitespace-nowrap font-display text-2xl font-semibold text-primary md:mt-3 md:text-3xl">{h.big}</p>
                <p className="mx-auto mt-2 max-w-48 text-xs leading-relaxed text-muted-foreground">{h.text}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-5 py-14 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b pb-7">
          <SectionHeading eyebrow="What we do" title="Specialist support for TPE 331 engines" />
          <Button asChild variant="link"><Link to="/services">All services <ArrowRight /></Link></Button>
        </div>
        <AdvisoryCarousel labels={categories.slice(0, 6).map((category) => category.title)}>
          {categories.slice(0, 6).map((c, i) => {
            const img = resolveImage(c.image_key, "engine");
            return (
              <Link key={c.id} to="/services" hash={c.id} className="group heritage-frame heritage-mobile-frame block min-w-0 overflow-hidden rounded-sm border bg-card transition-colors hover:border-deep-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <div className="aspect-[16/10] overflow-hidden"><img src={img.src} alt={img.alt} loading="lazy" width={1600} height={1072} className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105 motion-reduce:transition-none" /></div>
                <div className="px-5 py-6 md:px-7 md:pb-8"><span aria-hidden="true" className="mb-3 block font-display text-2xl leading-none text-deep-gold">{["I", "II", "III", "IV", "V", "VI"][i]}.</span><h3 className="text-2xl font-semibold leading-snug text-primary">{c.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.description}</p></div>
              </Link>
            );
          })}
        </AdvisoryCarousel>
      </section>

      <section className="bg-secondary">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 lg:grid-cols-2">
          <img src={IMAGE_LIBRARY.inspection.src} alt={IMAGE_LIBRARY.inspection.alt} loading="lazy" width={1600} height={1072} className="rounded-lg shadow-elegant" />
          <div>
            <SectionHeading eyebrow="Wherever your aircraft is" title="On-site visits and remote consultation" intro="On-site support is available at your facility or aircraft location. Remote consultations are available to US and international customers, including those in Europe." />
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="navy" size="xl"><Link to="/on-site-services">On-Site Services</Link></Button>
              <Button asChild variant="outline" size="xl"><Link to="/remote-consultation">Remote Consultation</Link></Button>
            </div>
          </div>
        </div>
      </section>

      {sections.show_featured_reviews && (
        <section className="mx-auto max-w-7xl px-5 py-24">
          <SectionHeading center eyebrow="Customer reviews" title="What our customers say" />
          {featured.length > 0 ? (
            <div className="mt-12 grid gap-6 md:grid-cols-3">{featured.slice(0, 3).map((r) => <ReviewCard key={r.id} r={r} />)}</div>
          ) : (
            <p className="mx-auto mt-8 max-w-xl text-center text-muted-foreground">No customer reviews have been published yet.</p>
          )}
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button asChild variant="gold" size="xl"><Link to="/reviews" hash="share">Share Your Experience</Link></Button>
            <Button asChild variant="outline" size="xl"><Link to="/reviews">Read Reviews</Link></Button>
          </div>
        </section>
      )}

      {sections.show_cta && <CtaBand />}
    </>
  );
}
