import { createFileRoute } from "@tanstack/react-router";
import { BookingForm, bookingQuery } from "@/components/site/BookingForm";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/book")({
  head: () => pageHead("Book a TPE 331 Consultation | TPE 331 CONSULTING", "Choose an available 30- or 60-minute Google Meet consultation. Appointments run daily from 7 AM to 8 PM Eastern time.", { path: "/book" }),
  loader: ({ context }) => context.queryClient.ensureQueryData(bookingQuery(30)),
  component: BookingForm,
});