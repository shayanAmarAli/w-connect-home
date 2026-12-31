"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { bookConsultation, pollPayment, retryPayment } from "@/app/book-consultation/actions";
import type { ConsultationMode, ConsultationView, LawyerView, PaymentMethod, PaymentPoll, SlotDay } from "@/lib/api/types";
import { cn } from "@/lib/cn";
import { OFFLINE, reach } from "@/lib/reach";
import {
  ArrowBackIcon,
  ArrowForwardIcon,
  CalendarMonthIcon,
  CallIcon,
  CheckCircleIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ErrorIcon,
  GroupsIcon,
  HourglassTopIcon,
  InfoIcon,
  LocationOnIcon,
  LockIcon,
  PaymentsIcon,
  PersonIcon,
  ReceiptLongIcon,
  ScheduleIcon,
  SmartphoneIcon,
  VerifiedUserIcon,
  VideocamIcon,
  WorkIcon,
  RefreshIcon,
} from "../icons";
import { PersonPhoto } from "./person-photo";

// Book a Consultation (03): pick a day and a 30-minute slot from the lawyer's real availability, a meeting type and a
// wallet, then POST /consultations. Payment is two-phase: a "requested" booking waits for the wallet push to be
// approved, so the waiting panel polls the payment every 3 s until it lands, fails or the window expires.
//
// The month calendar, fixed time slots and MEETING_TYPES labels further down serve the Lawyer Profile booking widget
// (lawyer-profile.tsx); this page uses the API's slot grid instead.

type ConsultationType = "In-Person" | "Video Call" | "Phone Call";

export const SLOTS = ["10:00 AM", "11:00 AM", "12:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"];
export const MEETING_TYPES: { type: ConsultationType; mode: ConsultationMode; title: string; sub: string; icon: React.ReactNode }[] = [
  { type: "In-Person", mode: "in_person", title: "In-Person Meeting", sub: "Visit lawyer's office", icon: <GroupsIcon size={28} /> },
  { type: "Video Call", mode: "video", title: "Video Consultation", sub: "Online via secure link", icon: <VideocamIcon size={28} /> },
  { type: "Phone Call", mode: "phone", title: "Phone Consultation", sub: "Get expert advice over call", icon: <CallIcon size={26} /> },
];
// The mockup's month; the profile widget has no availability data yet, so every day is selectable.
const START = { year: 2025, month: 11 };

const pad = (n: number) => String(n).padStart(2, "0");
const toIso = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;

// Returns the local Date for a valid "YYYY-MM-DD" (rejects e.g. 2025-02-30), else null.
export function parseIso(iso: string | null): Date | null {
  const m = iso?.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  const d = new Date(+m[1], +m[2] - 1, +m[3]);
  return d.getMonth() === +m[2] - 1 && d.getDate() === +m[3] ? d : null;
}

export const formatDate = (iso: string, weekday: "short" | "long" = "short") =>
  parseIso(iso)?.toLocaleDateString("en-US", { weekday, month: weekday === "short" ? "short" : "long", day: "numeric", year: "numeric" }) ?? "";

