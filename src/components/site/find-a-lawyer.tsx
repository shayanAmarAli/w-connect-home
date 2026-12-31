import Link from "next/link";
import { Suspense } from "react";
import { getLookups, getOfferedLanguages, getOfferedSpecializations, searchLawyers } from "@/lib/api/public";
import type { LawyerDirectoryPage } from "@/lib/api/types";
import { cn } from "@/lib/cn";
import { EXPERIENCE, FEE_BANDS, PAGE_SIZE, parseSearch, RATINGS, type RawParams, type Search, searchEntries, searchHref, SORTS, toApiFilters } from "@/lib/lawyer-search";
import {
  AccountBalanceIcon,
  ArrowForwardIcon,
  BalanceIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ExpandMoreIcon,
  FilterListIcon,
  GavelIcon,
  GroupsIcon,
  HomeIcon,
  LanguageIcon,
  LocationOnIcon,
  MoreHorizIcon,
  PaymentsIcon,
  ReceiptLongIcon,
  SearchIcon,
  StarIcon,
  WorkIcon,
} from "../icons";
import { FilterForm } from "./lawyers/filter-form";
import { LawyerResultCard } from "./lawyers/lawyer-card";
import { apiErrorDetail, LoadError } from "./lawyers/load-error";
import { HiddenFields, SelectField } from "./lawyers/search-fields";
import { PageHero, SectionHeading } from "./ui";

// Find a Lawyer (screen 01): hero search, Popular Searches chips, filter sidebar and results. The URL is the state
// (src/lib/lawyer-search.ts): the forms and links only change the query string; this Server Component reads it and
// fetches GET /lawyers. Filter options come from the API (offered specializations; cities and courts from the lookups).
// Render inside <Suspense> (it reads searchParams and fetches uncached); FindALawyerSkeleton is the matching fallback.

// Icons for the specializations the API offers today; any other gets the scales.
const ICONS: Record<string, React.ReactNode> = {
  "Property & Real Estate": <HomeIcon size={20} />,
  "Family Law": <GroupsIcon size={20} />,
  "Corporate & Commercial Law": <WorkIcon size={20} />,
  "Criminal Law": <GavelIcon size={20} />,
  "Tax Law": <ReceiptLongIcon size={20} />,
  "Banking & Finance": <PaymentsIcon size={20} />,
  "Constitutional Law": <AccountBalanceIcon size={20} />,
};
// Practice areas shown before "Show More", as in the mockup.
const TOP_AREAS = 5;
const RESULTS_ID = "results-title";
const radio = "size-4 shrink-0 cursor-pointer accent-brand";
const option = "flex cursor-pointer items-center gap-2.5 text-sm text-body";

