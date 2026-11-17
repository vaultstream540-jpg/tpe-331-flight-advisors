import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, Gauge, Wrench, ShieldCheck, Settings2, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { reviewsQuery, useSite, telHref } from "@/lib/site";
import { IMAGE_LIBRARY } from "@/lib/images";
import { pageHead } from "@/lib/seo";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/")({
  head: () => pageHead("TPE 331 Consulting | Mastery of the TPE331", "Specialist TPE331 engine consultation for aircraft owners and operators. Troubleshooting, overhaul guidance and performance support from Sebastian, Florida.", { path: "/", image: IMAGE_LIBRARY.merlin.src, schemas: [{ "@context": "https://schema.org", "@type": "WebSite", name: "TPE 331 CONSULTING", description: "Technical consultation for TPE 331 engines and the aircraft they power.", inLanguage: "en-US" }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(reviewsQuery(true)),
  component: Home,
});

const SERVICES = [
  { icon: Wrench, title: "Engine troubleshooting", text: "Focused technical assessment of engine faults, operating symptoms and adjustment needs.", service: "Engine Troubleshooting & Diagnostics" },
  { icon: Settings2, title: "Maintenance and overhaul guidance", text: "An experienced perspective on engine condition, inspection findings and overhaul planning.", service: "Inspections & Pre-Purchase Consultation" },
  { icon: Gauge, title: "Operations and performance", text: "Support with engine performance, rigging and flight operations monitoring.", service: "Flight Operations & Performance Monitoring" },
  { icon: ShieldCheck, title: "Regulatory and compliance", text: "Maintenance consultation within applicable FAA requirements and individual A&P authorizations.", service: "Other" },
];
const CREDENTIALS = [
  { value: "40+", label: "Years in aviation" },
  { value: "25", label: "Years building & overhauling turboprops" },
  { value: "20", label: "Years specializing in TPE 331" },
  { value: "A&P", label: "FAA-licensed professional" },
];

function Home() {
  const { business, sections } = useSite();
  const { data: featured } = useSuspenseQuery(reviewsQuery(true));
  const review = featured[0];
  return <>
    <section className="relative isolate flex min-h-[590px] items-end overflow-hidden bg-navy-deep text-navy-foreground md:min-h-[660px]">
      <img src={IMAGE_LIBRARY.merlin.src} alt={IMAGE_LIBRARY.merlin.alt} width={1290} height={716} fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 -z-10 bg-hero-overlay" />
      <div className="mx-auto w-full max-w-7xl px-6 pb-14 pt-40 md:px-10 md:pb-20">
        <p className="eyebrow animate-rise">Turboprop engine specialists</p>
        <h1 className="mt-6 max-w-3xl animate-rise text-5xl font-normal leading-[1.05] md:text-7xl">Mastery of the TPE331</h1>
        <p className="mt-6 max-w-xl animate-rise text-base leading-7 text-navy-foreground md:text-lg">Specialist engine consultation for aircraft owners and operators who value experience, precision and sound technical judgment.</p>
        <Button asChild variant="gold" size="xl" className="mt-9 animate-rise"><Link to="/" hash="consultation">Request a consultation <ArrowRight /></Link></Button>
        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-gold/40 pt-5 text-[0.65rem] uppercase tracking-[3px] text-silver"><span>TPE 331 Consulting</span><span>Sebastian, Florida</span><span>US & international support</span></div>
      </div>
    </section>

    <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
      <Reveal><div className="flex flex-wrap items-end justify-between gap-6"><div><p className="eyebrow">Our services</p><h2 className="mt-4 text-4xl font-normal md:text-5xl">Technical clarity. Considered guidance.</h2></div><Button asChild variant="link" className="px-0"><Link to="/services">Explore our services <ArrowRight /></Link></Button></div></Reveal>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((s, i) => <Reveal key={s.title} className="h-full"><Link to="/contact" search={{ service: s.service }} className="group flex h-full min-h-72 flex-col border-[0.5px] border-gold p-7 transition-colors hover:bg-secondary"><div className="flex items-start justify-between"><s.icon strokeWidth={1} className="h-8 w-8 text-deep-gold" /><span className="text-xs text-muted-foreground">0{i + 1}</span></div><h3 className="mt-8 text-2xl font-medium leading-tight">{s.title}</h3><p className="mt-4 text-sm leading-6 text-muted-foreground">{s.text}</p><ArrowRight strokeWidth={1} className="mt-7 h-5 w-5 text-deep-gold transition-transform group-hover:translate-x-1" /></Link></Reveal>)}
      </div>
    </section>

    <section className="border-y border-gold/40 bg-secondary">
      <Reveal className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-2 lg:gap-20">
        <figure><img src={IMAGE_LIBRARY.merlin.src} alt={IMAGE_LIBRARY.merlin.alt} width={1290} height={716} loading="lazy" className="aspect-[4/3] w-full object-cover" /><figcaption className="mt-4 text-[0.65rem] uppercase tracking-[3px] text-muted-foreground">Fairchild Swearingen Merlin · TPE 331 powered</figcaption></figure>
        <div><p className="eyebrow">The firm</p><h2 className="mt-5 text-4xl font-normal leading-tight md:text-5xl">Experience at the heart of every decision.</h2><span className="gold-rule mt-7" /><p className="mt-7 text-base leading-8 text-muted-foreground">Based in Sebastian, Florida, TPE 331 Consulting brings more than 40 years of aviation experience to the aircraft and engines you depend on.</p><p className="mt-4 text-base leading-8 text-muted-foreground">From troubleshooting to overhaul planning, our work is grounded in hands-on turboprop experience. On-site visits and remote consultation support owners, operators and buyers across the US and internationally.</p><Button asChild variant="link" className="mt-7 px-0"><Link to="/about">About our experience <ArrowRight /></Link></Button></div>
      </Reveal>
    </section>

    {sections.show_highlights && <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20"><Reveal className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">{CREDENTIALS.map(c => <div key={c.value} className="border-l-[0.5px] border-gold pl-6"><p className="font-display text-5xl font-normal md:text-6xl">{c.value}</p><p className="mt-3 max-w-48 text-xs leading-6 text-muted-foreground">{c.label}</p></div>)}</Reveal></section>}

    {sections.show_featured_reviews && <section className="bg-navy-deep text-navy-foreground"><Reveal className="mx-auto max-w-4xl px-6 py-20 text-center md:py-24"><p className="eyebrow">{review ? "Client perspective" : "Our approach"}</p>{review ? <><blockquote className="mt-8 font-display text-3xl font-normal leading-relaxed md:text-4xl">“{review.body}”</blockquote><p className="mt-8 text-xs uppercase tracking-[3px] text-gold">{review.customer_name}</p></> : <><h2 className="mt-8 text-3xl font-normal leading-relaxed md:text-4xl">Specialist knowledge.<br />A direct, personal conversation.</h2><p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-silver">Discuss your aircraft, engine condition and next steps with an experienced TPE 331 professional.</p></>}<Button asChild variant="outlineLight" className="mt-8"><Link to="/reviews">{review ? "Read customer reviews" : "Share your experience"} <ArrowRight /></Link></Button></Reveal></section>}

    <section id="consultation" className="scroll-mt-24 border-b border-gold/40">
      <Reveal className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <div><p className="eyebrow">Start a conversation</p><h2 className="mt-5 text-4xl font-normal leading-tight md:text-5xl">Your aircraft.<br />Our expertise.</h2><p className="mt-6 max-w-sm text-sm leading-7 text-muted-foreground">Tell us about your aircraft and the technical support you need.</p><div className="mt-8 space-y-4 text-sm"><a href={`mailto:${business.email}`} className="flex items-center gap-3 break-all hover:text-primary"><Mail strokeWidth={1} className="h-4 w-4 shrink-0 text-deep-gold" />{business.email}</a><a href={telHref(business.phone)} className="flex items-center gap-3"><Phone strokeWidth={1} className="h-4 w-4 text-deep-gold" />{business.phone}</a></div><Button asChild variant="link" className="mt-5 px-0"><Link to="/book">Book a video consultation <ArrowRight /></Link></Button></div>
        <div className="luxury-form"><EnquiryForm compact source="home" /></div>
      </Reveal>
    </section>
  </>;
}
