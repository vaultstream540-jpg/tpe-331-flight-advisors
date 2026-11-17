import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { useSite } from "@/lib/site";

export const LEGAL_LINKS = [
  { to: "/terms", label: "Terms of Service" },
  { to: "/privacy", label: "Privacy Policy" },
  { to: "/aviation-disclaimer", label: "Aviation Advisory Disclaimer" },
] as const;

export function LegalPage({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  const { business } = useSite();
  return (
    <article className="mx-auto max-w-4xl px-5 py-14 md:py-20">
      <header className="border-b pb-8">
        <p className="eyebrow">{business.name} · Legal</p>
        <h1 className="mt-4 text-4xl font-semibold leading-tight text-primary md:text-5xl">{title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{intro}</p>
      </header>
      <nav aria-label="Legal pages" className="flex flex-wrap gap-x-6 gap-y-3 border-b py-5 text-sm">
        {LEGAL_LINKS.map(link => <Link key={link.to} to={link.to} activeOptions={{ exact: true }} className="text-muted-foreground underline-offset-4 hover:underline data-[status=active]:font-semibold data-[status=active]:text-primary">{link.label}</Link>)}
      </nav>
      <div className="space-y-9 py-10 text-base leading-relaxed text-foreground/85 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-primary [&_p+p]:mt-3 [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
        {children}
        <section>
          <h2>Contact</h2>
          <p>Questions about this notice or your consultation? Contact {business.name} in {business.location} at <a href={`mailto:${business.email}`}>{business.email}</a>, or use our <Link to="/contact">enquiry form</Link>.</p>
        </section>
      </div>
    </article>
  );
}