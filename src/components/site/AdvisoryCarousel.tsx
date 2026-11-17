import { Children, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AdvisoryCarousel({ children, labels }: { children: ReactNode; labels: string[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const indicatorRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [announced, setAnnounced] = useState(0);
  const cards = Children.toArray(children);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAnnounced(active);
      return;
    }
    const timer = window.setTimeout(() => setAnnounced(active), 250);
    return () => window.clearTimeout(timer);
  }, [active]);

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
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left, behavior: reducedMotion ? "auto" : "smooth" });
    if (reducedMotion) {
      setActive(index);
      setAnnounced(index);
    }
  };

  const navigateByKey = (event: KeyboardEvent<HTMLElement>, focusIndicator: boolean) => {
    if (!window.matchMedia("(max-width: 767px)").matches) return;
    const focused = indicatorRefs.current.findIndex((button) => button === event.target);
    const current = focused >= 0 ? focused : active;
    let next: number;
    switch (event.key) {
      case "ArrowLeft": next = Math.max(0, current - 1); break;
      case "ArrowRight": next = Math.min(cards.length - 1, current + 1); break;
      case "Home": next = 0; break;
      case "End": next = cards.length - 1; break;
      default: return;
    }
    event.preventDefault();
    goTo(next);
    if (focusIndicator) indicatorRefs.current[next]?.focus({ preventScroll: true });
  };

  if (!cards.length) return null;

  return (
    <div className="advisory-carousel mt-8 md:mt-12" role="region" aria-label="Advisory disciplines">
      <div
        ref={trackRef}
        id="advisory-cards"
        className="advisory-track advisory-focus grid auto-cols-[100%] grid-flow-col gap-5 overflow-x-auto overscroll-x-contain snap-x snap-mandatory rounded-sm md:grid-flow-row md:grid-cols-2 md:gap-6 md:overflow-visible lg:grid-cols-3"
        tabIndex={0}
        aria-label="Advisory service cards"
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return;
          navigateByKey(event, false);
        }}
      >
        {cards.map((card, index) => (
          <div key={labels[index] ?? index} className="grid min-w-0 snap-start snap-always" role="group" aria-label={`${index + 1} of ${cards.length}: ${labels[index] ?? "Advisory service"}`}>
            {card}
          </div>
        ))}
      </div>
      <nav aria-label="Advisory card navigation" onKeyDown={(event) => navigateByKey(event, true)} className="mt-5 grid grid-cols-[2.75rem_minmax(0,1fr)_2.75rem] items-center gap-1 md:hidden">
        <Button variant="outline" size="icon" className="advisory-focus h-11 w-11" aria-label="Previous advisory service" title="Previous advisory service" aria-controls="advisory-cards" disabled={active === 0} onClick={() => goTo(active - 1)}><ChevronLeft /></Button>
        <div className="flex min-w-0 justify-center gap-1">
          {cards.map((_, index) => (
            <Button key={index} ref={(button) => { indicatorRefs.current[index] = button; }} variant="ghost" className={`advisory-focus h-11 min-w-0 max-w-11 flex-1 rounded-full px-0 font-display text-lg ${index === active ? "bg-gold text-gold-foreground hover:bg-gold/90" : "text-muted-foreground hover:bg-accent"}`} aria-label={`Show advisory card ${index + 1}: ${labels[index]}`} aria-current={active === index ? "true" : undefined} aria-controls="advisory-cards" onClick={() => goTo(index)}>
              {["I", "II", "III", "IV", "V", "VI"][index] ?? index + 1}
            </Button>
          ))}
        </div>
        <Button variant="outline" size="icon" className="advisory-focus h-11 w-11" aria-label="Next advisory service" title="Next advisory service" aria-controls="advisory-cards" disabled={active === cards.length - 1} onClick={() => goTo(active + 1)}><ChevronRight /></Button>
      </nav>
      <p role="status" aria-live="polite" aria-atomic="true" className="sr-only md:hidden">Showing card {announced + 1} of {cards.length}: {labels[announced] ?? "Advisory service"}</p>
    </div>
  );
}