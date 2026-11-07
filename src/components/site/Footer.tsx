import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { COMPLIANCE_NOTE, telHref, useSite } from "@/lib/site";
import { NAV } from "./Header";
import { PHOTO_CREDITS } from "@/lib/images";

export function Footer() {
  const { business } = useSite();
  const socials = Object.entries(business.socials ?? {}).filter(([, v]) => v);
  return (
    <footer className="bg-navy-deep text-silver">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-semibold text-navy-foreground">{business.name}</p>
          <p className="mt-2 text-gold">{business.tagline}</p>
          <p className="mt-5 text-sm leading-relaxed">Specialist technical consultation for TPE 331 turboprop engines and the aircraft they power — serving owners and operators in the United States and internationally.</p>
        </div>
        <div>
          <p className="eyebrow mb-4">Navigate</p>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {NAV.map((n) => <li key={n.to}><Link to={n.to} className="hover:text-gold">{n.label}</Link></li>)}
          </ul>
        </div>
        <div className="space-y-3 text-sm">
          <p className="eyebrow mb-4">Contact</p>
          <p className="flex gap-3"><MapPin className="h-4 w-4 text-gold" />{business.location}</p>
          <a className="flex gap-3 hover:text-gold" href={`mailto:${business.email}`}><Mail className="h-4 w-4 text-gold" />{business.email}</a>
          <a className="flex gap-3 hover:text-gold" href={telHref(business.phone)}><Phone className="h-4 w-4 text-gold" />{business.phone}</a>
          {socials.length > 0 && (
            <div className="flex flex-wrap gap-4 pt-2">
              {socials.map(([k, v]) => <a key={k} href={v as string} target="_blank" rel="noreferrer" className="capitalize hover:text-gold">{k}</a>)}
            </div>
          )}
        </div>
      </div>
      <div className="border-t border-navy-foreground/10">
        <div className="mx-auto max-w-7xl px-5 py-6 text-xs leading-relaxed text-silver/70">
          <p>{COMPLIANCE_NOTE}</p>
          <p className="mt-3">© {new Date().getFullYear()} {business.name}. All rights reserved.</p>
          <details className="mt-4">
            <summary className="cursor-pointer hover:text-gold">Aircraft photo credits & licenses</summary>
            <ul className="mt-3 space-y-2">
              {PHOTO_CREDITS.map((credit) => <li key={credit.model}>
                {credit.model} — <a href={credit.source} target="_blank" rel="noreferrer" className="underline hover:text-gold">{credit.author} / Wikimedia Commons</a>. <a href={credit.licenseUrl} target="_blank" rel="noreferrer" className="underline hover:text-gold">{credit.license}</a>. {credit.changes} Photo adaptations remain under the linked license.
              </li>)}
            </ul>
          </details>
        </div>
      </div>
    </footer>
  );
}
