import heroAircraft from "@/assets/hero-aircraft.jpg";
import engine from "@/assets/engine.jpg";
import inspection from "@/assets/inspection.jpg";
import cockpit from "@/assets/cockpit.jpg";
import hangar from "@/assets/hangar.jpg";
import aircraft from "@/assets/aircraft-flight.jpg";

export const IMAGE_LIBRARY: Record<string, { src: string; label: string; alt: string }> = {
  hero: { src: heroAircraft, label: "Turboprop on ramp at dusk", alt: "Twin turboprop business aircraft on a Florida ramp at sunset" },
  engine: { src: engine, label: "Turbine engine on stand", alt: "Turbine engine on a maintenance stand in a hangar" },
  inspection: { src: inspection, label: "Engine inspection", alt: "Technician inspecting a turboprop engine with the cowling open" },
  cockpit: { src: cockpit, label: "Engine instruments in flight", alt: "Turboprop cockpit showing torque and temperature gauges in flight" },
  hangar: { src: hangar, label: "Aircraft in hangar", alt: "Twin turboprop aircraft in a hangar with engine cowlings open" },
  aircraft: { src: aircraft, label: "Turboprop in flight", alt: "Twin turboprop aircraft flying above clouds at sunrise" },
};

/** Resolve a stored image value: a library key or an https URL. */
export function resolveImage(value: string | undefined | null, fallbackKey: string) {
  if (value && /^https:\/\//.test(value)) return { src: value, alt: IMAGE_LIBRARY[fallbackKey]?.alt ?? "" };
  const key = value && IMAGE_LIBRARY[value] ? value : fallbackKey;
  return IMAGE_LIBRARY[key];
}
