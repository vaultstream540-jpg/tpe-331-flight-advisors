import { describe, expect, it } from "vitest";
import { allowedBooking } from "@/lib/booking";

describe("Owner appointment rules", () => {
  const now = new Date("2026-11-09T00:00:00Z");
  it("allows daily bookings starting at 7 AM Eastern", () => {
    expect(allowedBooking(new Date("2026-11-15T12:00:00Z"), 30, now)).toBe(true);
    expect(allowedBooking(new Date("2026-11-15T11:30:00Z"), 30, now)).toBe(false);
  });
  it("requires appointments to finish by 8 PM Eastern", () => {
    expect(allowedBooking(new Date("2026-11-10T00:30:00Z"), 30, now)).toBe(true);
    expect(allowedBooking(new Date("2026-11-10T00:30:00Z"), 60, now)).toBe(false);
  });
  it("offers 30 or 60 minute appointments only", () => {
    expect(allowedBooking(new Date("2026-11-09T15:00:00Z"), 30, now)).toBe(true);
    expect(allowedBooking(new Date("2026-11-09T15:00:00Z"), 60, now)).toBe(true);
    expect(allowedBooking(new Date("2026-11-09T15:00:00Z"), 90, now)).toBe(false);
  });
});