export async function FindALawyer({ searchParams }: { searchParams: Promise<RawParams> }) {
  const search = parseSearch(await searchParams);
  const here = searchHref(search, { page: search.page });
  // Started now, alongside the filter options rather than after them, so a slow backend costs one wait, not two. Settled
  // here so a failure is a value for <Results>, never an unhandled rejection.
  const results = searchLawyers(toApiFilters(search)).then(
    (found) => ({ found }),
    (error: unknown) => ({ error }),
  );

  let specializations: string[], cities: string[], courts: string[], languages: string[];
  try {
    const [offered, lookups, spoken] = await Promise.all([getOfferedSpecializations(), getLookups(), getOfferedLanguages()]);
    specializations = offered;
    languages = spoken;
    cities = lookups.cities.map((c) => c.name);
    courts = lookups.courts.toSorted((a, b) => a.sortOrder - b.sortOrder).map((c) => c.name);
  } catch (e) {
    return (
      <>
        <Hero />
        <div className="mx-auto max-w-[1160px] px-5 py-10">
          <LoadError title="We couldn't load the lawyer directory" detail={apiErrorDetail(e)} retryHref={here} />
        </div>
      </>
    );
  }

  const values = searchEntries(search);
  const active = values.some(([k]) => k !== "sort" && k !== "page");
  const areaOption = (s: string) => (
    <label key={s} className={option}>
      <input type="radio" name="specialization" value={s} defaultChecked={search.specialization === s} className={radio} />
      {s}
    </label>
  );
  const moreAreas = specializations.slice(TOP_AREAS);

  return (
    <>
      <Hero>
        <FilterForm role="search" hash={RESULTS_ID} values={values} className={searchBar}>
          <SelectField icon={<GavelIcon size={24} className="shrink-0 text-brand" />} label="Select Legal Issue" name="specialization" placeholder="All legal issues" options={specializations} value={search.specialization} />
          <span aria-hidden className="hidden h-8 w-px bg-line sm:block" />
          <SelectField icon={<LocationOnIcon size={22} className="shrink-0 text-brand" />} label="Select City" name="city" placeholder="All cities" options={cities} value={search.city} />
          <HiddenFields entries={values.filter(([k]) => k !== "specialization" && k !== "city" && k !== "page")} />
          <SearchButton />
        </FilterForm>
      </Hero>

      <section className="mx-auto max-w-[1160px] px-5 pt-6">
        <SectionHeading title="Popular Searches" />
        <ul className="mt-5 flex flex-wrap justify-center gap-2.5 sm:gap-3">
          {specializations.map((s) => {
            const on = search.specialization === s;
            return (
              <li key={s}>
                <Link
                  href={searchHref(search, { specialization: on ? undefined : s })}
                  scroll={false}
                  aria-current={on ? "true" : undefined}
                  className={cn(
                    "flex items-center gap-2 rounded-full border px-4 py-2.5 font-heading text-sm font-semibold whitespace-nowrap",
                    on ? "border-brand bg-brand text-white" : "border-line bg-mint text-ink hover:border-brand/40",
                  )}
                >
                  <span className={on ? "text-white" : "text-brand"}>{ICONS[s] ?? <BalanceIcon size={20} />}</span>
                  {s}
                </Link>
              </li>
            );
          })}
          <li>
            <Link href="/services" className="flex items-center gap-2 rounded-full border border-line bg-mint px-4 py-2.5 font-heading text-sm font-semibold text-ink hover:border-brand/40">
              <MoreHorizIcon size={20} className="text-brand" /> More
            </Link>
          </li>
        </ul>
      </section>

      <div className={grid}>
        <aside aria-labelledby="filter-title" className={panel}>
          <FilterTitle />
          {/* Live: every change updates the URL (and so the results); Apply Filters also jumps to them. */}
          <FilterForm live hash={RESULTS_ID} values={values} aria-label="Filter lawyers">
            <div className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-1">
              <Group title="Practice Area" icon={<GroupsIcon size={20} />}>
                <label className={option}>
                  <input type="radio" name="specialization" value="" defaultChecked={!search.specialization} className={radio} />
                  All practice areas
                </label>
                {specializations.slice(0, TOP_AREAS).map(areaOption)}
                {moreAreas.length > 0 && (
                  <details open={moreAreas.includes(search.specialization ?? "")} className="group">
                    <summary className="inline-flex cursor-pointer list-none items-center gap-1 text-sm font-semibold text-brand [&::-webkit-details-marker]:hidden">
                      <span className="group-open:hidden">Show More</span>
                      <span className="hidden group-open:inline">Show Less</span>
                      <ExpandMoreIcon size={18} className="group-open:rotate-180" />
                    </summary>
                    <div className="mt-2 flex flex-col gap-2">{moreAreas.map(areaOption)}</div>
                  </details>
                )}
              </Group>
              <Group title="City" icon={<LocationOnIcon size={20} />}>
                <PanelSelect name="city" label="City" placeholder="All cities" options={cities} value={search.city} />
              </Group>
              <Group title="Court Level" icon={<AccountBalanceIcon size={20} />}>
                {courts.map((c) => (
                  <label key={c} className={option}>
                    <input type="checkbox" name="court" value={c} defaultChecked={search.court.includes(c)} className={radio} />
                    {c}
                  </label>
                ))}
              </Group>
              <Group title="Consultation Fee" icon={<PaymentsIcon size={20} />}>
                <Radios name="fee" value={search.fee} options={FEE_BANDS.map((b) => [b.value, b.label])} anyLabel="Any fee" />
              </Group>
              <Group title="Experience" icon={<WorkIcon size={20} />}>
                <Radios name="minYears" value={search.minYears} options={EXPERIENCE.map((y) => [String(y), `${y}+ years`])} anyLabel="Any experience" />
              </Group>
              <Group title="Rating" icon={<StarIcon size={20} />}>
                <Radios name="minRating" value={search.minRating} options={RATINGS.map((r) => [String(r), `${r}+ stars`])} anyLabel="Any rating" />
              </Group>
              <Group title="Language" icon={<LanguageIcon size={20} />}>
                <PanelSelect name="language" label="Language" placeholder="Any language" options={languages} value={search.language} />
              </Group>
            </div>
            <HiddenFields entries={values.filter(([k]) => k === "sort")} />
            <button type="submit" className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 font-heading text-[15px] font-bold text-white hover:bg-brand-deep">
              <FilterListIcon size={18} /> Apply Filters <ArrowForwardIcon size={18} />
            </button>
            {active && (
              <Link href="/find-a-lawyer" scroll={false} className="mt-3 flex justify-center text-sm font-semibold text-brand hover:text-brand-deep">
                Clear all filters
              </Link>
            )}
          </FilterForm>
        </aside>

        {/* Keyed on the search, so a new search shows the skeleton rather than the previous results. */}
        <Suspense key={here} fallback={<ResultsSkeleton />}>
          <Results results={results} search={search} here={here} values={values} active={active} />
        </Suspense>
      </div>
    </>
  );
}

