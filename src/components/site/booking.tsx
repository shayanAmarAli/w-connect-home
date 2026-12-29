"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { findLawyer, formatPKR, LAWYERS, type Lawyer } from "@/lib/lawyers";
import {
  ArrowBackIcon,
  ArrowForwardIcon,
  CalendarMonthIcon,
  CallIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CreditCardIcon,
  ExpandMoreIcon,
  GroupsIcon,
  InfoIcon,
  LocationOnIcon,
  PaymentsIcon,
  PersonIcon,
  ReceiptLongIcon,
  ScheduleIcon,
  SmartphoneIcon,
  StarIcon,
  VerifiedUserIcon,
  VideocamIcon,
  WorkIcon,
} from "../icons";

// Booking parts shared by the Lawyer Profile widget (02) and Book a Consultation (03): a month calendar with real
// weekdays, time slots and meeting types. Dates travel as ISO "YYYY-MM-DD" strings in local time.

type ConsultationType = Lawyer["consultation"][number];

export const SLOTS = ["10:00 AM", "11:00 AM", "12:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"];
export const MEETING_TYPES: { type: ConsultationType; title: string; sub: string; icon: React.ReactNode }[] = [
  { type: "In-Person", title: "In-Person Meeting", sub: "Visit lawyer's office", icon: <GroupsIcon size={28} /> },
  { type: "Video Call", title: "Video Consultation", sub: "Online via secure link", icon: <VideocamIcon size={28} /> },
  { type: "Phone Call", title: "Phone Consultation", sub: "Get expert advice over call", icon: <CallIcon size={26} /> },
];
// The mockup's month; there is no availability data yet, so every day is selectable.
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
const STEPS = ["Select Advocate & Date", "Choose Time & Type", "Confirm Booking"];
const PAYMENT = [
  { id: "jazzcash", label: "JazzCash", sub: "Mobile wallet", icon: <SmartphoneIcon size={22} /> },
  { id: "easypaisa", label: "easypaisa", sub: "Mobile wallet", icon: <SmartphoneIcon size={22} /> },
  { id: "card", label: "Card", sub: "Debit or credit card", icon: <CreditCardIcon size={22} /> },
];

type Initial = { lawyer?: Lawyer; date?: string | null; time?: string | null; type?: ConsultationType | null };

