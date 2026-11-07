import { AIRCRAFT_PHOTOS } from "@/lib/images";
import { SectionHeading } from "./PageHero";

export function AircraftExperience() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20">
      <SectionHeading eyebrow="Aircraft experience" title="Aircraft powered by the TPE 331" />
      <div className="mt-10 grid gap-8 md:grid-cols-3">
        {AIRCRAFT_PHOTOS.map((photo) => (
          <figure key={photo.label}>
            <img src={photo.src} alt={photo.alt} loading="lazy" width={1500} height={1000} className="aspect-[3/2] w-full rounded-lg object-contain bg-secondary" />
            <figcaption className="mt-4 font-display text-2xl font-semibold text-primary">{photo.label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}