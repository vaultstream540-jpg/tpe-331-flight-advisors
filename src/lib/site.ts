import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { getPublicReviews, getSiteContent } from "./site.functions";

export type Business = {
  name: string; tagline: string; email: string; phone: string; whatsapp: string; location: string;
  socials: { facebook?: string; linkedin?: string; instagram?: string; x?: string };
};
export type HomeContent = { heading: string; headline: string; supporting: string; hero_image: string };
export type AboutContent = { heading: string; body: string; image: string };
export type SeoContent = { title: string; description: string; keywords: string };
export type Sections = { show_highlights: boolean; show_featured_reviews: boolean; show_cta: boolean };

export const DEFAULT_BUSINESS: Business = {
  name: "TPE 331 CONSULTING", tagline: "Expertise. Precision. Aviation Excellence.",
  email: "scottloudon@yahoo.com", phone: "772-571-7616", whatsapp: "", location: "Sebastian, Florida, USA", socials: {},
};

export const siteQuery = queryOptions({ queryKey: ["site"], queryFn: () => getSiteContent(), staleTime: 60_000 });
export const reviewsQuery = (featuredOnly = false) =>
  queryOptions({ queryKey: ["reviews", featuredOnly], queryFn: () => getPublicReviews({ data: { featuredOnly } }), staleTime: 60_000 });

export function useSite() {
  const { data } = useSuspenseQuery(siteQuery);
  const s = data.settings as Record<string, any>;
  return {
    business: { ...DEFAULT_BUSINESS, ...(s['business'] ?? {}) } as Business,
    home: (s['home'] ?? {}) as HomeContent,
    about: (s['about'] ?? {}) as AboutContent,
    seo: (s['seo'] ?? {}) as SeoContent,
    sections: { show_highlights: true, show_featured_reviews: true, show_cta: true, ...(s['sections'] ?? {}) } as Sections,
    categories: data.categories,
  };
}

export const telHref = (p: string) => `tel:+1${p.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "")}`;
export const waHref = (p: string) => `https://wa.me/${p.replace(/\D/g, "")}`;

export const SERVICE_OPTIONS = [
  "Engine Troubleshooting & Diagnostics", "Engine Performance & Adjustments", "Engine & Aircraft Rigging",
  "Flight Operations & Performance Monitoring", "Inspections & Pre-Purchase Consultation",
  "On-Site Technical Services", "Remote Consultation", "Other",
];

export const COMPLIANCE_NOTE =
  "The FAA Airframe and Powerplant (A&P) certificate is held by the individual professional. TPE 331 CONSULTING is not an FAA-certificated repair station. All maintenance and inspection services are performed subject to applicable FAA regulations, authorizations and maintenance requirements.";
