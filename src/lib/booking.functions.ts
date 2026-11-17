import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { allowedBooking, bookingSchema, candidateSlots } from "./booking";

async function calendarRequest(path: string, body?: object) {
  const key = process.env["GOOGLE_CALENDAR_API_KEY"];
  const gatewayKey = process.env["LOVABLE_API_KEY"];
  if (!key || !gatewayKey) throw new Error("Calendar unavailable");
  const response = await fetch(`https://connector-gateway.lovable.dev/google_calendar/calendar/v3/${path}`, {
    method: body ? "POST" : "GET",
    headers: { Authorization: `Bearer ${gatewayKey}`, "X-Connection-Api-Key": key, "Content-Type": "application/json" },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  if (!response.ok) {
    const error = await response.text();
    console.error("Calendar request failed", response.status, error);
    throw new Error("Calendar request failed");
  }
  return response.json() as Promise<unknown>;
}

const busySchema = z.object({ calendars: z.record(z.object({ busy: z.array(z.object({ start: z.string(), end: z.string() })).optional(), errors: z.array(z.unknown()).optional() })) });
async function busyTimes(start: string, end: string) {
  const result = busySchema.parse(await calendarRequest("freeBusy", { timeMin: start, timeMax: end, items: [{ id: "primary" }] }));
  const primary = result.calendars["primary"];
  if (!primary || primary.errors?.length || !primary.busy) throw new Error("Availability unavailable");
  return primary.busy;
}

export const getBookingSlots = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => z.object({ duration: z.union([z.literal(30), z.literal(60)]) }).parse(input))
  .handler(async ({ data }) => {
    try {
      const now = new Date();
      const end = new Date(now.getTime() + 14 * 86400000).toISOString();
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const [busy, reservations] = await Promise.all([
        busyTimes(now.toISOString(), end),
        supabaseAdmin.from("consultation_bookings").select("starts_at, ends_at").in("status", ["reserved", "confirmed", "unknown"]).gte("ends_at", now.toISOString()).lte("starts_at", end),
      ]);
      if (reservations.error) throw reservations.error;
      const occupied = [...busy, ...(reservations.data ?? []).map(r => ({ start: r.starts_at, end: r.ends_at }))];
      return { slots: candidateSlots(now, data.duration).filter(s => !occupied.some(b => Date.parse(b.start) < Date.parse(s) + data.duration * 60000 && Date.parse(b.end) > Date.parse(s))), error: null };
    } catch (error) {
      console.error("Booking availability failed", error);
      return { slots: [], error: "Available times could not be loaded. Please try again or send an enquiry." };
    }
  });

export const bookConsultation = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => bookingSchema.parse(input))
  .handler(async ({ data }) => {
    const start = new Date(data.start);
    if (!allowedBooking(start, data.duration)) return { ok: false, message: "Please choose a current available time.", meetUrl: null };
    const end = new Date(start.getTime() + data.duration * 60000).toISOString();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    let bookingId: string | undefined;
    let sent = false;
    try {
      const existing = await supabaseAdmin.from("consultation_bookings").select("id,status,meet_url,email,starts_at,ends_at").eq("request_id", data.requestId).maybeSingle();
      if (existing.error) throw existing.error;
      if (existing.data) {
        if (existing.data.email !== data.email || Date.parse(existing.data.starts_at) !== start.getTime() || Date.parse(existing.data.ends_at) !== Date.parse(end)) throw new Error("Request mismatch");
        return { ok: existing.data.status === "confirmed", message: existing.data.status === "confirmed" ? "Your consultation is booked." : "This booking is awaiting confirmation. Please contact us before trying again.", meetUrl: existing.data.meet_url };
      }
      const busy = await busyTimes(data.start, end);
      if (busy.length) return { ok: false, message: "That time is no longer available. Please choose another.", meetUrl: null };
      const reserved = await supabaseAdmin.rpc("reserve_consultation", { _request_id: data.requestId, _starts_at: data.start, _ends_at: end, _full_name: data.name, _email: data.email, _message: data.message });
      if (reserved.error || !reserved.data) throw reserved.error ?? new Error("Reservation failed");
      bookingId = reserved.data;
      const eventId = data.requestId.replaceAll("-", "");
      sent = true;
      const event = z.object({ id: z.string(), hangoutLink: z.string().url().optional(), conferenceData: z.object({ entryPoints: z.array(z.object({ entryPointType: z.string(), uri: z.string() })).optional() }).optional() }).parse(await calendarRequest("calendars/primary/events?conferenceDataVersion=1&sendUpdates=all", {
        id: eventId, summary: `TPE 331 consultation with ${data.name}`,
        description: data.message, start: { dateTime: data.start }, end: { dateTime: end },
        attendees: [{ email: data.email, displayName: data.name }],
        conferenceData: { createRequest: { requestId: data.requestId, conferenceSolutionKey: { type: "hangoutsMeet" } } },
      }));
      const meetUrl = event.hangoutLink ?? event.conferenceData?.entryPoints?.find(p => p.entryPointType === "video")?.uri ?? null;
      const update = await supabaseAdmin.from("consultation_bookings").update({ status: "confirmed", google_event_id: event.id, meet_url: meetUrl }).eq("id", bookingId);
      if (update.error) throw update.error;
      return { ok: true, message: meetUrl ? "Your consultation is booked. Your invitation includes Google Meet." : "Your consultation is booked. Google is preparing the Meet link in your invitation.", meetUrl };
    } catch (error) {
      console.error("Consultation booking failed", error);
      if (bookingId) {
        const update = await supabaseAdmin.from("consultation_bookings").update({ status: sent ? "unknown" : "failed" }).eq("id", bookingId);
        if (update.error) console.error("Booking status update failed", update.error);
      }
      return { ok: false, message: sent ? "We could not confirm the invitation. Please contact us before booking again." : "That appointment could not be booked. Please refresh available times or send an enquiry.", meetUrl: null };
    }
  });