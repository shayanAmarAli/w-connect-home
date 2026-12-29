"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { cn } from "@/lib/cn";
import type { Lawyer } from "@/lib/lawyers";
import { ArrowForwardIcon, BalanceIcon, CalendarMonthIcon, CallIcon, LanguageIcon, LocationOnIcon, PersonIcon, SchoolIcon, StarIcon, VerifiedUserIcon, WorkIcon } from "../icons";
import { chip, MEETING_TYPES, MonthCalendar, TimeSlots } from "./booking";

// Lawyer Profile (screen 02) interactive parts: the profile tabs and the booking widget.

const TABS = [
  { key: "about", label: "About", icon: <PersonIcon size={20} /> },
  { key: "experience", label: "Experience", icon: <WorkIcon size={20} /> },
  { key: "education", label: "Education", icon: <SchoolIcon size={20} /> },
  { key: "reviews", label: "Reviews", icon: <StarIcon size={20} /> },
  { key: "contact", label: "Contact", icon: <CallIcon size={20} /> },
] as const;

const card = "rounded-2xl border border-line bg-white p-5 shadow-soft";
const cardTitle = "flex items-center gap-2 font-heading text-lg font-bold text-ink";

function Card({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className={card}>
      <h3 className={cardTitle}>
        <span className="text-brand">{icon}</span> {title}
      </h3>
      <div className="mt-2 text-[15px] leading-6 text-body">{children}</div>
    </section>
  );
}

const Chips = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-2">
    {items.map((i) => (
      <li key={i} className={chip}>{i}</li>
    ))}
  </ul>
);

// ARIA tabs: arrow keys, Home and End move between tabs; only the selected tab is in the tab order.
export function ProfileTabs({ lawyer }: { lawyer: Lawyer }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const select = (i: number) => {
    setActive(i);
    tabs.current[i]?.focus();
  };
  const onKey = (e: React.KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowRight: active + 1, ArrowLeft: active - 1 + TABS.length, Home: 0, End: TABS.length - 1 };
    if (!(e.key in keys)) return;
    e.preventDefault();
    select(keys[e.key] % TABS.length);
  };
  const first = lawyer.name.split(" ")[0];

  const panels: Record<(typeof TABS)[number]["key"], React.ReactNode> = {
    about: (
      <>
        <Card title="About Advocate" icon={<PersonIcon size={24} />}>
          <p>{lawyer.about}</p>
        </Card>
        <Card title="Areas of Practice" icon={<BalanceIcon size={24} />}>
          <Chips items={lawyer.practiceAreas} />
        </Card>
        <Card title="Languages" icon={<LanguageIcon size={24} />}>
          <Chips items={lawyer.languages} />
        </Card>
      </>
    ),
    experience: (
      <Card title="Experience" icon={<WorkIcon size={24} />}>
        <ul className="flex flex-col gap-1.5">
          <li>{lawyer.years}+ Years of Professional Experience</li>
          <li>{lawyer.courtName}, {lawyer.city}</li>
          <li>{lawyer.clients}+ clients advised</li>
        </ul>
      </Card>
    ),
    education: (
      <Card title="Professional Qualification" icon={<SchoolIcon size={24} />}>
        <ul className="flex flex-col gap-1.5">
          {lawyer.education.map((e) => (
            <li key={e} className="font-medium text-ink">{e}</li>
          ))}
        </ul>
      </Card>
    ),
    reviews: (
      <Card title="Reviews" icon={<StarIcon size={24} />}>
        <p className="flex items-center gap-2">
          <StarIcon size={22} className="text-gold" />
          <b className="font-heading text-2xl font-extrabold text-ink">{lawyer.rating}</b> out of 5 from {lawyer.reviews} reviews
        </p>
        <a href="#clients" className="mt-3 inline-flex items-center gap-1.5 font-heading text-sm font-bold text-brand">
          See what clients say <ArrowForwardIcon size={16} />
        </a>
      </Card>
    ),
    contact: (
      <Card title={`Contact ${first}`} icon={<CallIcon size={24} />}>
        <p>Book a consultation through WakeelConnect to speak with {first}.</p>
        <ul className="mt-3 flex flex-col gap-2">
          <li className="flex items-center gap-2">
            <LocationOnIcon size={18} className="text-brand" /> {lawyer.city}
          </li>
          {MEETING_TYPES.filter((m) => lawyer.consultation.includes(m.type)).map((m) => (
            <li key={m.type} className="flex items-center gap-2 [&_svg]:size-[18px] [&_svg]:text-brand">
              {m.icon} {m.title}
            </li>
          ))}
        </ul>
        <Link href={`/book-consultation?lawyer=${lawyer.id}`} className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 font-heading text-sm font-bold text-white hover:bg-brand-deep">
          <CalendarMonthIcon size={18} /> Book Consultation
        </Link>
      </Card>
    ),
  };

  return (
    <div>
      <div role="tablist" aria-label="Advocate profile" onKeyDown={onKey} className="flex overflow-x-auto rounded-2xl border border-line bg-white p-1.5 shadow-soft [scrollbar-width:none]">
        {TABS.map((t, i) => (
          <button
            key={t.key}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            id={`tab-${t.key}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls={`panel-${t.key}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={cn(
              "relative flex flex-1 shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm whitespace-nowrap",
              i === active ? "font-semibold text-brand" : "font-medium text-ink hover:bg-mint",
            )}
          >
            <span className={i === active ? "text-brand" : "text-body"}>{t.icon}</span>
            {t.label}
            {i === active && <span aria-hidden className="absolute inset-x-4 bottom-0 h-0.5 rounded-full bg-brand" />}
          </button>
        ))}
      </div>
      {TABS.map((t, i) => (
        <div key={t.key} id={`panel-${t.key}`} role="tabpanel" aria-labelledby={`tab-${t.key}`} tabIndex={0} hidden={i !== active} className="mt-5 flex flex-col gap-4 outline-none">
          {panels[t.key]}
        </div>
      ))}
    </div>
  );
}

