import { Suspense } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { BookingFlow, BookingMessage, type BookingInitial } from "@/components/site/booking";
import { HelpStrip, PageHero } from "@/components/site/ui";
import { getLawyer, getSlots } from "@/lib/api/public";
import type { ConsultationMode, LawyerView, SlotDay, User } from "@/lib/api/types";
import { getCurrentUser } from "@/lib/session";

export const metadata = {
  title: "Book a Consultation — WakeelConnect",
  description: "Choose an advocate, date, time and meeting type, and review your consultation fee before booking.",
};

// Screen 03. ?lawyer=<id or slug> picks the lawyer; optional ?date=YYYY-MM-DD, ?slot=<startsAt> and ?mode= (or the
// profile widget's ?type= label) pre-fill the flow when they match the live slot grid. Everything below the hero reads
// the request (query, session, live slots), so it streams in behind <Suspense>.
export default function BookConsultationPage({ searchParams }: PageProps<"/book-consultation">) {
  return (
    <>
      <SiteHeader active="none" />
      <main>
        <PageHero
          pill="Secure & Confidential"
          title="Book a Consultation"
          intro="Choose your preferred time and get expert legal advice from verified advocates."
          image="/images/header_image.jpeg"
        />
        <Suspense fallback={<BookingMessage title="Loading available times…" />}>
          <Booking searchParams={searchParams} />
        </Suspense>
        <HelpStrip title="Need Help? Our Support Team is Here" text="For any assistance, feel free to contact us." />
      </main>
      <SiteFooter />
    </>
  );
}

const MODES = new Map<string | undefined, ConsultationMode>([
  ["phone", "phone"],
  ["in_person", "in_person"],
  ["video", "video"],
  ["Phone Call", "phone"],
  ["In-Person", "in_person"],
  ["Video Call", "video"],
]);

const one = (v: string | string[] | undefined) => (typeof v === "string" ? v : undefined);

async function Booking({ searchParams }: { searchParams: PageProps<"/book-consultation">["searchParams"] }) {
  const params = await searchParams;
  const ref = one(params.lawyer)?.trim();
  if (!ref) return <BookingMessage title="Choose a lawyer to book" text="Pick a verified advocate first, then come back here to choose a time." findLink />;

  let lawyer: LawyerView | null;
  let days: SlotDay[] = [];
  let user: User | null = null;
  try {
    // All three at once, so a slow backend costs one wait. The slots fail for an unknown lawyer, which is reported as
    // "not found" below, so their rejection is only read once the lawyer exists.
    const slots = getSlots(ref, 14);
    slots.catch(() => {});
    [lawyer, user] = await Promise.all([getLawyer(ref), getCurrentUser()]);
    if (lawyer) days = await slots;
  } catch {
    return <BookingMessage title="We couldn't load this lawyer's availability" text="Please try again in a moment." retryHref={`/book-consultation?lawyer=${encodeURIComponent(ref)}`} />;
  }
  if (!lawyer) return <BookingMessage title="We couldn't find that lawyer" text="They may no longer be taking bookings. Please choose another advocate." findLink />;

  // Keep only pre-fill values that match the live grid.
  const slot = one(params.slot);
  const slotDay = slot ? days.find((d) => d.slots.some((s) => s.startsAt === slot)) : undefined;
  const initial: BookingInitial = {
    date: slotDay?.date ?? days.find((d) => d.date === one(params.date) && d.slots.length > 0)?.date,
    slot: slotDay ? slot : null,
    mode: MODES.get(one(params.mode) ?? one(params.type)),
  };

  const { id, name, initials, primary, fee, photoUrl, city, years, verified, level } = lawyer;
  return <BookingFlow key={id} lawyer={{ id, name, initials, primary, fee, photoUrl, city, years, verified, level }} days={days} signedIn={!!user} initial={initial} />;
}
