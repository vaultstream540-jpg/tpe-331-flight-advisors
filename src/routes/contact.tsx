import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, Phone } from "lucide-react";
import { telHref, waHref, useSite } from "@/lib/site";
import { IMAGE_LIBRARY } from "@/lib/images";
import { pageHead } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { EnquiryForm } from "@/components/site/EnquiryForm";

export const Route = createFileRoute("/contact")({
  validateSearch: (s: Record<string, unknown>): { service?: string } => (typeof s["service"] === "string" ? { service: s["service"] } : {}),
  head: () => pageHead("Contact TPE 331 CONSULTING | Sebastian, Florida", "Send an aircraft or engine enquiry to TPE 331 CONSULTING in Sebastian, Florida. Email scottloudon@yahoo.com or call 772-571-7616.", { path: "/contact", image: IMAGE_LIBRARY.hangar.src }),
  component: Contact,
});

function Contact() {
  const { business } = useSite();
  const { service } = Route.useSearch();
  return (
    <>
      <PageHero eyebrow="Contact us" title="Request a consultation" image={IMAGE_LIBRARY.hangar.src} alt={IMAGE_LIBRARY.hangar.alt} />
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-[1fr_2fr]">
        <div className="space-y-4">
          <p className="font-display text-3xl font-semibold text-primary">{business.name}</p>
          <p className="flex gap-3"><MapPin className="h-5 w-5 text-gold" />{business.location}</p>
          <a className="flex gap-3 hover:text-gold" href={`mailto:${business.email}`}><Mail className="h-5 w-5 text-gold" />{business.email}</a>
          <a className="flex gap-3 hover:text-gold" href={telHref(business.phone)}><Phone className="h-5 w-5 text-gold" />{business.phone}</a>
          {business.whatsapp && <a className="block font-semibold text-gold" href={waHref(business.whatsapp)} target="_blank" rel="noreferrer">Message on WhatsApp</a>}
          <Button asChild variant="navy"><Link to="/book">Book a Google Meet consultation</Link></Button>
        </div>
        <EnquiryForm defaultService={service ?? ""} />
      </section>
    </>
  );
}
