"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { CITIES, CONSULTATION_TYPES, COURTS, FEE_BANDS, ISSUES, searchLawyers, SORTS, type Sort } from "@/lib/lawyer-search";
import { formatPKR, LAWYERS } from "@/lib/lawyers";
import {
  AccountBalanceIcon,
  ArrowForwardIcon,
  BalanceIcon,
  CalendarMonthIcon,
  CheckIcon,
  ExpandMoreIcon,
  FilterListIcon,
  GavelIcon,
  GroupsIcon,
  HomeIcon,
  LocationOnIcon,
  MoreHorizIcon,
  PaymentsIcon,
  PlagiarismIcon,
  ReceiptLongIcon,
  SearchIcon,
  StarIcon,
  VerifiedIcon,
  VerifiedUserIcon,
  VideocamIcon,
  WorkIcon,
} from "../icons";
import { PageHero, SectionHeading } from "./ui";

// Find a Lawyer (screen 01): hero search, Popular Searches chips, filter sidebar and results. All of it filters LAWYERS
// live in the browser (src/lib/lawyer-search.ts); Search and Apply Filters just jump to the results.

const ISSUE_ICONS: Record<(typeof ISSUES)[number], React.ReactNode> = {
  Property: <HomeIcon size={20} />,
  Family: <GroupsIcon size={20} />,
  Inheritance: <PlagiarismIcon size={20} />,
  Business: <WorkIcon size={20} />,
  Criminal: <GavelIcon size={20} />,
  "Tax & FBR": <ReceiptLongIcon size={20} />,
  Civil: <BalanceIcon size={20} />,
};
// The mockup's five, then "Show More" reveals the rest of the advocates' practice areas.
const TOP_AREAS = ["Property & Land", "Family Law", "Corporate & Commercial", "Criminal Law", "Tax & FBR"];
const MORE_AREAS = [...new Set(LAWYERS.flatMap((l) => l.practiceAreas))].filter((a) => !TOP_AREAS.includes(a));

const toggle = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

