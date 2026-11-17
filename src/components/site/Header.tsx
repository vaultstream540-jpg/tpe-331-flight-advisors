import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { telHref, useSite } from "@/lib/site";

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Our Services" },
  { to: "/expertise", label: "TPE 331 Expertise" },
  { to: "/on-site-services", label: "On-Site Services" },
  { to: "/remote-consultation", label: "Remote Consultation" },
  { to: "/reviews", label: "Customer Reviews" },
  { to: "/contact", label: "Contact Us" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const { business } = useSite();
  return (
    <header className="sticky top-0 z-50 border-b border-navy-foreground/10 bg-navy-deep/95 text-navy-foreground backdrop-blur">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 py-3">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-sm border border-gold/60 font-display text-lg font-semibold text-gold">331</span>
          <span className="leading-tight">
            <span className="block font-display text-xl font-semibold tracking-wide">TPE 331 CONSULTING</span>
            <span className="hidden text-[0.65rem] uppercase tracking-[0.25em] text-silver sm:block">Sebastian, Florida</span>
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <a href={telHref(business.phone)} className="hidden items-center gap-2 text-sm text-silver hover:text-gold lg:flex"><Phone className="h-4 w-4" />{business.phone}</a>
          <Button asChild variant="gold" size="sm" className="hidden sm:inline-flex"><Link to="/contact">Request Consultation</Link></Button>
          <Button variant="ghost" size="icon" className="hover:bg-navy-foreground/10 hover:text-gold md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>
      <nav className="mx-auto hidden max-w-7xl flex-wrap items-center justify-between gap-x-2 border-t border-gold/20 px-5 py-2 md:flex" aria-label="Main">
        {NAV.map((n) => (
          <Link key={n.to} to={n.to} activeOptions={{ exact: true }}
            className="rounded px-2 py-2 text-[0.8rem] font-medium text-silver transition-colors hover:text-gold data-[status=active]:text-gold">
            {n.label}
          </Link>
        ))}
      </nav>
      {open && (
        <nav className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-gold/20 px-5 pb-6 md:hidden" aria-label="Mobile">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: true }} onClick={() => setOpen(false)}
              className="block border-b border-navy-foreground/10 py-3.5 text-base text-silver data-[status=active]:text-gold">{n.label}</Link>
          ))}
          <Button asChild variant="gold" size="xl" className="mt-5 w-full"><Link to="/contact" onClick={() => setOpen(false)}>Request Consultation</Link></Button>
        </nav>
      )}
    </header>
  );
}
