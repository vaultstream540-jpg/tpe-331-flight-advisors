import { describe, expect, it } from "vitest";
import { AIRCRAFT_PHOTOS, IMAGE_LIBRARY, resolveImage } from "@/lib/images";

describe("Verified aircraft photo selection", () => {
  it("uses the Fairchild Merlin for the homepage library key", () => {
    expect(resolveImage("hero", "hero").src).toBe(IMAGE_LIBRARY.merlin.src);
  });
  it("includes both Twin Commander and MU-2 in aircraft experience", () => {
    expect(AIRCRAFT_PHOTOS.map((photo) => photo.src)).toContain(IMAGE_LIBRARY.commander.src);
    expect(AIRCRAFT_PHOTOS.map((photo) => photo.src)).toContain(IMAGE_LIBRARY.mu2.src);
  });
  it("replaces every legacy generic-aircraft key with a verified photograph", () => {
    const verified = ["merlin", "commander", "mu2", "mu2Sunset", "commanderRamp", "mu2Flight"].map((key) => resolveImage(key, "hero").src);
    for (const key of ["hero", "engine", "inspection", "cockpit", "hangar", "aircraft"]) {
      expect(verified).toContain(resolveImage(key, "hero").src);
    }
  });
});