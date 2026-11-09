import { z } from "zod";

export const BOOKING_TIME_ZONE = "America/New_York";
export const bookingSchema = z.object({
  requestId: z.string().uuid(), start: z.string().datetime(), duration: z.union([z.literal(30), z.literal(60)]),
  name: z.string().trim().min(1).max(100), email: z.string().trim().email().max(255),
  message: z.string().trim().max(3000), website: z.string().max(0),
});

export function allowedBooking(start: Date, duration: number, now = new Date()) {
  if (![30, 60].includes(duration) || start <= now || start.getTime() > now.getTime() + 30 * 86400000) return false;
  const local = new Intl.DateTimeFormat("en-US", { timeZone: BOOKING_TIME_ZONE, hourCycle: "h23", hour: "numeric", minute: "numeric", second: "numeric" }).formatToParts(start);
  const part = (key: string) => Number(local.find(p => p.type === key)?.value);
  const minutes = part("hour") * 60 + part("minute");
  return part("second") === 0 && part("minute") % 30 === 0 && minutes >= 7 * 60 && minutes + duration <= 20 * 60;
}

export function candidateSlots(now: Date, duration: number) {
  const first = Math.ceil((now.getTime() + 60000) / 1800000) * 1800000;
  const slots: string[] = [];
  for (let time = first; time < now.getTime() + 14 * 86400000; time += 1800000) {
    const start = new Date(time);
    if (allowedBooking(start, duration, now)) slots.push(start.toISOString());
  }
  return slots;
}