import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache, Suspense } from "react";
import { ArrowForwardIcon, CalendarMonthIcon, FormatQuoteIcon, LocationOnIcon, ScheduleIcon, StarHalfIcon, StarIcon, VerifiedUserIcon, WorkIcon } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ProfileTabs } from "@/components/site/lawyer-profile";
import { chip, CONSULTATION_MODES, place } from "@/components/site/lawyers/lawyer-card";
import { apiErrorDetail, LoadError } from "@/components/site/lawyers/load-error";
import { PersonPhoto } from "@/components/site/person-photo";
import { HelpStrip, SectionHeading } from "@/components/site/ui";
import { ApiError } from "@/lib/api/http";
import { getLawyer, getLawyerReviews } from "@/lib/api/public";
import type { LawyerReview, LawyerView } from "@/lib/api/types";
import { formatFee } from "@/lib/lawyer-search";

// Screen 02, live from the API: the lawyer (by UUID, or a legacy slug) and their published reviews. Both are read at
// request time, so the profile streams in behind <Suspense>.

// One request per render even though metadata and the page both need the lawyer.
const lawyerFor = cache(getLawyer);

type Params = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  try {
    const lawyer = await lawyerFor((await params).id);
    return lawyer
      ? { title: `${lawyer.name} — WakeelConnect`, description: `${lawyer.name}, ${lawyer.level} (${lawyer.courtTier}) in ${lawyer.city}: ${lawyer.specializations.join(", ")}. Verified advocate on WakeelConnect.` }
      : { title: "Lawyer not found — WakeelConnect" };
  } catch (e) {
    if (e instanceof ApiError) return { title: "Lawyer — WakeelConnect" }; // the page shows the error
    throw e;
  }
}

export default function LawyerProfilePage({ params }: Params) {
  return (
    <>
      <SiteHeader active="find-a-lawyer" />
      <main>
        <Suspense fallback={<ProfileSkeleton />}>
          <Profile params={params} />
        </Suspense>
        <HelpStrip title="Need Legal Help?" text="Get expert legal advice from verified lawyers in Pakistan." cta="Find a Lawyer" href="/find-a-lawyer" />
      </main>
      <SiteFooter />
    </>
  );
}

async function Profile({ params }: Params) {
  const { id } = await params;
  // Reviews load alongside the lawyer; if only they fail, the profile still shows with an error in their place.
  const reviews = getLawyerReviews(id).catch((e: unknown) => {
    if (e instanceof ApiError) return e;
    throw e;
  });
  let lawyer: LawyerView | null;
  try {
    lawyer = await lawyerFor(id);
  } catch (e) {
    return (
      <div className="mx-auto max-w-[1160px] px-5 py-10">
        <LoadError title="We couldn't load this lawyer's profile" detail={apiErrorDetail(e)} retryHref={`/lawyers/${encodeURIComponent(id)}`} />
      </div>
    );
  }
  if (!lawyer) notFound();
  const intro = lawyer.bio?.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? lawyer.bio;

  return (
    <>
      <ProfileHero name={lawyer.name}>
        <PersonPhoto name={lawyer.name} initials={lawyer.initials} photoUrl={lawyer.photoUrl} px={220} className="h-[220px] w-[190px] rounded-2xl shadow-card" />
        <div className="min-w-0">
          <h1 className="font-heading text-[34px] leading-tight font-extrabold tracking-[-0.02em] text-navy sm:text-[42px]">{lawyer.name}</h1>
          <p className="mt-1 text-lg font-medium text-brand-deep">
            {lawyer.level} · {lawyer.courtTier}
          </p>
          <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[15px] text-body">
            {lawyer.reviews > 0 ? (
              <span className="flex items-center gap-2">
                <Stars rating={lawyer.rating} />
                <span>
                  <b className="font-bold text-ink">{lawyer.rating.toFixed(1)}</b> ({lawyer.reviews} {lawyer.reviews === 1 ? "review" : "reviews"})
                </span>
              </span>
            ) : (
              <span className="text-muted">No reviews yet</span>
            )}
            <span aria-hidden className="h-5 w-px bg-line" />
            <span className="flex items-center gap-1">
              <LocationOnIcon size={18} className="text-brand" /> {place(lawyer)}
            </span>
          </p>
          <p className="mt-4 flex flex-wrap gap-2">
            <span className={chip}>
              <WorkIcon size={14} /> {lawyer.years}+ Years Exp
            </span>
            {lawyer.verified && (
              <span className={chip}>
                <VerifiedUserIcon size={14} /> Verified
              </span>
            )}
            <span className={chip}>{lawyer.primary}</span>
            <span className={chip}>{lawyer.barCouncil}</span>
          </p>
          {intro && <p className="mt-4 max-w-[520px] text-[15px] leading-6 text-body">{intro}</p>}
        </div>
      </ProfileHero>

      <div className="mx-auto grid max-w-[1160px] items-start gap-6 px-5 pt-4 pb-12 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0">
          <ProfileTabs lawyer={lawyer} />
        </div>
        <BookingCard lawyer={lawyer} />
      </div>

      <section id="clients" className="mx-auto max-w-[1160px] scroll-mt-4 px-5 pb-12">
        <SectionHeading title="What Clients Say" subtitle={`Reviews from ${lawyer.name.split(" ")[0]}'s clients on WakeelConnect.`} />
        <div className="mt-6">
          <Reviews reviews={await reviews} retryHref={`/lawyers/${lawyer.id}#clients`} />
        </div>
      </section>
    </>
  );
}