async function Results({ results, search, here, values, active }: {
  results: Promise<{ found: LawyerDirectoryPage } | { error: unknown }>;
  search: Search;
  here: string;
  values: [string, string][];
  active: boolean;
}) {
  const settled = await results;
  if ("error" in settled) {
    return (
      <ResultsSection title="Search Results">
        <div className="mt-5">
          <LoadError title="We couldn't load lawyers" detail={apiErrorDetail(settled.error)} retryHref={here} />
        </div>
      </ResultsSection>
    );
  }
  const { found } = settled;

  const pages = Math.ceil(found.total / PAGE_SIZE);
  const sortForm = (
    <FilterForm live values={values} aria-label="Sort lawyers">
      <label className="flex items-center gap-2 text-sm text-body">
        Sort by:
        <span className="relative">
          <select name="sort" defaultValue={search.sort} className="cursor-pointer appearance-none rounded-xl border border-line bg-white py-2 pr-9 pl-3 text-sm font-medium text-ink outline-none focus-visible:ring-2 focus-visible:ring-brand/40">
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
          <ExpandMoreIcon size={18} className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-muted" />
        </span>
      </label>
      <HiddenFields entries={values.filter(([k]) => k !== "sort" && k !== "page")} />
    </FilterForm>
  );

  return (
    <ResultsSection
      title={
        <>
          <span className="text-brand">{found.total}</span> {found.total === 1 ? "Lawyer" : "Lawyers"} Found
        </>
      }
      sort={sortForm}
    >
      {search.q && (
        <p className="mt-2 text-sm text-body">
          Results for <span className="font-semibold text-ink">“{search.q}”</span> in names, practice areas and profiles ·{" "}
          <Link href={searchHref(search, { q: undefined })} className="font-semibold text-brand hover:underline">
            Clear search
          </Link>
        </p>
      )}
      {found.items.length ? (
        <>
          <ul className="mt-5 flex flex-col gap-4">
            {found.items.map((l) => (
              <LawyerResultCard key={l.id} lawyer={l} />
            ))}
          </ul>
          {pages > 1 && (
            <nav aria-label="Pagination" className="mt-6 flex items-center justify-center gap-3 text-sm">
              <PageLink search={search} page={search.page - 1} disabled={search.page <= 1}>
                <ChevronLeftIcon size={18} /> Previous
              </PageLink>
              <span className="text-body">
                Page <b className="text-ink">{search.page}</b> of {pages}
              </span>
              <PageLink search={search} page={search.page + 1} disabled={search.page >= pages}>
                Next <ChevronRightIcon size={18} />
              </PageLink>
            </nav>
          )}
        </>
      ) : (
        <div className="mt-5 flex flex-col items-center rounded-2xl border border-line bg-band px-6 py-12 text-center">
          <span className="flex size-16 items-center justify-center rounded-full bg-mint text-brand">
            <SearchIcon size={32} />
          </span>
          {found.total > 0 ? (
            <>
              <p className="mt-4 font-heading text-lg font-bold text-ink">No more results</p>
              <p className="mt-1 text-sm text-body">This page is past the last lawyer that matches your search.</p>
              <Link href={searchHref(search)} className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-2.5 font-heading text-sm font-bold text-white hover:bg-brand-deep">
                Back to the first page
              </Link>
            </>
          ) : (
            <>
              <p className="mt-4 font-heading text-lg font-bold text-ink">No lawyers match your search</p>
              <p className="mt-1 text-sm text-body">Try removing a filter, or choose another legal issue or city.</p>
              {active && (
                <Link href="/find-a-lawyer" scroll={false} className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-2.5 font-heading text-sm font-bold text-white hover:bg-brand-deep">
                  Clear all filters
                </Link>
              )}
            </>
          )}
        </div>
      )}
    </ResultsSection>
  );
}

