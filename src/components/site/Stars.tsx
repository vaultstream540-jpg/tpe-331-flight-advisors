import { Star } from "lucide-react";
export function Stars({ value, className = "" }: { value: number; className?: string }) {
  return (
    <span className={`flex gap-0.5 ${className}`} aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => <Star key={i} className={`h-4 w-4 ${i <= value ? "fill-gold text-gold" : "text-silver"}`} />)}
    </span>
  );
}