const SHOWN_REVIEWS = 6;
const MAX_REVIEWS = 60;
const reviewDate = new Intl.DateTimeFormat("en-PK", { timeZone: "Asia/Karachi", day: "numeric", month: "short", year: "numeric" });

function Reviews({ reviews, retryHref }: { reviews: LawyerReview[] | ApiError; retryHref: string }) {
  if (reviews instanceof ApiError) return <LoadError compact title="We couldn't load reviews" detail={reviews.detail} retryHref={retryHref} />;
  if (!reviews.length) {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-line bg-band px-6 py-10 text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-mint text-brand">
          <StarIcon size={28} />
        </span>
        <p className="mt-4 font-heading text-lg font-bold text-ink">No reviews yet</p>
        <p className="mt-1 text-sm text-body">Reviews appear here after clients complete a consultation.</p>
      </div>
    );
  }
  const review = (r: LawyerReview) => (
    <li key={r.id} className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-5 shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span role="img" aria-label={`Rated ${r.overall} out of 5`}>
          <Stars rating={r.overall} size={16} />
        </span>
        {r.matter && <span className={chip}>{r.matter}</span>}
      </div>
      {r.comment ? (
        <blockquote className="flex gap-2.5 text-[15px] leading-6 text-body">
          <FormatQuoteIcon size={26} className="shrink-0 rotate-180 text-brand" />
          <p className="min-w-0 wrap-anywhere">&ldquo;{r.comment}&rdquo;</p>
        </blockquote>
      ) : (
        <p className="text-sm text-muted">Rated without a comment.</p>
      )}
      {r.response && (
        <div className="rounded-xl bg-band px-4 py-3 text-sm leading-6 wrap-anywhere text-body">
          <span className="block font-heading text-xs font-bold text-ink">Lawyer&apos;s response</span>
          {r.response}
        </div>
      )}
      <p className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-[13px]">
        <span className="font-heading font-bold text-ink">{r.author}</span>
        <time dateTime={r.createdAt} className="text-muted">{reviewDate.format(new Date(r.createdAt))}</time>
      </p>
    </li>
  );
  // The backend returns every review at once (no paging yet): the newest few show, the rest open on demand, and a very
  // long history stops at MAX_REVIEWS.
  // shortcut: older reviews beyond MAX_REVIEWS aren't reachable; page GET /lawyers/{id}/reviews when the API supports it.
  const grid = "grid gap-5 md:grid-cols-2 lg:grid-cols-3";
  return (
    <>
      <ul className={grid}>{reviews.slice(0, SHOWN_REVIEWS).map(review)}</ul>
      {reviews.length > SHOWN_REVIEWS && (
        <details className="group mt-6">
          <summary className="mx-auto flex w-fit cursor-pointer list-none items-center gap-1 rounded-full border border-brand px-5 py-2.5 font-heading text-sm font-bold text-brand hover:bg-mint group-open:hidden [&::-webkit-details-marker]:hidden">
            Show {Math.min(reviews.length, MAX_REVIEWS) - SHOWN_REVIEWS} more reviews
          </summary>
          <ul className={grid}>{reviews.slice(SHOWN_REVIEWS, MAX_REVIEWS).map(review)}</ul>
          {reviews.length > MAX_REVIEWS && <p className="mt-4 text-center text-sm text-muted">Showing the {MAX_REVIEWS} most recent of {reviews.length} reviews.</p>}
        </details>
      )}
    </>
  );
}

