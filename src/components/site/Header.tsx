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

const HEADER_NAV = [
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/expertise", label: "Insights" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const { business } = useSite();
  return (
    <header className="sticky top-0 z-50 border-b-[0.5px] border-gold/30 bg-navy-deep text-navy-foreground">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 py-3">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="leading-tight text-gold">
            <span className="block font-display text-3xl font-medium">TPE 331</span>
            <span className="mt-1 block text-[0.6rem] uppercase tracking-[3px]">Consulting</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {HEADER_NAV.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: true }}
              className="rounded px-2.5 py-2 text-[0.8rem] font-medium text-silver transition-colors hover:text-navy-foreground data-[status=active]:text-gold">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={telHref(business.phone)} aria-label={`Call ${business.phone}`} className="hidden items-center gap-2 text-sm text-silver hover:text-gold xl:flex"><Phone className="h-4 w-4" />{business.phone}</a>
          <Button asChild variant="gold" size="sm" className="hidden sm:inline-flex"><Link to="/contact">Request Consultation</Link></Button>
          <Button variant="ghost" size="icon" className="lg:hidden hover:bg-navy hover:text-gold" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>
      {open && (
        <nav className="animate-rise border-t border-gold/30 px-5 pb-6 lg:hidden" aria-label="Mobile">
          {HEADER_NAV.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: true }} onClick={() => setOpen(false)}
              className="block border-b border-navy-foreground/10 py-3.5 text-base text-silver data-[status=active]:text-gold">{n.label}</Link>
          ))}
          <Button asChild variant="gold" size="xl" className="mt-5 w-full"><Link to="/contact" onClick={() => setOpen(false)}>Request Consultation</Link></Button>
        </nav>
      )}
    </header>
  );
}
