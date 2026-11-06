import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, intro, image, alt, children }: { eyebrow: string; title: string; intro?: string; image: string; alt: string; children?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep text-navy-foreground">
      <img src={image} alt={alt} className="absolute inset-0 -z-10 h-full w-full object-cover" width={1600} height={1072} />
      <div className="absolute inset-0 -z-10 bg-hero-overlay" />
      <div className="mx-auto max-w-7xl px-5 py-24 md:py-32">
        <p className="eyebrow animate-rise">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl animate-rise text-4xl font-semibold leading-tight md:text-6xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl animate-rise text-lg text-silver">{intro}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, intro, center }: { eyebrow: string; title: string; intro?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold text-primary md:text-5xl">{title}</h2>
      <span className={`gold-rule mt-5 ${center ? "mx-auto" : ""}`} />
      {intro && <p className="mt-5 text-muted-foreground">{intro}</p>}
    </div>
  );
}
