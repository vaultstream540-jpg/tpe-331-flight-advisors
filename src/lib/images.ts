import merlinAsset from "@/assets/fairchild-merlin-iiic.jpg.asset.json";
import commanderAsset from "@/assets/twin-commander-690b.jpg.asset.json";
import mu2Asset from "@/assets/mitsubishi-mu2.jpg.asset.json";

const merlin = { src: merlinAsset.url, label: "Fairchild Swearingen Merlin IIIC", alt: "Fairchild Swearingen SA227-TT Merlin IIIC VH-RCI taxiing at Sydney Airport" };
const commander = { src: commanderAsset.url, label: "Twin Commander 690B", alt: "Rockwell 690B Turbo Commander CS-ASA on the ramp at Faro Airport" };
const mu2 = { src: mu2Asset.url, label: "Mitsubishi MU-2", alt: "Mitsubishi MU-2 N59KS inside a hangar at Canton Cherokee County Airport" };

export const AIRCRAFT_PHOTOS = [merlin, commander, mu2];
export const PHOTO_CREDITS = [
  { model: merlin.label, author: "YSSYguy", source: "https://commons.wikimedia.org/wiki/File:Fairchild_SA227-TT_Merlin_IIIC_VH-RCI.jpg", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", changes: "Resized and compressed; displayed with cropping and overlays." },
  { model: commander.label, author: "Pedro Aragão", source: "https://commons.wikimedia.org/wiki/File:Rockwell_690B_Turbo_Commander,_Avialgarve_JP5974466.jpg", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", changes: "Displayed with cropping and overlays." },
  { model: mu2.label, author: "wiltshirespotter", source: "https://commons.wikimedia.org/wiki/File:N59KS_(19369188488).jpg", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", changes: "Displayed with cropping and overlays." },
];

export const IMAGE_LIBRARY: Record<string, { src: string; label: string; alt: string }> = {
  merlin, commander, mu2,
  // Preserve stored library keys while replacing all unverified legacy imagery.
  hero: merlin,
  engine: merlin,
  inspection: commander,
  cockpit: mu2,
  hangar: mu2,
  aircraft: commander,
};

/** Resolve a stored image value: a library key or an https URL. */
export function resolveImage(value: string | undefined | null, fallbackKey: string) {
  if (value && /^https:\/\//.test(value)) return { src: value, alt: IMAGE_LIBRARY[fallbackKey]?.alt ?? "" };
  const key = value && IMAGE_LIBRARY[value] ? value : fallbackKey;
  return IMAGE_LIBRARY[key];
}