export function FindALawyer({ q = "", city = "" }: { q?: string; city?: string }) {
  const [issue, setIssue] = useState(q);
  const [cities, setCities] = useState<string[]>(city ? [city] : []);
  const [areas, setAreas] = useState<string[]>([]);
  const [courts, setCourts] = useState<string[]>([]);
  const [types, setTypes] = useState<string[]>([]);
  const [fees, setFees] = useState<string[]>([]);
  const [sort, setSort] = useState<Sort>("Most Relevant");
  const [moreAreas, setMoreAreas] = useState(false);
  const resultsHeading = useRef<HTMLHeadingElement>(null);

  const results = searchLawyers(LAWYERS, { issue, areas, cities, courts, types, fees }, sort);
  const showResults = (e?: React.FormEvent) => {
    e?.preventDefault();
    resultsHeading.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    resultsHeading.current?.focus({ preventScroll: true });
  };
  const clearAll = () => {
    setIssue("");
    setCities([]);
    setAreas([]);
    setCourts([]);
    setTypes([]);
    setFees([]);
  };

  const groups = [
    { title: "Practice Area", icon: <GroupsIcon size={20} />, options: moreAreas ? [...TOP_AREAS, ...MORE_AREAS] : TOP_AREAS, values: areas, set: setAreas },
    { title: "City", icon: <LocationOnIcon size={20} />, options: [...CITIES], values: cities, set: setCities },
    { title: "Court Level", icon: <AccountBalanceIcon size={20} />, options: [...COURTS], values: courts, set: setCourts },
    { title: "Consultation Type", icon: <VideocamIcon size={20} />, options: [...CONSULTATION_TYPES], values: types, set: setTypes },
    { title: "Consultation Fee", icon: <PaymentsIcon size={20} />, options: FEE_BANDS.map((b) => b.label), values: fees, set: setFees },
  ];
  const selectClass = "w-full cursor-pointer appearance-none truncate rounded bg-transparent pr-6 text-[12px] text-muted outline-none focus-visible:ring-2 focus-visible:ring-brand/40";

  return (
    <>
      <PageHero pill="Verified Advocates in Pakistan" title="Find a Lawyer" accent="Near You" intro="Get expert legal advice from verified lawyers in your city." image="/images/header_image.jpeg">
        <form role="search" onSubmit={showResults} className="mt-7 flex flex-col gap-3 rounded-3xl bg-white p-3 shadow-card sm:flex-row sm:items-center sm:gap-4 sm:rounded-full sm:py-2 sm:pr-2 sm:pl-6">
          <label className="flex min-w-0 flex-1 items-center gap-3">
            <GavelIcon size={24} className="shrink-0 text-brand" />
            <span className="relative min-w-0 flex-1">
              <span className="block font-heading text-[13px] font-bold text-ink">Select Legal Issue</span>
              <select value={issue} onChange={(e) => setIssue(e.target.value)} className={selectClass}>
                <option value="">All legal issues</option>
                {/* A free-text issue from the homepage search (?q=) stays selectable as its own option. */}
                {issue && !ISSUES.some((i) => i === issue) && <option value={issue}>{issue}</option>}
                {ISSUES.map((i) => (
                  <option key={i} value={i}>{i}</option>
                ))}
              </select>
              <ExpandMoreIcon size={18} className="pointer-events-none absolute right-0 bottom-0 text-muted" />
            </span>
          </label>
          <span aria-hidden className="hidden h-8 w-px bg-line sm:block" />
          <label className="flex min-w-0 flex-1 items-center gap-3">
            <LocationOnIcon size={22} className="shrink-0 text-brand" />
            <span className="relative min-w-0 flex-1">
              <span className="block font-heading text-[13px] font-bold text-ink">Select City</span>
              {/* Shares state with the sidebar's City checkboxes: picking a city here checks just that city. */}
              <select value={cities.length === 1 ? cities[0] : ""} onChange={(e) => setCities(e.target.value ? [e.target.value] : [])} className={selectClass}>
                <option value="">{cities.length > 1 ? `${cities.length} cities` : "All cities"}</option>
                {CITIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <ExpandMoreIcon size={18} className="pointer-events-none absolute right-0 bottom-0 text-muted" />
            </span>
          </label>
          <button type="submit" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand px-6 py-2.5 font-heading text-[15px] font-bold whitespace-nowrap text-white hover:bg-brand-deep">
            <SearchIcon size={20} /> Search Lawyers <ArrowForwardIcon size={18} />
          </button>
        </form>
      </PageHero>

      <section className="mx-auto max-w-[1160px] px-5 pt-6">
        <SectionHeading title="Popular Searches" />
        <ul className="mt-5 flex flex-wrap justify-center gap-2.5 sm:gap-3">
          {ISSUES.map((i) => (
            <li key={i}>
              <button
                type="button"
                aria-pressed={issue === i}
                onClick={() => setIssue(issue === i ? "" : i)}
                className={cn(
                  "flex items-center gap-2 rounded-full border px-4 py-2.5 font-heading text-sm font-semibold whitespace-nowrap",
                  issue === i ? "border-brand bg-brand text-white" : "border-line bg-mint text-ink hover:border-brand/40",
                )}
              >
                <span className={issue === i ? "text-white" : "text-brand"}>{ISSUE_ICONS[i]}</span>
                {i}
              </button>
            </li>
          ))}
          <li>
            <Link href="/services" className="flex items-center gap-2 rounded-full border border-line bg-mint px-4 py-2.5 font-heading text-sm font-semibold text-ink hover:border-brand/40">
              <MoreHorizIcon size={20} className="text-brand" /> More
            </Link>
          </li>
        </ul>
      </section>

      <div className="mx-auto grid max-w-[1160px] items-start gap-6 px-5 py-10 lg:grid-cols-[280px_1fr]">
        <aside aria-labelledby="filter-title" className="rounded-2xl border border-line bg-white p-5 shadow-soft">
          <h2 id="filter-title" className="flex items-center gap-2 border-b border-line pb-3 font-heading text-lg font-bold text-ink">
            <FilterListIcon size={22} className="text-brand" /> Filter Lawyers
          </h2>
          <div className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-1">
            {groups.map((g) => (
              <fieldset key={g.title} className="border-b border-line py-4 last:border-b-0">
                <legend className="mb-2 flex w-full items-center gap-2 font-heading text-[15px] font-bold text-ink">
                  <span className="text-brand">{g.icon}</span> {g.title}
                </legend>
                <div className="flex flex-col gap-2">
                  {g.options.map((o) => (
                    <label key={o} className="flex cursor-pointer items-center gap-2.5 text-sm text-body">
                      <input type="checkbox" checked={g.values.includes(o)} onChange={() => g.set(toggle(g.values, o))} className="size-4 shrink-0 cursor-pointer accent-brand" />
                      {o}
                    </label>
                  ))}
                </div>
                {g.title === "Practice Area" && (
                  <button type="button" aria-expanded={moreAreas} onClick={() => setMoreAreas((m) => !m)} className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                    {moreAreas ? "Show Less" : "Show More"} <ExpandMoreIcon size={18} className={moreAreas ? "rotate-180" : ""} />
                  </button>
                )}
              </fieldset>
            ))}
          </div>
          <button type="button" onClick={() => showResults()} className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 font-heading text-[15px] font-bold text-white hover:bg-brand-deep">
            <FilterListIcon size={18} /> Apply Filters <ArrowForwardIcon size={18} />
          </button>
        </aside>

        <section aria-labelledby="results-title" className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="results-title" ref={resultsHeading} tabIndex={-1} aria-live="polite" className="scroll-mt-4 font-heading text-2xl font-bold text-navy outline-none">
              <span className="text-brand">{results.length}</span> {results.length === 1 ? "Lawyer" : "Lawyers"} Found
            </h2>
            <label className="flex items-center gap-2 text-sm text-body">
              Sort by:
              <span className="relative">
                <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="cursor-pointer appearance-none rounded-xl border border-line bg-white py-2 pr-9 pl-3 text-sm font-medium text-ink outline-none focus-visible:ring-2 focus-visible:ring-brand/40">
                  {SORTS.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                <ExpandMoreIcon size={18} className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-muted" />
              </span>
            </label>
          </div>

          {results.length ? (
            <ul className="mt-5 flex flex-col gap-4">
              {results.map((l) => (
                <li key={l.id} className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-4 shadow-soft transition-shadow hover:shadow-card md:flex-row md:items-center">
                  <div className="flex min-w-0 flex-1 gap-4">
                    <div className="relative size-24 shrink-0 overflow-hidden rounded-xl bg-mint sm:size-[110px]">
                      <Image src={l.photo} alt="" fill sizes="110px" className="object-cover object-[50%_22%]" />
                      <span aria-hidden className="absolute top-1.5 right-1.5 flex size-5 items-center justify-center rounded-full bg-brand text-white">
                        <CheckIcon size={14} />
                      </span>
                    </div>
                    <div className="min-w-0">
                      <h3 className="flex items-center gap-1.5 font-heading text-lg font-bold text-ink">
                        <Link href={`/lawyers/${l.id}`} className="hover:text-brand">{l.name}</Link>
                        <VerifiedIcon size={18} className="shrink-0 text-brand" />
                        <span className="sr-only">(verified)</span>
                      </h3>
                      <p className="text-sm text-body">{l.area}</p>
                      <p className="mt-1 flex items-center gap-1 text-sm text-body">
                        <StarIcon size={16} className="text-gold" /> <b className="font-bold text-ink">{l.rating}</b> ({l.reviews} reviews)
                      </p>
                      <p className="flex items-center gap-1 text-xs text-muted">
                        <LocationOnIcon size={14} /> {l.city}
                      </p>
                      <p className="mt-2 flex flex-wrap gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full border border-line bg-mint px-2.5 py-1 text-xs font-semibold text-brand">
                          <WorkIcon size={14} /> {l.years}+ Years Exp
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-line bg-mint px-2.5 py-1 text-xs font-semibold text-brand">
                          <VerifiedUserIcon size={14} /> Verified
                        </span>
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-4 border-t border-line pt-4 md:w-[200px] md:border-t-0 md:border-l md:pt-0 md:pl-5 xl:w-auto xl:flex-row xl:items-center xl:gap-5">
                    <p className="text-sm text-body xl:w-[120px]">
                      Consultation Fee
                      <span className="block font-heading text-lg font-extrabold text-ink">{formatPKR(l.fee)}</span>
                      / Session
                    </p>
                    <div className="flex flex-col gap-2 sm:flex-row md:flex-col">
                      <Link href={`/lawyers/${l.id}`} className="inline-flex items-center justify-center gap-1.5 rounded-full bg-brand px-5 py-2.5 font-heading text-sm font-bold whitespace-nowrap text-white hover:bg-brand-deep">
                        View Profile <ArrowForwardIcon size={16} />
                        <span className="sr-only">of {l.name}</span>
                      </Link>
                      <Link href={`/book-consultation?lawyer=${l.id}`} className="inline-flex items-center justify-center gap-1.5 rounded-full border-[1.5px] border-brand px-5 py-2 font-heading text-sm font-bold whitespace-nowrap text-brand hover:bg-mint">
                        <CalendarMonthIcon size={16} /> Book Consultation
                        <span className="sr-only">with {l.name}</span>
                      </Link>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-5 flex flex-col items-center rounded-2xl border border-line bg-band px-6 py-12 text-center">
              <span className="flex size-16 items-center justify-center rounded-full bg-mint text-brand">
                <SearchIcon size={32} />
              </span>
              <p className="mt-4 font-heading text-lg font-bold text-ink">No lawyers match your search</p>
              <p className="mt-1 text-sm text-body">Try removing a filter, or choose another legal issue or city.</p>
              <button type="button" onClick={clearAll} className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-2.5 font-heading text-sm font-bold text-white hover:bg-brand-deep">
                Clear all filters
              </button>
            </div>
          )}
        </section>
      </div>
    </>
  );
}

// Reads the homepage search's ?q=&city= as the starting filters. Render inside <Suspense>.
export function FindALawyerFromParams() {
  const p = useSearchParams();
  const same = (a: string, b?: string | null) => a.toLowerCase() === b?.trim().toLowerCase();
  const q = p.get("q")?.trim().slice(0, 80) ?? "";
  const city = CITIES.find((c) => same(c, p.get("city"))) ?? "";
  return <FindALawyer key={p.toString()} q={ISSUES.find((i) => same(i, q)) ?? q} city={city} />;
}
