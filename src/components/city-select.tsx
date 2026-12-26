"use client";

import { useEffect, useRef, useState } from "react";
import { ExpandMoreIcon } from "./icons";

// Accessible single-select listbox (a native <select> popup is drawn by the OS and can't match the design).
// The chosen city is submitted with the surrounding form through the hidden input.
export function CitySelect({ cities, name }: { cities: readonly string[]; name: string }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<string | null>(null);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  const choose = (i: number) => {
    setValue(cities[i]);
    setOpen(false);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") return setOpen(false);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return setOpen(true);
      setActive((i) => (i + (e.key === "ArrowDown" ? 1 : cities.length - 1)) % cities.length);
    }
    if ((e.key === "Enter" || e.key === " ") && open) {
      e.preventDefault();
      choose(active);
    }
  };

  return (
    <div ref={root} className="relative min-w-0 flex-1">
      <input type="hidden" name={name} value={value ?? ""} />
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="city-listbox"
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onKey}
        className="-m-1 flex w-[calc(100%+8px)] items-center justify-between gap-2 rounded-lg p-1 text-left outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
      >
        <span className="min-w-0">
          <span className="block font-heading text-[13px] font-bold text-ink">Select City</span>
          <span className="block truncate text-[11px] text-muted">{value ?? "Choose city"}</span>
        </span>
        <ExpandMoreIcon size={18} className="shrink-0 text-muted" />
      </button>
      {open && (
        <ul id="city-listbox" role="listbox" aria-label="City" className="absolute top-full left-0 z-30 mt-3 w-48 rounded-xl border border-line bg-white p-1 shadow-card">
          {cities.map((c, i) => (
            <li
              key={c}
              role="option"
              aria-selected={value === c}
              onPointerEnter={() => setActive(i)}
              onClick={() => choose(i)}
              className={`cursor-pointer rounded-lg px-3 py-2 text-sm ${i === active ? "bg-mint" : ""} ${value === c ? "font-semibold text-brand" : "text-ink"}`}
            >
              {c}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