// Booking card beside the tabs: fee, next opening and the consultation modes. Date and time are chosen on Book a
// Consultation, which reads the lawyer's real slots.
function BookingCard({ lawyer }: { lawyer: LawyerView }) {
  return (
    <section aria-labelledby="book-title" className="overflow-hidden rounded-2xl border border-line bg-white shadow-card lg:sticky lg:top-4">
      <div className="flex items-center gap-3 bg-brand px-5 py-4 text-white">
        <CalendarMonthIcon size={30} />
        <div>
          <h2 id="book-title" className="font-heading text-lg font-bold">Book a Consultation</h2>
          <p className="text-[13px] text-white/85">Pick a time that suits you</p>
        </div>
      </div>
      <div className="p-5">
        <p className="text-sm text-body">
          Consultation Fee
          <span className="block font-heading text-2xl font-extrabold text-ink">{formatFee(lawyer.fee)}</span>/ Session
        </p>
        {lawyer.nextSlot && (
          <p className="mt-3 flex items-center gap-2 rounded-xl bg-mint px-3 py-2.5 text-sm text-body">
            <ScheduleIcon size={18} className="shrink-0 text-brand" /> Next available: <b className="font-semibold text-ink">{lawyer.nextSlot}</b>
          </p>
        )}
        <h3 className="mt-4 font-heading text-sm font-bold text-ink">Consultation Types</h3>
        <ul className="mt-2 flex flex-col gap-2">
          {CONSULTATION_MODES.map((m) => (
            <li key={m.title} className="flex items-center gap-3 rounded-xl border border-line px-3 py-2">
              <span className="text-brand">{m.icon}</span>
              <span>
                <span className="block text-sm font-semibold text-ink">{m.title}</span>
                <span className="block text-xs text-muted">{m.sub}</span>
              </span>
            </li>
          ))}
        </ul>
        <Link href={`/book-consultation?lawyer=${lawyer.id}`} className="mt-5 flex items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 font-heading text-[15px] font-bold text-white hover:bg-brand-deep">
          Continue to Booking <ArrowForwardIcon size={18} />
          <span className="sr-only">with {lawyer.name}</span>
        </Link>
        <p className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-band px-3 py-2.5 text-xs text-body">
          <VerifiedUserIcon size={18} className="shrink-0 text-brand" /> Your consultation is secure and confidential.
        </p>
      </div>
    </section>
  );
}

// Rating as stars, rounded to the nearest half.
function Stars({ rating, size = 20 }: { rating: number; size?: number }) {
  const halves = Math.round(rating * 2);
  return (
    <span className="flex text-gold" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (i * 2 + 2 <= halves ? <StarIcon key={i} size={size} /> : i * 2 + 1 === halves ? <StarHalfIcon key={i} size={size} /> : <StarIcon key={i} size={size} className="text-line" />))}
    </span>
  );
}

// The profile's top band: breadcrumb, photo and headline over the courthouse image. `name` is the last crumb.
function ProfileHero({ name, children }: { name?: string; children: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-white via-[#f4f9fd] to-white">
      <div className="absolute inset-y-0 right-0 hidden w-[45%] lg:block">
        <Image src="/images/cta-court.webp" alt="" fill preload sizes="45vw" className="object-cover [mask-image:linear-gradient(to_right,transparent,black_35%)]" />
      </div>
      <div className="relative mx-auto max-w-[1160px] px-5 pt-6 pb-14 lg:pb-16">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-body">
          <Link href="/" className="hover:text-brand">Home</Link>
          <span aria-hidden className="text-muted">›</span>
          <Link href="/find-a-lawyer" className="hover:text-brand">Find a Lawyer</Link>
          {name && (
            <>
              <span aria-hidden className="text-muted">›</span>
              <span aria-current="page" className="font-medium text-ink">{name}</span>
            </>
          )}
        </nav>
        <div className="relative z-10 mt-5 flex max-w-[680px] flex-col gap-6 sm:flex-row sm:items-start">{children}</div>
      </div>
      <div className="relative h-[200px] sm:h-[260px] lg:hidden">
        <Image src="/images/cta-court.webp" alt="" fill sizes="100vw" className="object-cover" />
      </div>
      <svg aria-hidden viewBox="0 0 1440 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 -bottom-px h-10 w-full text-white">
        <path d="M0,60 C360,0 1080,0 1440,60 Z" fill="currentColor" />
      </svg>
    </section>
  );
}

const bar = "animate-pulse rounded bg-line/70";

function ProfileSkeleton() {
  return (
    <div aria-busy>
      <ProfileHero>
        <span className="h-[220px] w-[190px] shrink-0 animate-pulse rounded-2xl bg-mint shadow-card" />
        <span className="flex min-w-0 flex-1 flex-col gap-3 pt-2">
          <span className="sr-only">Loading lawyer profile…</span>
          <span className={`${bar} h-10 w-72 max-w-full`} />
          <span className={`${bar} h-5 w-56 max-w-full`} />
          <span className={`${bar} h-5 w-64 max-w-full`} />
          <span className={`${bar} mt-2 h-7 w-80 max-w-full`} />
        </span>
      </ProfileHero>
      <div aria-hidden className="mx-auto grid max-w-[1160px] items-start gap-6 px-5 pt-4 pb-12 lg:grid-cols-[1fr_340px]">
        <div className="flex flex-col gap-4">
          <span className="h-[52px] animate-pulse rounded-2xl border border-line bg-white shadow-soft" />
          <span className="h-40 animate-pulse rounded-2xl border border-line bg-white shadow-soft" />
        </div>
        <span className="h-[420px] animate-pulse rounded-2xl border border-line bg-white shadow-card" />
      </div>
    </div>
  );
}
