import { Link } from "@tanstack/react-router";
import emblem from "@/assets/qa-emblem.png";
import { Button } from "@/components/ui/button";

export function AskLauncher() {
  return (
    <Button
      asChild
      variant="ghost"
      className="ask-launcher fixed z-40 h-12 w-12 gap-2 rounded-full border border-gold bg-navy-deep p-0 font-semibold text-navy-foreground shadow-elegant hover:bg-navy-deep hover:text-gold motion-reduce:transition-none md:w-auto md:pl-2 md:pr-4"
    >
      <Link to="/ask" aria-label="Ask a question about our TPE 331 services" title="Ask a question">
        <img src={emblem} alt="" width={32} height={32} className="h-8 w-8 shrink-0" />
        <span className="hidden md:inline">Ask a question</span>
      </Link>
    </Button>
  );
}
