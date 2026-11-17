import { Link } from "@tanstack/react-router";
import emblem from "@/assets/qa-emblem.png";

export function AskLauncher() {
  return (
    <Link
      to="/ask"
      aria-label="Ask a question about our TPE 331 services"
      className="relative mx-4 mb-4 flex self-end items-center gap-2 rounded-full border border-gold/50 bg-navy-deep py-1.5 pl-1.5 pr-4 text-sm font-semibold text-navy-foreground shadow-elegant transition-transform hover:-translate-y-0.5 md:fixed md:bottom-4 md:right-4 md:z-40 md:m-0"
    >
      <img src={emblem} alt="" width={32} height={32} className="h-8 w-8" />
      Ask a question
    </Link>
  );
}