export function MonthCalendar({ value, onChange }: { value: string | null; onChange: (iso: string) => void }) {
  const initial = parseIso(value);
  const [view, setView] = useState(initial ? { year: initial.getFullYear(), month: initial.getMonth() } : START);
  const first = new Date(view.year, view.month, 1);
  const days = new Date(view.year, view.month + 1, 0).getDate();
  const cells = [...Array<null>(first.getDay()).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  const weeks = Array.from({ length: Math.ceil(cells.length / 7) }, (_, i) => cells.slice(i * 7, i * 7 + 7));
  const move = (dir: number) => {
    const d = new Date(view.year, view.month + dir, 1);
    setView({ year: d.getFullYear(), month: d.getMonth() });
  };
  const title = first.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  const arrow = "flex size-8 items-center justify-center rounded-full text-brand hover:bg-mint";

  return (
    <div>
      <div className="flex items-center justify-between">
        <button type="button" aria-label="Previous month" onClick={() => move(-1)} className={arrow}>
          <ArrowBackIcon size={18} />
        </button>
        <p aria-live="polite" className="font-heading text-base font-bold text-ink">{title}</p>
        <button type="button" aria-label="Next month" onClick={() => move(1)} className={arrow}>
          <ArrowForwardIcon size={18} />
        </button>
      </div>
      <table className="mt-3 w-full table-fixed text-center text-sm">
        <caption className="sr-only">{title}</caption>
        <thead>
          <tr>
            {["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"].map((d) => (
              <th key={d} scope="col" abbr={d} className="pb-2 text-xs font-medium text-muted">{d.slice(0, 3)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, w) => (
            <tr key={w}>
              {week.map((day, i) => {
                if (!day) return <td key={i} />;
                const iso = toIso(view.year, view.month, day);
                const selected = iso === value;
                return (
                  <td key={i} className="py-0.5">
                    <button
                      type="button"
                      aria-label={formatDate(iso, "long")}
                      aria-pressed={selected}
                      onClick={() => onChange(iso)}
                      className={cn("mx-auto flex size-8 items-center justify-center rounded-full sm:size-9", selected ? "bg-brand font-bold text-white" : "text-ink hover:bg-mint")}
                    >
                      {day}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function TimeSlots({ value, onChange, label }: { value: string | null; onChange: (slot: string) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      {SLOTS.map((s) => (
        <button
          key={s}
          type="button"
          aria-pressed={s === value}
          onClick={() => onChange(s)}
          className={cn("rounded-xl border px-2 py-2.5 text-sm font-semibold", s === value ? "border-brand bg-brand text-white" : "border-line bg-white text-ink hover:bg-mint")}
        >
          {s}
        </button>
      ))}
    </div>
  );
}

export const chip = "inline-flex items-center gap-1 rounded-full border border-line bg-mint px-2.5 py-1 text-xs font-semibold text-brand";
const card = "rounded-2xl border border-line bg-white p-5 shadow-soft sm:p-6";
const cardTitle = "flex items-center gap-2 font-heading text-lg font-bold text-ink";
const primaryButton = "inline-flex items-center justify-center gap-2 rounded-full bg-brand px-8 py-3 font-heading text-base font-bold text-white hover:bg-brand-deep disabled:cursor-not-allowed disabled:opacity-60";
const outlineButton = "inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-brand px-5 py-2.5 font-heading text-sm font-bold text-brand hover:bg-mint";
const STEPS = ["Select Date", "Choose Time & Type", "Confirm & Pay"];
// Wallets only: the backend rejects card payments.
const PAYMENT: { id: PaymentMethod; label: string }[] = [
  { id: "jazzcash", label: "JazzCash" },
  { id: "easypaisa", label: "easypaisa" },
];
const WALLET = /^(?:\+92|0092|92|0)3\d{9}$/;

const formatPKR = (n: number) => `PKR ${n.toLocaleString("en-US")}`;
const modeTitle = (mode: ConsultationMode) => MEETING_TYPES.find((m) => m.mode === mode)?.title ?? mode;
// Booking results arrive after hydration, so formatting them here can't mismatch the server render.
const formatWhen = (iso: string) =>
  new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Karachi", weekday: "short", day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" }).format(new Date(iso)) + " PKT";

export type BookingLawyer = Pick<LawyerView, "id" | "name" | "initials" | "primary" | "fee" | "photoUrl" | "city" | "years" | "verified" | "level">;
export type BookingInitial = { date?: string | null; slot?: string | null; mode?: ConsultationMode | null };

/** Loading, "choose a lawyer" and failure states for the booking area. */
export function BookingMessage({ title, text, findLink, retryHref }: { title: string; text?: string; findLink?: boolean; retryHref?: string }) {
  return (
    <div className="mx-auto max-w-[1160px] px-5 pb-12">
      <section aria-busy={!text} role={retryHref ? "alert" : undefined} className={cn(card, "mx-auto max-w-[640px] text-center")}>
        <h2 className="font-heading text-xl font-bold text-ink">{title}</h2>
        {text && <p className="mt-2 text-sm text-body">{text}</p>}
        {findLink && (
          <Link href="/find-a-lawyer" className={cn(primaryButton, "mt-5")}>
            Find a Lawyer <ArrowForwardIcon size={20} />
          </Link>
        )}
        {retryHref && (
          // A plain <a>: a full request, rather than a client navigation that could reuse what failed.
          <a href={retryHref} className={cn(primaryButton, "mt-5")}>
            <RefreshIcon size={20} /> Try again
          </a>
        )}
      </section>
    </div>
  );
}

export function BookingFlow({ lawyer, days, signedIn, initial = {} }: { lawyer: BookingLawyer; days: SlotDay[]; signedIn: boolean; initial?: BookingInitial }) {
  const router = useRouter();
  const [date, setDate] = useState(initial.date ?? null);
  const [slot, setSlot] = useState(initial.slot ?? null);
  const [mode, setMode] = useState<ConsultationMode>(initial.mode ?? "phone");
  const [step, setStep] = useState(initial.slot ? 3 : initial.date ? 2 : 1);
  const [payment, setPayment] = useState<PaymentMethod | null>(null);
  const [wallet, setWallet] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loggedIn, setLoggedIn] = useState(signedIn);
  const [booking, setBooking] = useState<ConsultationView | null>(null);
  const [pending, start] = useTransition();
  const heading = useRef<HTMLHeadingElement>(null);

  // Slots refresh after a conflict (router.refresh()), so a picked day or slot may have gone.
  const day = days.find((d) => d.date === date && d.slots.length > 0) ?? null;
  const picked = day?.slots.find((s) => s.startsAt === slot) ?? null;
  const open = days.filter((d) => d.slots.length > 0);

  const canReach = (n: number) => n === 1 || (n === 2 && !!day) || (n === 3 && !!picked);
  const go = (n: number) => {
    if (!canReach(n)) return;
    setStep(n);
    setError(null);
    // Move focus to the new step's heading (after it renders) for keyboard and screen-reader users.
    requestAnimationFrame(() => heading.current?.focus());
  };
  const shown = canReach(step) ? step : picked ? 3 : day ? 2 : 1;

  const query = new URLSearchParams({ lawyer: lawyer.id, ...(picked && { slot: picked.startsAt, mode }) });
  const loginHref = `/login?next=${encodeURIComponent(`/book-consultation?${query}`)}`;
  const walletError = wallet.trim() && !WALLET.test(wallet.replace(/[\s-]/g, "")) ? "Enter a mobile number like 0300 1234567, or leave it empty." : null;

  const confirm = () => {
    if (!picked) return go(2);
    if (!payment) return setError("Choose JazzCash or Easypaisa to pay.");
    if (walletError) return document.getElementById("wallet")?.focus();
    setError(null);
    start(async () => {
      const res = await reach(bookConsultation({ lawyerId: lawyer.id, mode, startsAt: picked.startsAt, paymentMethod: payment, walletNumber: wallet.trim() || undefined }), {
        ok: false,
        error: OFFLINE,
      });
      if (res.ok) return setBooking(res.booking);
      setError(res.error);
      if (res.loginRequired) setLoggedIn(false);
      if (res.slotTaken) {
        setSlot(null);
        setStep(2);
        router.refresh();
      }
    });
  };

  // Starts again from the slot grid with fresh availability (after an expired or cancelled payment).
  const rebook = () => {
    setBooking(null);
    setSlot(null);
    setStep(1);
    router.refresh();
  };

  if (booking) {
    return (
      <div className="mx-auto max-w-[1160px] px-5 pb-12">
        <PaymentStatus booking={booking} lawyer={lawyer} onRebook={rebook} />
      </div>
    );
  }

  const meeting = MEETING_TYPES.find((m) => m.mode === mode)!;
  const stepHeading = (text: string) => (
    <h2 ref={heading} tabIndex={-1} className="sr-only">
      Step {shown} of 3: {text}
    </h2>
  );

  return (
    <div className="mx-auto max-w-[1160px] px-5 pb-12">
      <ol className="mx-auto flex max-w-[760px] items-start">
        {STEPS.map((s, i) => {
          const n = i + 1;
          const done = n < shown;
          const current = n === shown;
          return (
            <li key={s} className="relative flex flex-1 flex-col items-center text-center">
              {i > 0 && <span aria-hidden className={cn("absolute top-[18px] right-1/2 h-0.5 w-full", n <= shown ? "bg-brand" : "bg-line")} />}
              <button
                type="button"
                onClick={() => go(n)}
                disabled={!canReach(n)}
                aria-current={current ? "step" : undefined}
                className="relative flex flex-col items-center gap-2 rounded-xl px-1 disabled:cursor-not-allowed"
              >
                <span className={cn("flex size-9 items-center justify-center rounded-full border-2 font-heading text-sm font-bold", current || done ? "border-brand bg-brand text-white" : "border-line bg-white text-muted")}>
                  {done ? <CheckIcon size={18} /> : n}
                  {done && <span className="sr-only">(done)</span>}
                </span>
                <span className={cn("text-xs sm:text-sm", current ? "font-semibold text-ink" : "text-body")}>{s}</span>
              </button>
            </li>
          );
        })}
      </ol>

      {!loggedIn && (
        <p className="mx-auto mt-6 flex max-w-[760px] flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl border border-brand/30 bg-mint p-4 text-sm text-body">
          <LockIcon size={20} className="shrink-0 text-brand" />
          <span className="flex-1">You can look at open times now; booking needs an account.</span>
          <Link href={loginHref} className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 font-heading font-bold text-white hover:bg-brand-deep">
            Log in to book <ArrowForwardIcon size={16} />
          </Link>
        </p>
      )}

      {shown === 1 && (
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          {stepHeading(STEPS[0])}
          <LawyerSummary lawyer={lawyer} />
          <section aria-labelledby="select-date" className={card}>
            <h3 id="select-date" className={cardTitle}>
              <CalendarMonthIcon size={24} className="text-brand" /> Select Date
            </h3>
            {open.length === 0 ? (
              <p className="mt-4 text-sm text-body">
                {lawyer.name} has no open times in the next {days.length} days.{" "}
                <Link href="/find-a-lawyer" className="font-semibold text-brand underline">Choose another lawyer</Link>.
              </p>
            ) : (
              <div role="group" aria-label="Days" className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4">
                {days.map((d) => {
                  const selected = d.date === day?.date;
                  const none = d.slots.length === 0;
                  return (
                    <button
                      key={d.date}
                      type="button"
                      aria-pressed={selected}
                      disabled={none}
                      onClick={() => {
                        setDate(d.date);
                        if (d.date !== date) setSlot(null);
                      }}
                      className={cn(
                        "flex flex-col items-center rounded-xl border px-1 py-2 text-sm",
                        selected ? "border-brand bg-brand text-white" : "border-line bg-white text-ink hover:bg-mint",
                        none && "cursor-not-allowed bg-band text-muted line-through opacity-60 hover:bg-band",
                      )}
                    >
                      <span className="font-semibold">{d.label}</span>
                      <span className={cn("text-xs", selected ? "text-white/85" : "text-muted")}>{none ? "Full" : `${d.slots.length} open`}</span>
                    </button>
                  );
                })}
              </div>
            )}
            <StepNav next={() => go(2)} nextDisabled={!day} hint={!day && open.length > 0 ? "Choose a day to continue." : undefined} />
          </section>
        </div>
      )}

      {shown === 2 && day && (
        <div className="mt-8 grid gap-6">
          {stepHeading(STEPS[1])}
          <section aria-labelledby="select-time" className={card}>
            <h3 id="select-time" className={cardTitle}>
              <ScheduleIcon size={24} className="text-brand" /> Select Time
            </h3>
            <p className="mt-1 text-sm text-body">{day.label} · 30-minute sessions · times are Pakistan time (PKT)</p>
            <div role="group" aria-label="Time slots" className="mt-4 grid max-w-[560px] grid-cols-2 gap-2 sm:grid-cols-3">
              {day.slots.map((s) => (
                <button
                  key={s.startsAt}
                  type="button"
                  aria-pressed={s.startsAt === slot}
                  onClick={() => {
                    setSlot(s.startsAt);
                    setError(null);
                  }}
                  className={cn("rounded-xl border px-2 py-2.5 text-sm font-semibold", s.startsAt === slot ? "border-brand bg-brand text-white" : "border-line bg-white text-ink hover:bg-mint")}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <div role="alert" className="mt-3 text-sm empty:hidden">
              {error && <p className="text-[#b42318]">{error}</p>}
            </div>
          </section>
          <section aria-labelledby="meeting-type" className="rounded-2xl border border-line bg-band p-5 sm:p-6">
            <h3 id="meeting-type" className={cardTitle}>
              <VideocamIcon size={24} className="text-brand" /> Choose Meeting Type
            </h3>
            <div role="radiogroup" aria-labelledby="meeting-type" className="mt-4 grid gap-3 md:grid-cols-3">
              {MEETING_TYPES.map((m) => {
                const checked = m.mode === mode;
                return (
                  <label key={m.mode} className={cn("relative flex cursor-pointer items-center gap-3 rounded-2xl border-2 bg-white p-4", checked ? "border-brand" : "border-line")}>
                    <input type="radio" name="meeting-type" value={m.mode} checked={checked} onChange={() => setMode(m.mode)} className="peer sr-only" />
                    <span className="text-brand">{m.icon}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-heading text-[15px] font-bold text-ink">{m.title}</span>
                      <span className="block text-[13px] text-body">{m.sub}</span>
                    </span>
                    <span aria-hidden className={cn("flex size-6 shrink-0 items-center justify-center rounded-full border-2", checked ? "border-brand bg-brand text-white" : "border-line")}>
                      {checked && <CheckIcon size={16} />}
                    </span>
                    <span aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl peer-focus-visible:ring-2 peer-focus-visible:ring-brand/40" />
                  </label>
                );
              })}
            </div>
          </section>
          <StepNav back={() => go(1)} next={() => go(3)} nextDisabled={!picked} hint={!picked ? "Choose a time to continue." : undefined} />
        </div>
      )}

      {shown === 3 && day && picked && (
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {stepHeading(STEPS[2])}
          <section aria-labelledby="summary" className={card}>
            <h3 id="summary" className={cardTitle}>
              <ReceiptLongIcon size={24} className="text-brand" /> Booking Summary
            </h3>
            <dl className="mt-4 grid gap-3 text-sm">
              {[
                { icon: <PersonIcon size={18} />, term: "Advocate", value: lawyer.name },
                { icon: <CalendarMonthIcon size={18} />, term: "Date", value: day.label },
                { icon: <ScheduleIcon size={18} />, term: "Time", value: `${picked.label} PKT (30 min)` },
                { icon: <VideocamIcon size={18} />, term: "Meeting Type", value: meeting.title },
                { icon: <PaymentsIcon size={18} />, term: "Consultation Fee", value: formatPKR(lawyer.fee), strong: true },
              ].map((r) => (
                <div key={r.term} className="grid grid-cols-[1fr_1.2fr] items-center gap-3">
                  <dt className="flex items-center gap-2 text-body">
                    <span className="text-brand">{r.icon}</span> {r.term}
                  </dt>
                  <dd className={cn("text-ink", r.strong ? "font-heading font-extrabold" : "font-medium")}>{r.value}</dd>
                </div>
              ))}
            </dl>
            <button type="button" onClick={() => go(2)} className="mt-5 inline-flex items-center gap-1.5 font-heading text-sm font-bold text-brand">
              <ArrowBackIcon size={16} /> Change time or type
            </button>
          </section>
          <section aria-labelledby="payment" className="flex flex-col rounded-2xl border border-line bg-band p-5 sm:p-6">
            <p className="flex items-center gap-2 text-sm text-body">
              <VerifiedUserIcon size={22} className="shrink-0 text-brand" /> Your fee is held safely by WakeelConnect until the consultation takes place.
            </p>
            <fieldset disabled={!loggedIn || pending} className="mt-4 min-w-0">
              <legend id="payment" className="font-heading text-base font-bold text-ink">Payment Method</legend>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {PAYMENT.map((p) => (
                  <label key={p.id} className={cn("relative flex cursor-pointer items-center gap-2.5 rounded-xl border-2 bg-white px-3 py-2.5", payment === p.id ? "border-brand" : "border-line")}>
                    <input
                      type="radio"
                      name="payment"
                      value={p.id}
                      checked={payment === p.id}
                      onChange={() => {
                        setPayment(p.id);
                        setError(null);
                      }}
                      className="peer sr-only"
                    />
                    <span className="text-brand"><SmartphoneIcon size={22} /></span>
                    <span className="min-w-0">
                      <span className="block font-heading text-sm font-bold text-ink">{p.label}</span>
                      <span className="block text-xs text-muted">Mobile wallet</span>
                    </span>
                    <span aria-hidden className="pointer-events-none absolute inset-0 rounded-xl peer-focus-visible:ring-2 peer-focus-visible:ring-brand/40" />
                  </label>
                ))}
              </div>
              <label htmlFor="wallet" className="mt-4 block font-heading text-sm font-bold text-ink">
                Wallet number <span className="font-sans text-xs font-normal text-muted">(optional — defaults to your account&apos;s mobile)</span>
              </label>
              <input
                id="wallet"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                maxLength={20}
                value={wallet}
                onChange={(e) => setWallet(e.target.value)}
                placeholder="03XX XXXXXXX"
                aria-invalid={!!walletError}
                aria-describedby={walletError ? "wallet-error" : undefined}
                className="mt-1.5 w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm text-ink outline-none placeholder:text-muted focus:border-brand focus:ring-2 focus:ring-brand/20 disabled:bg-band aria-invalid:border-red-600"
              />
              {walletError && <p id="wallet-error" className="mt-1.5 text-[13px] text-[#b42318]">{walletError}</p>}
            </fieldset>
            <button type="button" onClick={confirm} disabled={!loggedIn || pending} className={cn(primaryButton, "mt-5 self-stretch sm:self-center")}>
              {pending ? "Booking…" : <>Confirm &amp; Pay {formatPKR(lawyer.fee)} <ArrowForwardIcon size={20} /></>}
            </button>
            <p className="mt-2 text-center text-xs text-muted">You&apos;ll approve the payment in your wallet app.</p>
            <div role="alert" className="mt-3 text-sm empty:hidden">
              {error && <p className="rounded-xl border border-[#b42318]/30 bg-[#fef3f2] p-3 text-[#b42318]">{error}</p>}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

function LawyerSummary({ lawyer }: { lawyer: BookingLawyer }) {
  return (
    <section aria-label="Advocate" className={card}>
      <div className="flex flex-col gap-5 sm:flex-row">
        <PersonPhoto name={lawyer.name} initials={lawyer.initials} photoUrl={lawyer.photoUrl} px={140} className="size-[140px] rounded-2xl" />
        <div className="min-w-0">
          <p className="font-heading text-2xl font-extrabold text-ink">{lawyer.name}</p>
          <p className="mt-0.5 text-[15px] text-body">{lawyer.level}</p>
          <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-body">
            <span className="flex items-center gap-1">
              <LocationOnIcon size={16} className="text-brand" /> {lawyer.city}
            </span>
            {lawyer.verified && (
              <span className="flex items-center gap-1">
                <VerifiedUserIcon size={16} className="text-brand" /> Verified
              </span>
            )}
          </p>
          <p className="mt-3 flex flex-wrap gap-2">
            <span className={chip}>
              <WorkIcon size={14} /> {lawyer.years}+ Years Exp
            </span>
            <span className={chip}>{lawyer.primary}</span>
          </p>
        </div>
      </div>
      <h3 className={cn(cardTitle, "mt-6 text-base")}>
        <PaymentsIcon size={22} className="text-brand" /> Consultation Fee
      </h3>
      <p className="mt-1 font-heading text-2xl font-extrabold text-brand">
        {formatPKR(lawyer.fee)} <span className="text-base font-semibold text-ink">/ 30-min session</span>
      </p>
    </section>
  );
}

const STOP_STATUSES: ConsultationView["status"][] = ["expired", "cancelled_by_client", "cancelled_by_lawyer", "declined"];
const isPaid = (p: PaymentPoll) => p.status === "held" || p.consultationStatus === "confirmed";
const isClosed = (p: PaymentPoll) => !isPaid(p) && (p.status !== "pending" || STOP_STATUSES.includes(p.consultationStatus));

// After booking: the confirmation when paid, otherwise the waiting panel polling the payment every 3 s.
function PaymentStatus({ booking, lawyer, onRebook }: { booking: ConsultationView; lawyer: BookingLawyer; onRebook: () => void }) {
  const [poll, setPoll] = useState<PaymentPoll | null>(null);
  const [pollError, setPollError] = useState<{ message: string; stopped: boolean } | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [retrying, startRetry] = useTransition();
  const paid = booking.status === "confirmed" || (poll !== null && isPaid(poll));
  const closed = poll !== null && isClosed(poll);
  const waiting = booking.status === "requested" && !paid && !closed && !pollError?.stopped;

  useEffect(() => {
    if (booking.status !== "requested") return;
    let alive = true;
    let timer: ReturnType<typeof setTimeout>;
    const tick = async () => {
      const res = await reach(pollPayment(booking.id), { ok: false, error: OFFLINE, status: 0 });
      if (!alive) return;
      if (res.ok) {
        setPollError(null);
        setPoll(res.poll);
        if (isPaid(res.poll) || isClosed(res.poll)) return;
      } else {
        // A network blip keeps polling; being logged out, or a booking that isn't yours or doesn't exist, stops it.
        const stopped = res.status === 401 || res.status === 403 || res.status === 404 || res.status === undefined;
        setPollError({ message: res.error, stopped });
        if (stopped) return;
      }
      timer = setTimeout(tick, 3000);
    };
    timer = setTimeout(tick, 3000);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [booking.id, booking.status]);

  useEffect(() => {
    if (!waiting) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [waiting]);

  const retry = () =>
    startRetry(async () => {
      const res = await reach(retryPayment(booking.id), { ok: false, error: OFFLINE });
      if (res.ok) {
        setPoll(res.poll);
        setPollError(null);
      } else setPollError({ message: res.error, stopped: !!res.loginRequired });
    });

  const details = (
    <dl className="mt-5 grid gap-2.5 rounded-2xl border border-line bg-white p-4 text-left text-sm">
      {[
        ["Advocate", booking.lawyerName ?? lawyer.name],
        ["When", formatWhen(booking.scheduledAt)],
        ["Meeting Type", modeTitle(booking.mode)],
        ["Fee", formatPKR(booking.feePkr)],
        ["Booking reference", booking.id.slice(0, 8).toUpperCase()],
      ].map(([k, v]) => (
        <div key={k} className="grid grid-cols-[1fr_1.4fr] gap-3">
          <dt className="text-body">{k}</dt>
          <dd className={cn("font-medium break-all text-ink", k === "Booking reference" && "font-mono text-xs")}>{v}</dd>
        </div>
      ))}
    </dl>
  );

  if (paid) {
    return (
      <section role="status" aria-labelledby="booking-done" className={cn(card, "mx-auto mt-2 max-w-[640px] text-center")}>
        <CheckCircleIcon size={48} className="mx-auto text-brand" />
        <h2 id="booking-done" className="mt-2 font-heading text-2xl font-extrabold text-ink">Your consultation is booked</h2>
        <p className="mt-1 text-sm text-body">Payment received — your fee is held safely until the consultation takes place.</p>
        {details}
        <Link href="/" className={cn(outlineButton, "mt-5")}>Back to home</Link>
      </section>
    );
  }

  if (closed || booking.status !== "requested") {
    const status = poll?.consultationStatus ?? booking.status;
    const message =
      status === "expired" || poll?.status === "failed"
        ? "The payment window closed before the payment came through, so the slot was released. Nothing was charged."
        : status.startsWith("cancelled")
          ? "This booking was cancelled."
          : `This booking is ${status.replaceAll("_", " ")}.`;
    return (
      <section role="alert" aria-labelledby="booking-closed" className={cn(card, "mx-auto mt-2 max-w-[640px] text-center")}>
        <ErrorIcon size={44} className="mx-auto text-[#b42318]" />
        <h2 id="booking-closed" className="mt-2 font-heading text-2xl font-extrabold text-ink">Booking not completed</h2>
        <p className="mt-1 text-sm text-body">{message}</p>
        <button type="button" onClick={onRebook} className={cn(primaryButton, "mt-5")}>Choose another time</button>
      </section>
    );
  }

  const declined = poll?.lastAttemptStatus === "failed" || poll?.lastAttemptStatus === "abandoned";
  const left = poll?.expiresAt ? Math.max(0, Math.floor((Date.parse(poll.expiresAt) - now) / 1000)) : null;
  return (
    <section aria-labelledby="booking-wait" className={cn(card, "mx-auto mt-2 max-w-[640px] text-center")}>
      <HourglassTopIcon size={44} className="mx-auto text-brand" />
      <h2 id="booking-wait" className="mt-2 font-heading text-2xl font-extrabold text-ink">Approve the payment in your wallet</h2>
      <p className="mt-1 text-sm text-body">
        We&apos;ve sent a {poll?.method === "easypaisa" ? "easypaisa" : poll?.method === "jazzcash" ? "JazzCash" : "wallet"} payment request
        {poll?.walletNo ? ` to ${poll.walletNo}` : ""}. Your slot is held until it&apos;s paid.
      </p>
      {/* Not a live region: a per-second countdown would flood screen readers. */}
      <p className="mt-3 font-heading text-lg font-bold text-brand">
        {left === null ? "Checking payment…" : left > 0 ? `Time left to pay: ${Math.floor(left / 60)}:${pad(left % 60)}` : "Payment window closing…"}
      </p>
      <div role="alert" className="empty:hidden">
        {declined && (
          <div className="mt-4 rounded-xl border border-[#b42318]/30 bg-[#fef3f2] p-3 text-sm text-[#b42318]">
            <p>The last payment attempt didn&apos;t go through{poll?.lastAttemptFailureReason ? `: ${poll.lastAttemptFailureReason}` : "."}</p>
            <button type="button" onClick={retry} disabled={retrying} className={cn(outlineButton, "mt-3 bg-white disabled:opacity-60")}>
              {retrying ? "Sending…" : "Try again"}
            </button>
          </div>
        )}
        {pollError && (
          <p className="mt-4 flex justify-center gap-2 text-sm text-[#b42318]">
            <InfoIcon size={18} className="shrink-0" /> {pollError.message}
            {!pollError.stopped && " We'll keep checking."}
          </p>
        )}
      </div>
      {details}
    </section>
  );
}

function StepNav({ back, next, nextDisabled, hint }: { back?: () => void; next: () => void; nextDisabled: boolean; hint?: string }) {
  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
      {back ? (
        <button type="button" onClick={back} className={outlineButton}>
          <ChevronLeftIcon size={18} /> Back
        </button>
      ) : (
        <span />
      )}
      <span className="flex flex-wrap items-center gap-3">
        {hint && <span className="text-sm text-muted">{hint}</span>}
        <button type="button" onClick={next} disabled={nextDisabled} className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-2.5 font-heading text-sm font-bold text-white hover:bg-brand-deep disabled:cursor-not-allowed disabled:opacity-50">
          Continue <ChevronRightIcon size={18} />
        </button>
      </span>
    </div>
  );
}
