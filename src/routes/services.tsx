import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSite, COMPLIANCE_NOTE } from "@/lib/site";
import { IMAGE_LIBRARY, resolveImage } from "@/lib/images";
import { pageHead } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/services")({
  head: () => pageHead("TPE 331 Services — Troubleshooting, Adjustments, Rigging & Inspections | TPE 331 CONSULTING", "TPE 331 engine troubleshooting, propeller and fuel control adjustments, engine and aircraft rigging, performance monitoring, inspections and pre-purchase technical consultation."),
  component: Services,
});

function Services() {
  const { categories } = useSite();
  return (
    <>
      <PageHero eyebrow="Our services" title="Technical services for TPE 331 engines and aircraft" intro="From in-flight troubleshooting to pre-purchase evaluation — specialist support delivered on-site or remotely." image={IMAGE_LIBRARY.engine.src} alt={IMAGE_LIBRARY.engine.alt} />
      <div className="mx-auto max-w-7xl space-y-20 px-5 py-24">
        {categories.map((c, i) => {
          const img = resolveImage(c.image_key, "engine");
          return (
            <section key={c.id} id={c.id} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2">
              <div className={i % 2 ? "lg:order-2" : ""}>
                <img src={img.src} alt={img.alt} loading="lazy" width={1600} height={1072} className="aspect-[4/3] w-full rounded-lg object-cover shadow-elegant" />
              </div>
              <div>
                <p className="eyebrow">Category {String(i + 1).padStart(2, "0")}</p>
                <h2 className="mt-3 text-3xl font-semibold uppercase tracking-wide text-primary md:text-4xl">{c.title}</h2>
                <span className="gold-rule mt-5" />
                {c.description && <p className="mt-5 text-muted-foreground">{c.description}</p>}
                <ul className="mt-6 space-y-3">
                  {c.services.map((s) => (
                    <li key={s.id} className="flex gap-3 border-b pb-3">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                      <div><p className="font-medium text-primary">{s.name}</p>{s.description && <p className="text-sm text-muted-foreground">{s.description}</p>}</div>
                    </li>
                  ))}
                </ul>
                <Button asChild variant="navy" size="xl" className="mt-7"><Link to="/contact" search={{ service: c.title }}>Request Service</Link></Button>
              </div>
            </section>
          );
        })}
        <p className="rounded-lg border bg-secondary p-6 text-sm text-muted-foreground">{COMPLIANCE_NOTE}</p>
      </div>
      <CtaBand />
    </>
  );
}