function PageLink({ search, page, disabled, children }: { search: Search; page: number; disabled: boolean; children: React.ReactNode }) {
  const look = "inline-flex items-center gap-1 rounded-full border border-line px-4 py-2 font-heading font-bold";
  if (disabled) return <span aria-disabled className={`${look} text-muted opacity-60`}>{children}</span>;
  return (
    <Link href={searchHref(search, { page })} className={`${look} bg-white text-brand hover:bg-mint`}>
      {children}
    </Link>
  );
}

// Layout pieces shared with the skeleton.

const searchBar = "mt-7 flex flex-col gap-3 rounded-3xl bg-white p-3 shadow-card sm:flex-row sm:items-center sm:gap-4 sm:rounded-full sm:py-2 sm:pr-2 sm:pl-6";
const grid = "mx-auto grid max-w-[1160px] items-start gap-6 px-5 py-10 lg:grid-cols-[280px_1fr]";
const panel = "rounded-2xl border border-line bg-white p-5 shadow-soft";

function Hero({ children }: { children?: React.ReactNode }) {
  return (
    <PageHero pill="Verified Advocates in Pakistan" title="Find a Lawyer" accent="Near You" intro="Get expert legal advice from verified lawyers in your city." image="/images/header_image.jpeg">
      {children}
    </PageHero>
  );
}

function SearchButton({ disabled }: { disabled?: boolean }) {
  return (
    <button type="submit" disabled={disabled} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand px-6 py-2.5 font-heading text-[15px] font-bold whitespace-nowrap text-white hover:bg-brand-deep disabled:cursor-wait disabled:opacity-70">
      <SearchIcon size={20} /> Search Lawyers <ArrowForwardIcon size={18} />
    </button>
  );
}

function FilterTitle() {
  return (
    <h2 id="filter-title" className="flex items-center gap-2 border-b border-line pb-3 font-heading text-lg font-bold text-ink">
      <FilterListIcon size={22} className="text-brand" /> Filter Lawyers
    </h2>
  );
}

function Group({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <fieldset className="border-b border-line py-4 last:border-b-0">
      <legend className="mb-2 flex w-full items-center gap-2 font-heading text-[15px] font-bold text-ink">
        <span className="text-brand">{icon}</span> {title}
      </legend>
      <div className="flex flex-col gap-2">{children}</div>
    </fieldset>
  );
}

