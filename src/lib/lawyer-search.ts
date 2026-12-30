import type { LawyerFilters } from "./api/public";
import type { LawyerSort } from "./api/types";

// Find a Lawyer (screen 01) keeps its search in the URL: every filter, the sort and the page are query parameters, read
// by the page's Server Component and sent to GET /lawyers. This file parses (and validates) them and builds the links
// and form fields that change them. Pure, so client and server components can both use it.

export const SORTS: { value: LawyerSort; label: string }[] = [
  { value: "recommended", label: "Most Relevant" },
  { value: "rating", label: "Highest Rated" },
  { value: "fee_low", label: "Lowest Fee" },
  { value: "fee_high", label: "Highest Fee" },
];

// `fee` in the URL is one of these keys; the API gets the matching feeMin/feeMax (both inclusive).
export const FEE_BANDS = [
  { value: "0-2999", label: "Under PKR 3,000", min: undefined, max: 2999 },
  { value: "3000-6000", label: "PKR 3,000 – 6,000", min: 3000, max: 6000 },
  { value: "6001-", label: "Above PKR 6,000", min: 6001, max: undefined },
] as const;

export const EXPERIENCE = [5, 10, 15, 20];
export const RATINGS = [4.5, 4];
// The API has no languages lookup; these are the languages clients search in.
export const LANGUAGES = ["English", "Urdu", "Punjabi", "Sindhi", "Pashto", "Saraiki", "Balochi"];

export const PAGE_SIZE = 10;

export type Search = {
  specialization?: string;
  city?: string;
  court: string[];
  fee?: string;
  minYears?: number;
  language?: string;
  minRating?: number;
  sort: LawyerSort;
  /** 1-based in the URL, 0-based for the API. */
  page: number;
};

export type RawParams = Record<string, string | string[] | undefined>;

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
// The API matches names exactly; anything empty or absurdly long is dropped rather than sent.
const text = (v: string | string[] | undefined) => {
  const s = first(v)?.trim();
  return s && s.length <= 100 ? s : undefined;
};
// Only the values the filter panel offers, so a hand-edited URL can't make the API reject the request.
const oneOf = (v: string | string[] | undefined, allowed: number[]) => {
  const n = Number(first(v));
  return allowed.includes(n) ? n : undefined;
};

export function parseSearch(p: RawParams): Search {
  const page = Number(first(p.page));
  const court = (Array.isArray(p.court) ? p.court : p.court ? [p.court] : []).map((c) => c.trim()).filter((c) => c && c.length <= 100);
  return {
    specialization: text(p.specialization),
    city: text(p.city),
    court: [...new Set(court)].slice(0, 20),
    fee: FEE_BANDS.find((b) => b.value === first(p.fee))?.value,
    minYears: oneOf(p.minYears, EXPERIENCE),
    language: text(p.language),
    minRating: oneOf(p.minRating, RATINGS),
    sort: SORTS.find((s) => s.value === first(p.sort))?.value ?? "recommended",
    page: Number.isInteger(page) && page >= 1 && page <= 1000 ? page : 1,
  };
}

export function toApiFilters(s: Search): LawyerFilters {
  const band = FEE_BANDS.find((b) => b.value === s.fee);
  return {
    specialization: s.specialization,
    city: s.city,
    court: s.court,
    feeMin: band?.min,
    feeMax: band?.max,
    minYears: s.minYears,
    language: s.language,
    minRating: s.minRating,
    sort: s.sort,
    page: s.page - 1,
    size: PAGE_SIZE,
  };
}

/** The search as query pairs, defaults left out. */
export function searchEntries(s: Search): [string, string][] {
  const entries: [string, string | number | undefined][] = [
    ["specialization", s.specialization],
    ["city", s.city],
    ...s.court.map((c): [string, string] => ["court", c]),
    ["fee", s.fee],
    ["minYears", s.minYears],
    ["language", s.language],
    ["minRating", s.minRating],
    ["sort", s.sort === "recommended" ? undefined : s.sort],
    ["page", s.page === 1 ? undefined : s.page],
  ];
  return entries.filter((e): e is [string, string | number] => e[1] !== undefined).map(([k, v]) => [k, String(v)]);
}

/** A Find a Lawyer link with part of the search changed. Any change goes back to page 1 unless `patch` sets a page. */
export function searchHref(s: Search, patch: Partial<Search> = {}) {
  const qs = new URLSearchParams(searchEntries({ ...s, page: 1, ...patch })).toString();
  return qs ? `/find-a-lawyer?${qs}` : "/find-a-lawyer";
}

export const formatFee = (n: number) => `PKR ${n.toLocaleString("en-PK")}`;
