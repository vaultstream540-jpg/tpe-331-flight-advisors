import { createFileRoute } from "@tanstack/react-router";
import { BookingForm, bookingQuery } from "@/components/site/BookingForm";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/book")({
  head: () => pageHead("Book a Consultation | TPE 331 CONSULTING", "Schedule a 30- or 60-minute TPE 331 technical consultation with a Google Meet invitation."),
  loader: ({ context }) => context.queryClient.ensureQueryData(bookingQuery(30)),
  component: BookingForm,
});