// A single-choice group with an "any" option first (value "", left out of the URL).
function Radios({ name, value, options, anyLabel }: { name: string; value?: string | number; options: [string, string][]; anyLabel: string }) {
  const selected = value === undefined ? "" : String(value);
  return [["", anyLabel], ...options].map(([v, label]) => (
    <label key={v} className={option}>
      <input type="radio" name={name} value={v} defaultChecked={v === selected} className={radio} />
      {label}
    </label>
  ));
}

function PanelSelect({ name, label, placeholder, options, value }: { name: string; label: string; placeholder: string; options: string[]; value?: string }) {
  return (
    <span className="relative">
      <select name={name} aria-label={label} defaultValue={value ?? ""} className="w-full cursor-pointer appearance-none rounded-xl border border-line bg-white py-2 pr-9 pl-3 text-sm text-ink outline-none focus-visible:ring-2 focus-visible:ring-brand/40">
        <option value="">{placeholder}</option>
        {value && !options.includes(value) && <option value={value}>{value}</option>}
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
      <ExpandMoreIcon size={18} className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-muted" />
    </span>
  );
}

function ResultsSection({ title, sort, children }: { title: React.ReactNode; sort?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section aria-labelledby={RESULTS_ID} className="min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id={RESULTS_ID} tabIndex={-1} aria-live="polite" className="scroll-mt-4 font-heading text-2xl font-bold text-navy outline-none">
          {title}
        </h2>
        {sort}
      </div>
      {children}
    </section>
  );
}

const bar = "animate-pulse rounded bg-line/70";

function ResultsSkeleton() {
  return (
    <ResultsSection title={<span className="text-muted">Searching lawyers…</span>}>
      <ul aria-hidden className="mt-5 flex flex-col gap-4">
        {[0, 1, 2].map((i) => (
          <li key={i} className="flex gap-4 rounded-2xl border border-line bg-white p-4 shadow-soft">
            <span className="size-24 shrink-0 animate-pulse rounded-xl bg-mint sm:size-[110px]" />
            <span className="flex flex-1 flex-col gap-2 pt-1">
              <span className={`${bar} h-5 w-48 max-w-full`} />
              <span className={`${bar} h-4 w-32 max-w-full`} />
              <span className={`${bar} h-4 w-40 max-w-full`} />
              <span className={`${bar} mt-2 h-6 w-56 max-w-full`} />
            </span>
          </li>
        ))}
      </ul>
    </ResultsSection>
  );
}

/** FindALawyer's layout while the filter options and results load. */
export function FindALawyerSkeleton() {
  return (
    <>
      <Hero>
        <div aria-hidden className={searchBar}>
          <SelectField icon={<GavelIcon size={24} className="shrink-0 text-brand" />} label="Select Legal Issue" name="specialization" placeholder="Loading…" options={[]} disabled />
          <span className="hidden h-8 w-px bg-line sm:block" />
          <SelectField icon={<LocationOnIcon size={22} className="shrink-0 text-brand" />} label="Select City" name="city" placeholder="Loading…" options={[]} disabled />
          <SearchButton disabled />
        </div>
      </Hero>
      <section aria-hidden className="mx-auto max-w-[1160px] px-5 pt-6">
        <SectionHeading title="Popular Searches" />
        <ul className="mt-5 flex flex-wrap justify-center gap-2.5 sm:gap-3">
          {[120, 96, 140, 110, 104, 132].map((w, i) => (
            <li key={i} className="h-[42px] animate-pulse rounded-full border border-line bg-mint" style={{ width: w }} />
          ))}
        </ul>
      </section>
      <div className={grid}>
        <aside aria-hidden className={panel}>
          <FilterTitle />
          <div className="flex flex-col gap-3 py-4">
            {[70, 55, 80, 62, 74, 50].map((w, i) => (
              <span key={i} className={`${bar} h-4`} style={{ width: `${w}%` }} />
            ))}
          </div>
        </aside>
        <ResultsSkeleton />
      </div>
    </>
  );
}