// Sticky booking widget: date, time and consultation type, carried to Book a Consultation in the query string.
export function BookingWidget({ lawyer }: { lawyer: Lawyer }) {
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [type, setType] = useState(lawyer.consultation[0]);
  const query = new URLSearchParams({ lawyer: lawyer.id, ...(date ? { date } : {}), ...(time ? { time } : {}), type });

  return (
    <section aria-labelledby="book-title" className="overflow-hidden rounded-2xl border border-line bg-white shadow-card lg:sticky lg:top-4">
      <div className="flex items-center gap-3 bg-brand px-5 py-4 text-white">
        <CalendarMonthIcon size={30} />
        <div>
          <h2 id="book-title" className="font-heading text-lg font-bold">Book a Consultation</h2>
          <p className="text-[13px] text-white/85">Choose your preferred time</p>
        </div>
      </div>
      <div className="p-5">
        <MonthCalendar value={date} onChange={setDate} />
        <h3 className="mt-4 font-heading text-sm font-bold text-ink">Available Time Slots</h3>
        <div className="mt-2">
          <TimeSlots value={time} onChange={setTime} label="Available time slots" />
        </div>
        <fieldset className="mt-4">
          <legend className="font-heading text-sm font-bold text-ink">Consultation Type</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {lawyer.consultation.map((t) => (
              <label key={t} className={cn("cursor-pointer rounded-full border px-3 py-1.5 text-sm font-semibold has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand/40", t === type ? "border-brand bg-brand text-white" : "border-line bg-white text-ink hover:bg-mint")}>
                <input type="radio" name="widget-type" value={t} checked={t === type} onChange={() => setType(t)} className="sr-only" />
                {t}
              </label>
            ))}
          </div>
        </fieldset>
        <Link href={`/book-consultation?${query}`} className="mt-5 flex items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 font-heading text-[15px] font-bold text-white hover:bg-brand-deep">
          Continue to Booking <ArrowForwardIcon size={18} />
        </Link>
        <p className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-band px-3 py-2.5 text-xs text-body">
          <VerifiedUserIcon size={18} className="shrink-0 text-brand" /> Your consultation is secure and confidential.
        </p>
      </div>
    </section>
  );
}
