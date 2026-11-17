import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AdvisoryCarousel({ children, labels }: { children: ReactNode; labels: string[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const cards = Children.toArray(children);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = track.getBoundingClientRect();
        let nearest = 0;
        let distance = Infinity;
        Array.from(track.children).forEach((child, index) => {
          const rect = child.getBoundingClientRect();
          const nextDistance = Math.abs(rect.left - bounds.left);
          if (nextDistance < distance) {
            distance = nextDistance;
            nearest = index;
          }
        });
        setActive(nearest);
      });
    };
    const observer = new ResizeObserver(update);
    observer.observe(track);
    track.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      track.removeEventListener("scroll", update);
    };
  }, [cards.length]);

  const goTo = (index: number) => {
    const track = trackRef.current;
    const card = track?.children[index];
    if (!track || !card) return;
    const left = track.scrollLeft + card.getBoundingClientRect().left - track.getBoundingClientRect().left;
    track.scrollTo({ left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };

  if (!cards.length) return null;

  return (
    <div className="mt-8 md:mt-12" role="region" aria-label="Advisory disciplines">
      <div
        ref={trackRef}
        id="advisory-cards"
        className="advisory-track grid auto-cols-[100%] grid-flow-col gap-5 overflow-x-auto overscroll-x-contain snap-x snap-mandatory rounded-sm md:grid-flow-row md:grid-cols-2 md:gap-6 md:overflow-visible lg:grid-cols-3"
        tabIndex={0}
        aria-label="Advisory service cards"
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return;
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            goTo(Math.max(0, Math.min(cards.length - 1, active + (event.key === "ArrowRight" ? 1 : -1))));
          }
        }}
      >
        {cards.map((card, index) => (
          <div key={labels[index] ?? index} className="grid min-w-0 snap-start snap-always" role="group" aria-label={`${index + 1} of ${cards.length}: ${labels[index] ?? "Advisory service"}`}>
            {card}
          </div>
        ))}
      </div>
      <nav aria-label="Advisory card navigation" className="mt-5 grid grid-cols-[2.75rem_minmax(0,1fr)_2.75rem] items-center gap-1 md:hidden">
        <Button variant="outline" size="icon" className="h-11 w-11" aria-label="Previous advisory card" title="Previous advisory card" aria-controls="advisory-cards" disabled={active === 0} onClick={() => goTo(active - 1)}><ChevronLeft /></Button>
        <div className="flex min-w-0 justify-center gap-1">
          {cards.map((_, index) => (
            <Button key={index} variant="ghost" className={`h-11 min-w-0 max-w-11 flex-1 rounded-full px-0 font-display text-lg ${index === active ? "bg-gold text-gold-foreground hover:bg-gold/90" : "text-muted-foreground hover:bg-accent"}`} aria-label={`Show advisory card ${index + 1}: ${labels[index]}`} aria-current={active === index ? "true" : undefined} aria-controls="advisory-cards" onClick={() => goTo(index)}>
              {["I", "II", "III", "IV", "V", "VI"][index] ?? index + 1}
            </Button>
          ))}
        </div>
        <Button variant="outline" size="icon" className="h-11 w-11" aria-label="Next advisory card" title="Next advisory card" aria-controls="advisory-cards" disabled={active === cards.length - 1} onClick={() => goTo(active + 1)}><ChevronRight /></Button>
      </nav>
    </div>
  );
}