// The 3-step booking flow. Everything runs in the browser; nothing is sent anywhere.
export function BookConsultation({ lawyer: initialLawyer = LAWYERS[0], date: initialDate = null, time: initialTime = null, type: initialType = null }: Initial) {
  const [lawyer, setLawyer] = useState(initialLawyer);
  const [date, setDate] = useState(initialDate);
  const [time, setTime] = useState(initialTime);
  const [type, setType] = useState<ConsultationType>(initialType ?? initialLawyer.consultation[0]);
  const [step, setStep] = useState(1);
  const [payment, setPayment] = useState<string | null>(null);
  const [notice, setNotice] = useState<"payment" | "offline" | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  const canReach = (n: number) => n === 1 || (n === 2 && !!date) || (n === 3 && !!date && !!time);
  const go = (n: number) => {
    if (!canReach(n)) return;
    setStep(n);
    setNotice(null);
    // Move focus to the new step's heading (after it renders) for keyboard and screen-reader users.
    requestAnimationFrame(() => heading.current?.focus());
  };

  const changeLawyer = (id: string) => {
    const next = findLawyer(id);
    if (!next) return;
    setLawyer(next);
    if (!next.consultation.includes(type)) setType(next.consultation[0]);
  };

  // shortcut: there is no booking or payment backend yet, so Confirm Booking only explains that; wire it to the bookings
  // API and payment provider when they exist. It must never show a confirmation.
  const confirm = () => setNotice(payment ? "offline" : "payment");

  const meeting = MEETING_TYPES.find((m) => m.type === type)!;
  const stepHeading = (text: string) => (
    <h2 ref={heading} tabIndex={-1} className="sr-only">
      Step {step} of 3: {text}
    </h2>
  );

  return (
    <div className="mx-auto max-w-[1160px] px-5 pb-12">
      <ol className="mx-auto flex max-w-[760px] items-start">
        {STEPS.map((s, i) => {
          const n = i + 1;
          const done = n < step;
          const current = n === step;
          return (
            <li key={s} className="relative flex flex-1 flex-col items-center text-center">
              {i > 0 && <span aria-hidden className={cn("absolute top-[18px] right-1/2 h-0.5 w-full", n <= step ? "bg-brand" : "bg-line")} />}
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

      {step === 1 && (
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          {stepHeading(STEPS[0])}
          <section aria-label="Advocate" className={card}>
            <label className="block">
              <span className="font-heading text-sm font-bold text-ink">Advocate</span>
              <span className="relative mt-1.5 block">
                <select value={lawyer.id} onChange={(e) => changeLawyer(e.target.value)} className="w-full appearance-none rounded-xl border border-line bg-white py-2.5 pr-10 pl-3 text-sm text-ink outline-none focus-visible:ring-2 focus-visible:ring-brand/40">
                  {LAWYERS.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.name} · {l.area}
                    </option>
                  ))}
                </select>
                <ExpandMoreIcon size={20} className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-muted" />
              </span>
            </label>
            <div className="mt-5 flex flex-col gap-5 sm:flex-row">
              <div className="relative h-[200px] w-full shrink-0 overflow-hidden rounded-2xl bg-mint sm:h-[190px] sm:w-[170px]">
                <Image src={lawyer.photo} alt={lawyer.name} fill sizes="(min-width: 640px) 170px, 100vw" className="object-cover object-[50%_22%]" />
                <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-brand px-2.5 py-1 text-xs font-semibold text-white">
                  <VerifiedUserIcon size={14} /> Verified
                </span>
              </div>
              <div className="min-w-0">
                <p className="font-heading text-2xl font-extrabold text-ink">{lawyer.name}</p>
                <p className="mt-0.5 text-[15px] text-body">{lawyer.courtName}</p>
                <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-body">
                  <span className="flex items-center gap-1">
                    <StarIcon size={18} className="text-gold" /> <b className="font-bold text-ink">{lawyer.rating}</b> ({lawyer.reviews} reviews)
                  </span>
                  <span className="flex items-center gap-1">
                    <LocationOnIcon size={16} className="text-brand" /> {lawyer.city}
                  </span>
                </p>
                <p className="mt-3 flex flex-wrap gap-2">
                  <span className={chip}>
                    <WorkIcon size={14} /> {lawyer.years}+ Years Exp
                  </span>
                  <span className={chip}>{lawyer.area}</span>
                </p>
              </div>
            </div>
            <h3 className={cn(cardTitle, "mt-6 text-base")}>
              <PersonIcon size={22} className="text-brand" /> About Advocate
            </h3>
            <p className="mt-1.5 text-sm leading-6 text-body">{lawyer.about}</p>
            <h3 className={cn(cardTitle, "mt-5 text-base")}>
              <PaymentsIcon size={22} className="text-brand" /> Consultation Fee
            </h3>
            <p className="mt-1 font-heading text-2xl font-extrabold text-brand">
              {formatPKR(lawyer.fee)} <span className="text-base font-semibold text-ink">/ Session</span>
            </p>
          </section>
          <section aria-labelledby="select-date" className={card}>
            <h3 id="select-date" className={cardTitle}>
              <CalendarMonthIcon size={24} className="text-brand" /> Select Date
            </h3>
            <div className="mt-4">
              <MonthCalendar value={date} onChange={setDate} />
            </div>
            <StepNav next={() => go(2)} nextDisabled={!date} hint={!date ? "Choose a date to continue." : undefined} />
          </section>
        </div>
      )}

      {step === 2 && (
        <div className="mt-8 grid gap-6">
          {stepHeading(STEPS[1])}
          <section aria-labelledby="select-time" className={card}>
            <h3 id="select-time" className={cardTitle}>
              <ScheduleIcon size={24} className="text-brand" /> Select Time
            </h3>
            <p className="mt-1 text-sm text-body">{date && formatDate(date)}</p>
            <div className="mt-4 max-w-[560px]">
              <TimeSlots value={time} onChange={setTime} label="Time slots" />
            </div>
          </section>
          <section aria-labelledby="meeting-type" className="rounded-2xl border border-line bg-band p-5 sm:p-6">
            <h3 id="meeting-type" className={cardTitle}>
              <VideocamIcon size={24} className="text-brand" /> Choose Meeting Type
            </h3>
            <div role="radiogroup" aria-labelledby="meeting-type" className="mt-4 grid gap-3 md:grid-cols-3">
              {MEETING_TYPES.map((m) => {
                const offered = lawyer.consultation.includes(m.type);
                const checked = m.type === type;
                return (
                  <label
                    key={m.type}
                    className={cn(
                      "relative flex items-center gap-3 rounded-2xl border-2 bg-white p-4",
                      checked ? "border-brand" : "border-line",
                      offered ? "cursor-pointer" : "cursor-not-allowed opacity-50",
                    )}
                  >
                    <input type="radio" name="meeting-type" value={m.type} checked={checked} disabled={!offered} onChange={() => setType(m.type)} className="peer sr-only" />
                    <span className="text-brand">{m.icon}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-heading text-[15px] font-bold text-ink">{m.title}</span>
                      <span className="block text-[13px] text-body">{offered ? m.sub : "Not offered by this advocate"}</span>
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
          <StepNav back={() => go(1)} next={() => go(3)} nextDisabled={!time} hint={!time ? "Choose a time to continue." : undefined} />
        </div>
      )}

      {step === 3 && date && time && (
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {stepHeading(STEPS[2])}
          <section aria-labelledby="summary" className={card}>
            <h3 id="summary" className={cardTitle}>
              <ReceiptLongIcon size={24} className="text-brand" /> Booking Summary
            </h3>
            <dl className="mt-4 grid gap-3 text-sm">
              {[
                { icon: <PersonIcon size={18} />, term: "Advocate", value: lawyer.name },
                { icon: <CalendarMonthIcon size={18} />, term: "Date", value: formatDate(date) },
                { icon: <ScheduleIcon size={18} />, term: "Time", value: time },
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
              <VerifiedUserIcon size={22} className="shrink-0 text-brand" /> Your booking is secure and protected by WakeelConnect.
            </p>
            <fieldset className="mt-4">
              <legend id="payment" className="font-heading text-base font-bold text-ink">Payment Method</legend>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                {PAYMENT.map((p) => (
                  <label key={p.id} className={cn("relative flex cursor-pointer items-center gap-2.5 rounded-xl border-2 bg-white px-3 py-2.5", payment === p.id ? "border-brand" : "border-line")}>
                    <input
                      type="radio"
                      name="payment"
                      value={p.id}
                      checked={payment === p.id}
                      onChange={() => {
                        setPayment(p.id);
                        setNotice(null);
                      }}
                      className="peer sr-only"
                    />
                    <span className="text-brand">{p.icon}</span>
                    <span className="min-w-0">
                      <span className="block font-heading text-sm font-bold text-ink">{p.label}</span>
                      <span className="block text-xs text-muted">{p.sub}</span>
                    </span>
                    <span aria-hidden className="pointer-events-none absolute inset-0 rounded-xl peer-focus-visible:ring-2 peer-focus-visible:ring-brand/40" />
                  </label>
                ))}
              </div>
            </fieldset>
            <button type="button" onClick={confirm} className="mt-5 inline-flex items-center justify-center gap-2 self-stretch rounded-full bg-brand px-8 py-3 font-heading text-base font-bold text-white hover:bg-brand-deep sm:self-center">
              Confirm Booking <ArrowForwardIcon size={20} />
            </button>
            <div role="status" className="mt-3 text-sm">
              {notice === "payment" && <p className="text-[#b42318]">Choose a payment method to continue.</p>}
              {notice === "offline" && (
                <p className="flex gap-2 rounded-xl border border-line bg-white p-3 text-body">
                  <InfoIcon size={20} className="shrink-0 text-brand" />
                  <span>
                    Online booking isn&apos;t available yet, so nothing has been booked or charged.{" "}
                    <Link href="/contact" className="font-semibold text-brand underline">Contact us</Link> to arrange this consultation.
                  </span>
                </p>
              )}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

function StepNav({ back, next, nextDisabled, hint }: { back?: () => void; next: () => void; nextDisabled: boolean; hint?: string }) {
  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
      {back ? (
        <button type="button" onClick={back} className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-brand px-5 py-2.5 font-heading text-sm font-bold text-brand hover:bg-mint">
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

// Reads ?lawyer=&date=&time=&type= (from the profile widget) and drops anything invalid. Render inside <Suspense>.
export function BookConsultationFromParams() {
  const p = useSearchParams();
  const lawyer = findLawyer(p.get("lawyer") ?? "") ?? LAWYERS[0];
  const date = parseIso(p.get("date")) ? p.get("date") : null;
  const time = SLOTS.find((s) => s === p.get("time")) ?? null;
  const type = lawyer.consultation.find((t) => t === p.get("type")) ?? null;
  return <BookConsultation key={p.toString()} lawyer={lawyer} date={date} time={time} type={type} />;
}
