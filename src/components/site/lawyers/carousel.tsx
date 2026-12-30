"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowBackIcon, ArrowForwardIcon } from "../../icons";

// Horizontal scroll-snap row with prev/next buttons and one dot per scroll position; the slides are server-rendered <li>s
// passed as children. Only the x axis scrolls (overflow-x alone would make y scrollable too), and the scrollbar is hidden
// in every browser; swipe or use the arrows. Four slides fit at desktop width (one dot); more, or smaller screens, scroll.
export function Carousel({ label, children }: { label: string; children: React.ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => {
      const card = el.firstElementChild as HTMLElement | null;
      const step = card ? card.offsetWidth + 16 : el.clientWidth;
      setPages(Math.max(1, Math.round((el.scrollWidth - el.clientWidth) / step) + 1));
      setPage(Math.round(el.scrollLeft / step));
    };
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      el.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const go = (dir: number) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (el && card) el.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: "smooth" });
  };

  const arrow = "flex size-[31px] items-center justify-center rounded-full border border-line bg-white text-brand shadow-soft disabled:opacity-40";
  const prevButton = (
    <button type="button" aria-label={`Previous ${label}`} onClick={() => go(-1)} disabled={page === 0} className={arrow}>
      <ArrowBackIcon size={18} />
    </button>
  );
  const nextButton = (
    <button type="button" aria-label={`Next ${label}`} onClick={() => go(1)} disabled={page >= pages - 1} className={arrow}>
      <ArrowForwardIcon size={18} />
    </button>
  );

  return (
    <div className="mt-6 lg:mt-8">
      {/* At desktop the arrows sit outside the cards, as in the mockup; on smaller screens they sit beside the dots. */}
      <div className="relative">
        <span className="absolute top-1/2 -left-12 z-10 hidden -translate-y-1/2 xl:block">{prevButton}</span>
        <ul ref={track} className="flex snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden overscroll-x-contain scroll-smooth py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {children}
        </ul>
        <span className="absolute top-1/2 -right-12 z-10 hidden -translate-y-1/2 xl:block">{nextButton}</span>
      </div>
      <div className="mt-4 flex items-center justify-center gap-3">
        <span className="xl:hidden">{prevButton}</span>
        <span className="flex gap-1.5" aria-hidden>
          {Array.from({ length: pages }, (_, i) => (
            <span key={i} className={`size-2 rounded-full ${i === page ? "bg-brand" : "bg-line"}`} />
          ))}
        </span>
        <span className="xl:hidden">{nextButton}</span>
      </div>
    </div>
  );
}
