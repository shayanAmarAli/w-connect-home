"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowBackIcon, ArrowForwardIcon, CheckIcon, LocationOnIcon, StarIcon } from "./icons";

type Advocate = { id: string; name: string; area: string; rating: string; reviews: number; city: string; photo: string };

// Horizontal scroll-snap row with prev/next buttons and one dot per scroll position. Only the x axis scrolls (overflow-x
// alone would make y scrollable too), and the scrollbar is hidden in every browser; swipe or use the arrows. With the four advocates in the
// mockup, all fit at desktop width (one dot); smaller screens scroll.
export function AdvocateCarousel({ advocates }: { advocates: Advocate[] }) {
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
    <button type="button" aria-label="Previous advocates" onClick={() => go(-1)} disabled={page === 0} className={arrow}>
      <ArrowBackIcon size={18} />
    </button>
  );
  const nextButton = (
    <button type="button" aria-label="Next advocates" onClick={() => go(1)} disabled={page >= pages - 1} className={arrow}>
      <ArrowForwardIcon size={18} />
    </button>
  );

  return (
    <div className="mt-6 lg:mt-8">
      {/* At desktop the arrows sit outside the cards, as in the mockup; on smaller screens they sit beside the dots. */}
      <div className="relative">
        <span className="absolute top-1/2 -left-12 z-10 hidden -translate-y-1/2 xl:block">{prevButton}</span>
        <ul ref={track} className="flex snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden overscroll-x-contain scroll-smooth py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {advocates.map((a) => (
            <li key={a.name} className="w-[260px] shrink-0 snap-start xl:w-[calc((100%-48px)/4)]">
              <Link href={`/lawyers/${a.id}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-soft transition-shadow hover:shadow-card">
                <span className="relative block h-[230px] overflow-hidden bg-mint">
                  <Image src={a.photo} alt={a.name} fill sizes="(min-width: 1280px) 268px, 260px" className="object-cover object-[50%_22%] transition-transform duration-300 group-hover:scale-[1.04]" />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-brand shadow-soft">
                    <CheckIcon size={14} /> Verified
                  </span>
                </span>
                <span className="flex flex-1 flex-col gap-1.5 p-4">
                  <span className="font-heading text-base font-bold text-ink">{a.name}</span>
                  <span className="text-sm font-medium text-brand">{a.area}</span>
                  <span className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-body">
                    <span className="flex items-center gap-1">
                      <StarIcon size={16} className="text-gold" />
                      <b className="font-bold text-ink">{a.rating}</b> ({a.reviews})
                    </span>
                    <span className="flex items-center gap-1">
                      <LocationOnIcon size={16} className="text-brand" />
                      {a.city}
                    </span>
                  </span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-3 font-heading text-sm font-bold text-brand">
                    View Profile <ArrowForwardIcon size={16} className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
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
