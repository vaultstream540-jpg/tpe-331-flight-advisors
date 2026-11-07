import merlinAsset from "@/assets/fairchild-merlin-user.jpeg.asset.json";
import commanderAsset from "@/assets/twin-commander-user.jpeg.asset.json";
import mu2Asset from "@/assets/mitsubishi-mu2-ramp.jpeg.asset.json";
import mu2SunsetAsset from "@/assets/mitsubishi-mu2-sunset.jpeg.asset.json";
import commanderRampAsset from "@/assets/twin-commander-ramp.jpeg.asset.json";
import mu2FlightAsset from "@/assets/mitsubishi-mu2-flight.jpeg.asset.json";

const merlin = { src: merlinAsset.url, label: "Fairchild Swearingen Merlin", alt: "Fairchild Swearingen Merlin F-GGVG taxiing on an airport ramp" };
const commander = { src: commanderAsset.url, label: "Aero Commander / Twin Commander", alt: "Turboprop Twin Commander parked outside a hangar" };
const mu2 = { src: mu2Asset.url, label: "Mitsubishi MU-2", alt: "Mitsubishi MU-2 with wingtip fuel tanks parked on an airport ramp" };
const mu2Sunset = { src: mu2SunsetAsset.url, label: "Mitsubishi MU-2", alt: "Mitsubishi MU-2 on an airport ramp at sunset" };
const commanderRamp = { src: commanderRampAsset.url, label: "Aero Commander / Twin Commander", alt: "Red and white turboprop Twin Commander outside a maintenance hangar" };
const mu2Flight = { src: mu2FlightAsset.url, label: "Mitsubishi MU-2", alt: "Mitsubishi MU-2 flying above mountainous terrain" };

export const AIRCRAFT_PHOTOS = [merlin, commander, mu2];
export const IMAGE_LIBRARY = {
  merlin, commander, mu2, mu2Sunset, commanderRamp, mu2Flight,
  // Preserve stored library keys while replacing all unverified legacy imagery.
  hero: merlin,
  engine: merlin,
  inspection: commander,
  cockpit: mu2Sunset,
  hangar: commanderRamp,
  aircraft: mu2Flight,
};

/** Resolve a stored image value: a library key or an https URL. */
export function resolveImage(value: string | undefined | null, fallbackKey: string) {
  const isLibraryKey = (key: string): key is keyof typeof IMAGE_LIBRARY => Object.hasOwn(IMAGE_LIBRARY, key);
  const fallback = isLibraryKey(fallbackKey) ? IMAGE_LIBRARY[fallbackKey] : merlin;
  if (value && /^https:\/\//.test(value)) return { src: value, alt: "Aircraft photograph" };
  return value && isLibraryKey(value) ? IMAGE_LIBRARY[value] : fallback;
}
