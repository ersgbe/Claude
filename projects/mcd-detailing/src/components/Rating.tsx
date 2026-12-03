import { Star } from "lucide-react";
import { site } from "@/site.config";
import { cn } from "@/lib/utils";

// Рейтинг на картах: одна строка доверия рядом с формой и в отзывах.
export function Rating({ className }: { className?: string }) {
  const r = site.rating;
  return (
    <a href={r.url} target="_blank" rel="noopener" className={cn("inline-flex min-h-[28px] items-center gap-2 text-[13px] transition hover:text-accent", className)}>
      <span className="flex gap-0.5 text-accent" aria-hidden>{[0, 1, 2, 3, 4].map((i) => <Star key={i} size={13} fill="currentColor" />)}</span>
      <span className="tnum font-semibold">{r.value}</span>
      <span className="text-muted">{r.count} на {r.source}</span>
    </a>
  );
}
