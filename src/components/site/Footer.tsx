import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { COMPLIANCE_NOTE, telHref, useSite } from "@/lib/site";
import { NAV } from "./Header";
import { LEGAL_LINKS } from "./LegalPage";

export function Footer() {
  const { business } = useSite();
  const socials = Object.entries(business.socials ?? {}).filter(([, v]) => v);
  return (
    <footer className="bg-navy-deep text-silver">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-2 xl:grid-cols-[1.2fr_1fr_0.9fr_1fr]">
        <div>
          <Link to="/" className="inline-block text-gold"><span className="block font-display text-4xl font-normal">TPE 331</span><span className="mt-2 block text-[0.65rem] uppercase tracking-[3px]">Consulting</span></Link>
          <p className="mt-5 text-sm text-silver">{business.tagline}</p>
          <p className="mt-5 text-sm leading-relaxed">TPE 331 engine consultation for aircraft owners, operators and prospective buyers in the United States and internationally.</p>
        </div>
        <nav aria-label="Footer website">
          <p className="eyebrow mb-4">Website</p>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {NAV.map((n) => <li key={n.to}><Link to={n.to} className="hover:text-gold">{n.label}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label="Footer legal">
          <p className="eyebrow mb-4">Legal</p>
          <ul className="space-y-3 text-sm">
            {LEGAL_LINKS.map(link => <li key={link.to}><Link to={link.to} className="leading-relaxed hover:text-gold">{link.label}</Link></li>)}
          </ul>
        </nav>
        <div className="min-w-0 space-y-3 text-sm [&_a]:break-words">
          <p className="eyebrow mb-4">Contact</p>
          <p className="flex gap-3"><MapPin className="h-4 w-4 text-gold" />{business.location}</p>
          <a className="flex gap-3 hover:text-gold" href={`mailto:${business.email}`}><Mail className="h-4 w-4 shrink-0 text-gold" /><span className="min-w-0 break-all">{business.email}</span></a>
          <a className="flex gap-3 hover:text-gold" href={telHref(business.phone)}><Phone className="h-4 w-4 text-gold" />{business.phone}</a>
          {socials.length > 0 && (
            <div className="flex flex-wrap gap-4 pt-2">
              {socials.map(([k, v]) => <a key={k} href={v as string} target="_blank" rel="noreferrer" className="capitalize hover:text-gold">{k}</a>)}
            </div>
          )}
        </div>
      </div>
      <div className="border-t-[0.5px] border-gold/30">
        <div className="mx-auto max-w-7xl px-5 py-6 text-xs leading-relaxed text-silver/70">
          <p>{COMPLIANCE_NOTE}</p>
          <p className="mt-3">© {new Date().getFullYear()} {business.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
