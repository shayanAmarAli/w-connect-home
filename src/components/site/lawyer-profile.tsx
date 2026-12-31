"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { LawyerView } from "@/lib/api/types";
import { cn } from "@/lib/cn";
import { ArrowForwardIcon, BalanceIcon, CalendarMonthIcon, CallIcon, LanguageIcon, LocationOnIcon, PersonIcon, SchoolIcon, StarIcon, WorkIcon } from "../icons";
import { chip, CONSULTATION_MODES, place } from "./lawyers/lawyer-card";

// Lawyer Profile (screen 02) tabs, from the API's LawyerView. Fields a lawyer hasn't filled in say so rather than
// being made up.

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

const NotProvided = ({ what }: { what: string }) => <p className="text-muted">{what} not added yet.</p>;

// ARIA tabs: arrow keys, Home and End move between tabs; only the selected tab is in the tab order.
export function ProfileTabs({ lawyer }: { lawyer: LawyerView }) {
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
  const education = lawyer.education?.split(" · ").map((e) => e.trim()).filter(Boolean) ?? [];
  const address = [lawyer.chamber, lawyer.officeAddress].filter(Boolean);

  const panels: Record<(typeof TABS)[number]["key"], React.ReactNode> = {
    about: (
      <>
        <Card title="About Advocate" icon={<PersonIcon size={24} />}>
          {lawyer.bio ? <p className="wrap-anywhere">{lawyer.bio}</p> : <NotProvided what="A bio is" />}
        </Card>
        <Card title="Areas of Practice" icon={<BalanceIcon size={24} />}>
          <Chips items={lawyer.specializations} />
        </Card>
        <Card title="Languages" icon={<LanguageIcon size={24} />}>
          {lawyer.languages.length ? <Chips items={lawyer.languages} /> : <NotProvided what="Languages are" />}
        </Card>
      </>
    ),
    experience: (
      <Card title="Experience" icon={<WorkIcon size={24} />}>
        <ul className="flex flex-col gap-1.5">
          <li>{lawyer.years}+ Years of Professional Experience</li>
          <li>
            {lawyer.level}, {lawyer.courtTier}
          </li>
          <li>Enrolled with the {lawyer.barCouncil}</li>
          <li>Practising in {place(lawyer)}</li>
        </ul>
      </Card>
    ),
    education: (
      <Card title="Professional Qualification" icon={<SchoolIcon size={24} />}>
        {education.length ? (
          <ul className="flex flex-col gap-1.5">
            {education.map((e) => (
              <li key={e} className="font-medium text-ink">{e}</li>
            ))}
          </ul>
        ) : (
          <NotProvided what="Education is" />
        )}
      </Card>
    ),
    reviews: (
      <Card title="Reviews" icon={<StarIcon size={24} />}>
        {lawyer.reviews ? (
          <p className="flex items-center gap-2">
            <StarIcon size={22} className="text-gold" />
            <b className="font-heading text-2xl font-extrabold text-ink">{lawyer.rating.toFixed(1)}</b> out of 5 from {lawyer.reviews} {lawyer.reviews === 1 ? "review" : "reviews"}
          </p>
        ) : (
          <p>{first} has no reviews yet.</p>
        )}
        <a href="#clients" className="mt-3 inline-flex items-center gap-1.5 font-heading text-sm font-bold text-brand">
          See what clients say <ArrowForwardIcon size={16} />
        </a>
      </Card>
    ),
    contact: (
      <Card title={`Contact ${first}`} icon={<CallIcon size={24} />}>
        <p>Book a consultation through WakeelConnect to speak with {first}.</p>
        <ul className="mt-3 flex flex-col gap-2">
          <li className="flex items-start gap-2">
            <LocationOnIcon size={18} className="mt-0.5 shrink-0 text-brand" />
            <span>
              {address.map((a) => (
                <span key={a} className="block">{a}</span>
              ))}
              {place(lawyer)}
            </span>
          </li>
          {CONSULTATION_MODES.map((m) => (
            <li key={m.title} className="flex items-center gap-2 [&_svg]:size-[18px] [&_svg]:text-brand">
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
