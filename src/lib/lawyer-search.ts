import type { Lawyer } from "./lawyers";

// Client-side search, filters and sort for Find a Lawyer (screen 01), over the sample LAWYERS.
// shortcut: filters the 4 sample advocates in the browser, move to a server query when there is a lawyers API.

export const ISSUES = ["Property", "Family", "Inheritance", "Business", "Criminal", "Tax & FBR", "Civil"] as const;
export const CITIES = ["Karachi", "Lahore", "Islamabad", "Rawalpindi"] as const;
export const COURTS = ["Supreme Court", "High Court", "District Courts"] as const;
export const CONSULTATION_TYPES = ["In-Person", "Video Call", "Phone Call"] as const;
export const FEE_BANDS = [
  { label: "Under PKR 3,000", test: (fee: number) => fee < 3000 },
  { label: "PKR 3,000 – 6,000", test: (fee: number) => fee >= 3000 && fee <= 6000 },
  { label: "Above PKR 6,000", test: (fee: number) => fee > 6000 },
] as const;

export const SORTS = ["Most Relevant", "Highest Rated", "Lowest Fee", "Most Experienced"] as const;
export type Sort = (typeof SORTS)[number];

// Each list is OR within itself; the lists are ANDed together. An empty list doesn't filter.
export type Filters = { issue: string; areas: string[]; cities: string[]; courts: string[]; types: string[]; fees: string[] };

// Words that would match every advocate (or none) and so say nothing about the legal issue.
const STOP = new Set(["law", "laws", "lawyer", "legal", "the", "and", "for", "with", "matter", "matters", "issue", "issues", "case", "cases", "help", "need", "dispute", "disputes"]);

const words = (text: string) => text.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length >= 3 && !STOP.has(w));

// How many of the issue's words appear in the advocate's name, area and practice areas (0 when nothing matches).
export function relevance(lawyer: Lawyer, issue: string) {
  const haystack = [lawyer.name, lawyer.area, ...lawyer.practiceAreas].join(" ").toLowerCase();
  return words(issue).filter((w) => haystack.includes(w)).length;
}

export function searchLawyers(lawyers: Lawyer[], f: Filters, sort: Sort): Lawyer[] {
  const hasIssue = words(f.issue).length > 0;
  const fees = FEE_BANDS.filter((b) => f.fees.includes(b.label));
  const found = lawyers.filter(
    (l) =>
      (!hasIssue || relevance(l, f.issue) > 0) &&
      (!f.areas.length || l.practiceAreas.some((a) => f.areas.includes(a))) &&
      (!f.cities.length || f.cities.includes(l.city)) &&
      (!f.courts.length || f.courts.includes(l.court)) &&
      (!f.types.length || l.consultation.some((t) => f.types.includes(t))) &&
      (!fees.length || fees.some((b) => b.test(l.fee))),
  );
  // Array.prototype.sort is stable, so ties keep the data's order.
  const by: Record<Sort, (a: Lawyer, b: Lawyer) => number> = {
    "Most Relevant": (a, b) => relevance(b, f.issue) - relevance(a, f.issue),
    "Highest Rated": (a, b) => b.rating - a.rating || b.reviews - a.reviews,
    "Lowest Fee": (a, b) => a.fee - b.fee,
    "Most Experienced": (a, b) => b.years - a.years,
  };
  return found.sort(by[sort]);
}
