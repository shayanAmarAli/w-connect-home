import Link from "next/link";
import type { LawyerView } from "@/lib/api/types";
import { formatFee } from "@/lib/lawyer-search";
import { ArrowForwardIcon, CalendarMonthIcon, CallIcon, CheckIcon, GroupsIcon, LanguageIcon, LocationOnIcon, ScheduleIcon, StarIcon, VerifiedIcon, VerifiedUserIcon, VideocamIcon, WorkIcon } from "../../icons";
import { PersonPhoto } from "../person-photo";

// Lawyer cards from the API's LawyerView: the Find a Lawyer result row and the homepage carousel tile. Both link to the
// profile by UUID; booking goes to /book-consultation?lawyer=<id>.

export const chip = "inline-flex items-center gap-1 rounded-full border border-line bg-mint px-2.5 py-1 text-xs font-semibold text-brand";

// The platform's consultation modes. The API has no per-lawyer modes, so profiles show all three as generally available.
export const CONSULTATION_MODES = [
  { title: "Phone Call", sub: "Get expert advice over a call", icon: <CallIcon size={20} /> },
  { title: "In-Person", sub: "Meet at the lawyer's office", icon: <GroupsIcon size={20} /> },
  { title: "Video Call", sub: "Online via a secure link", icon: <VideocamIcon size={20} /> },
];

export const place = (l: Pick<LawyerView, "city" | "area">) => (l.area ? `${l.area}, ${l.city}` : l.city);

export function Rating({ lawyer, size = 16 }: { lawyer: Pick<LawyerView, "rating" | "reviews">; size?: number }) {
  if (!lawyer.reviews) return <span className="text-muted">No reviews yet</span>;
  return (
    <span className="flex items-center gap-1">
      <StarIcon size={size} className="text-gold" />
      <b className="font-bold text-ink">{lawyer.rating.toFixed(1)}</b> ({lawyer.reviews} {lawyer.reviews === 1 ? "review" : "reviews"})
    </span>
  );
}

export function LawyerResultCard({ lawyer: l }: { lawyer: LawyerView }) {
  const others = l.specializations.filter((s) => s !== l.primary);
  return (
    <li className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-4 shadow-soft transition-shadow hover:shadow-card md:flex-row md:items-center">
      <div className="flex min-w-0 flex-1 gap-4">
        <div className="relative shrink-0">
          <PersonPhoto name={l.name} initials={l.initials} photoUrl={l.photoUrl} px={110} className="size-24 rounded-xl sm:size-[110px]" />
          {l.verified && (
            <span aria-hidden className="absolute top-1.5 right-1.5 flex size-5 items-center justify-center rounded-full bg-brand text-white">
              <CheckIcon size={14} />
            </span>
          )}
        </div>
        <div className="min-w-0">
          <h3 className="flex items-center gap-1.5 font-heading text-lg font-bold text-ink">
            <Link href={`/lawyers/${l.id}`} className="hover:text-brand">{l.name}</Link>
            {l.verified && (
              <>
                <VerifiedIcon size={18} className="shrink-0 text-brand" />
                <span className="sr-only">(verified)</span>
              </>
            )}
          </h3>
          <p className="text-sm font-medium text-brand">{l.primary}</p>
          {others.length > 0 && <p className="text-xs text-muted">Also: {others.join(", ")}</p>}
          <p className="mt-1 text-sm text-body">
            {l.level} · {l.courtTier}
          </p>
          <p className="mt-1 text-sm text-body">
            <Rating lawyer={l} />
          </p>
          <p className="flex items-center gap-1 text-xs text-muted">
            <LocationOnIcon size={14} /> {place(l)}
          </p>
          <p className="mt-2 flex flex-wrap gap-2">
            <span className={chip}>
              <WorkIcon size={14} /> {l.years}+ Years Exp
            </span>
            {l.verified && (
              <span className={chip}>
                <VerifiedUserIcon size={14} /> Verified
              </span>
            )}
            {l.languages.length > 0 && (
              <span className={chip}>
                <LanguageIcon size={14} /> {l.languages.join(", ")}
              </span>
            )}
          </p>
          {l.nextSlot && (
            <p className="mt-2 flex items-center gap-1 text-xs text-body">
              <ScheduleIcon size={14} className="text-brand" /> Next available: <b className="font-semibold text-ink">{l.nextSlot}</b>
            </p>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-4 border-t border-line pt-4 md:w-[200px] md:border-t-0 md:border-l md:pt-0 md:pl-5 xl:w-auto xl:flex-row xl:items-center xl:gap-5">
        <p className="text-sm text-body xl:w-[120px]">
          Consultation Fee
          <span className="block font-heading text-lg font-extrabold text-ink">{formatFee(l.fee)}</span>/ Session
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
  );
}

// Homepage "Featured Verified Advocates" tile (one carousel slide).
export function LawyerTile({ lawyer: l }: { lawyer: LawyerView }) {
  return (
    <li className="w-[260px] shrink-0 snap-start xl:w-[calc((100%-48px)/4)]">
      <Link href={`/lawyers/${l.id}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-soft transition-shadow hover:shadow-card">
        <span className="relative block overflow-hidden">
          <PersonPhoto name={l.name} initials={l.initials} photoUrl={l.photoUrl} px={230} className="h-[230px] w-full transition-transform duration-300 group-hover:scale-[1.04]" />
          {l.verified && (
            <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-brand shadow-soft">
              <CheckIcon size={14} /> Verified
            </span>
          )}
        </span>
        <span className="flex flex-1 flex-col gap-1.5 p-4">
          <span className="font-heading text-base font-bold text-ink">{l.name}</span>
          <span className="text-sm font-medium text-brand">{l.primary}</span>
          <span className="text-xs text-muted">
            {l.courtTier} · {l.years}+ yrs · {formatFee(l.fee)}
          </span>
          <span className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-body">
            <Rating lawyer={l} />
            <span className="flex items-center gap-1">
              <LocationOnIcon size={16} className="text-brand" />
              {l.city}
            </span>
          </span>
          <span className="mt-auto inline-flex items-center gap-1.5 pt-3 font-heading text-sm font-bold text-brand">
            View Profile <ArrowForwardIcon size={16} className="transition-transform group-hover:translate-x-0.5" />
          </span>
        </span>
      </Link>
    </li>
  );
}
