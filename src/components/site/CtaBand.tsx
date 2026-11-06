import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { telHref, useSite } from "@/lib/site";

export function CtaBand({ title = "Discuss your TPE 331 engine with a specialist", text = "Tell us about your aircraft, engine and the support you need. We respond to enquiries from the United States and internationally." }: { title?: string; text?: string }) {
  const { business } = useSite();
  return (
    <section className="bg-navy text-navy-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-16 md:flex-row md:items-center">
        <div className="max-w-2xl"><h2 className="text-3xl font-semibold md:text-4xl">{title}</h2><p className="mt-3 text-silver">{text}</p></div>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="gold" size="xl"><Link to="/contact">Request a Consultation</Link></Button>
          <Button asChild variant="outlineLight" size="xl"><a href={telHref(business.phone)}>Call {business.phone}</a></Button>
        </div>
      </div>
    </section>
  );
}
