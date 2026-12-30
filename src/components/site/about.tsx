import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ApiError } from "@/lib/api/http";
import { getPublicStats } from "@/lib/api/public";
import type { PublicStats } from "@/lib/api/types";
import {
  ArrowForwardIcon,
  BalanceIcon,
  BarChartIcon,
  BoltIcon,
  FavoriteIcon,
  FlagIcon,
  FormatQuoteIcon,
  GavelIcon,
  GroupsIcon,
  LocationOnIcon,
  LockIcon,
  PublicIcon,
  StarIcon,
  VerifiedUserIcon,
  VisibilityIcon,
  WorkspacePremiumIcon,
} from "../icons";
import { PageHero, SectionHeading } from "./ui";

// About WakeelConnect (08), in mockup order.

export function AboutHero() {
  return (
    <PageHero
      pill="Trusted Legal Platform"
      title="About WakeelConnect"
      intro="Bridging the gap between people and legal help in Pakistan — with trust, simplicity and care."
      image="/images/heroes/about.webp"
    >
      <p className="mt-3 max-w-[540px] text-[15px] leading-relaxed text-body">
        WakeelConnect is a modern legal assistance platform that helps individuals and businesses find verified lawyers, access legal services and get expert advice — easily and securely.
      </p>
      <Link href="#mission" className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 font-heading text-[15px] font-bold text-white shadow-soft hover:bg-brand-deep">
        Our Mission <ArrowForwardIcon size={18} />
      </Link>
    </PageHero>
  );
}

const VALUES = [
  { title: "Trust", sub: "Verified & Reliable", icon: <VerifiedUserIcon size={28} /> },
  { title: "Accessibility", sub: "For All", icon: <GroupsIcon size={30} /> },
  { title: "Transparency", sub: "Clear Process", icon: <VisibilityIcon size={28} /> },
  { title: "Customer First", sub: "Your Needs First", icon: <FavoriteIcon size={28} /> },
];

export function MissionValues() {
  return (
    <section id="mission" className="mx-auto grid max-w-[1160px] scroll-mt-24 grid-cols-1 items-center gap-8 px-5 py-8 lg:grid-cols-[300px_1fr_320px] lg:py-10">
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card">
        <Image src="/images/faisal-mosque.webp" alt="Faisal Mosque, Islamabad, at sunset" fill sizes="(min-width: 1024px) 300px, 100vw" className="object-cover" />
      </div>
      <div>
        <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-brand">
          <FlagIcon size={26} /> Our Mission
        </h2>
        <p className="mt-2 font-heading text-[28px] leading-tight font-extrabold tracking-[-0.01em] text-navy sm:text-[32px]">Making Legal Help Simple for Everyone</p>
        <p className="mt-3 text-[15px] leading-7 text-body">
          We aim to provide easy, secure and reliable access to verified legal professionals, helping every Pakistani get the right legal support — without confusion or high costs.
        </p>
      </div>
      <div className="lg:border-l lg:border-line lg:pl-8">
        <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-navy">
          <WorkspacePremiumIcon size={26} className="text-brand" /> Our Values
        </h2>
        <ul className="mt-3 grid grid-cols-2 gap-3">
          {VALUES.map((v) => (
            <li key={v.title} className="flex flex-col items-center rounded-2xl border border-line bg-band px-2 py-4 text-center shadow-soft">
              <span className="text-brand">{v.icon}</span>
              <span className="mt-1.5 font-heading text-sm font-bold text-ink">{v.title}</span>
              <span className="text-xs text-muted">{v.sub}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const REASONS = [
  { title: "Verified Advocates", text: "Bar Council checked professionals across Pakistan", icon: <GavelIcon size={40} /> },
  { title: "Simple & Fast", text: "Find legal help in just a few clicks", icon: <BoltIcon size={40} /> },
  { title: "Secure Platform", text: "Your data and payments are fully protected", icon: <LockIcon size={40} /> },
  { title: "Nationwide Coverage", text: "Legal support in all major cities", icon: <PublicIcon size={40} /> },
];

export function AboutWhyChoose() {
  return (
    <section className="mx-auto max-w-[1160px] px-5 py-8 lg:py-10">
      <SectionHeading title="Why Choose WakeelConnect?" subtitle="Because your legal matters deserve the best." />
      <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {REASONS.map((r) => (
          <li key={r.title} className="flex flex-col items-center rounded-2xl border border-line bg-white p-6 text-center shadow-soft transition-shadow hover:shadow-card">
            <span className="text-brand">{r.icon}</span>
            <h3 className="mt-3 font-heading text-lg font-bold text-ink">{r.title}</h3>
            <p className="mt-1 text-sm leading-6 text-body">{r.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

// Live figures from GET /stats. They stream in behind a placeholder; if the API fails they show "—" rather than
// invented numbers.
function ImpactFigures({ stats, state }: { stats?: PublicStats; state?: "loading" | "error" }) {
  const n = (v: number | undefined) => (v === undefined ? (state === "loading" ? "…" : "—") : v.toLocaleString("en-PK"));
  const figures = [
    { value: n(stats?.clientsServed), label: "Clients Served", icon: <GroupsIcon size={30} /> },
    { value: n(stats?.verifiedLawyers), label: "Verified Lawyers", icon: <BalanceIcon size={30} /> },
    { value: stats ? (stats.averageRating ? `${stats.averageRating.toFixed(1)}/5` : "New") : n(undefined), label: "Customer Rating", icon: <StarIcon size={30} /> },
    { value: n(stats?.citiesCovered), label: stats?.citiesCovered === 1 ? "City Covered" : "Cities Covered", icon: <LocationOnIcon size={30} /> },
  ];
  return (
    <dl aria-busy={state === "loading"} className="mt-6 grid grid-cols-2 gap-y-6 sm:grid-cols-4">
      {figures.map((s, i) => (
        <div key={s.label} className={`flex flex-col items-center px-2 text-center ${i > 0 ? "sm:border-l sm:border-line" : ""}`}>
          <span className="text-brand">{s.icon}</span>
          <dt className="order-last text-sm text-body">{s.label}</dt>
          <dd className={`mt-1 font-heading text-2xl font-extrabold text-brand-deep sm:text-[28px] ${state === "loading" ? "animate-pulse" : ""}`}>{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

async function LiveImpactFigures() {
  let stats: PublicStats;
  try {
    stats = await getPublicStats();
  } catch (e) {
    if (!(e instanceof ApiError)) throw e;
    return <ImpactFigures state="error" />;
  }
  return <ImpactFigures stats={stats} />;
}

export function Impact() {
  return (
    <section className="mx-auto max-w-[1160px] px-5 py-4">
      <div className="relative grid items-center gap-6 overflow-hidden rounded-3xl bg-linear-to-r from-mint to-band p-6 sm:p-8 xl:grid-cols-[1fr_260px]">
        <Image src="/images/skyline-right.webp" alt="" width={507} height={321} className="pointer-events-none absolute right-0 bottom-0 hidden h-[100px] w-auto opacity-60 xl:block" />
        <div className="relative">
          <div className="flex items-start gap-3">
            <BarChartIcon size={36} className="shrink-0 text-brand" />
            <div>
              <h2 className="font-heading text-2xl font-extrabold text-navy">Our Impact</h2>
              <p className="text-[15px] text-body">Building a more informed and legally secure Pakistan.</p>
            </div>
          </div>
          <Suspense fallback={<ImpactFigures state="loading" />}>
            <LiveImpactFigures />
          </Suspense>
        </div>
        <p className="relative -rotate-3 text-center font-heading text-2xl font-bold text-brand-deep italic xl:mb-14">Together for a Fairer Pakistan</p>
      </div>
    </section>
  );
}

// Same clients and quotes as the homepage testimonials (src/components/sections.tsx).
const TESTIMONIALS = [
  { quote: "WakeelConnect made it so easy to find a lawyer. The process was simple and the advocate was professional.", name: "Zainab Ali", city: "Lahore", photo: "/images/client-1.jpg" },
  { quote: "Excellent platform! Got the right legal advice on my property issue. Highly recommended.", name: "Hassan Raza", city: "Karachi", photo: "/images/client-2.jpg" },
  { quote: "Very helpful and trustworthy. I got clear guidance on my legal matter.", name: "Ayesha Khan", city: "Islamabad", photo: "/images/client-3.jpg" },
];

export function AboutTestimonials() {
  return (
    <section className="mx-auto max-w-[1160px] px-5 py-8 lg:py-10">
      <SectionHeading title="What Our Clients Say" subtitle="Real stories. Real satisfaction." />
      <ul className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
        {TESTIMONIALS.map((t) => (
          <li key={t.name} className="flex flex-col justify-between gap-5 rounded-2xl border border-line bg-white p-5 shadow-soft">
            <blockquote className="flex gap-2.5 text-[15px] leading-6 text-body">
              <FormatQuoteIcon size={26} className="shrink-0 rotate-180 text-brand" />
              <p>&ldquo;{t.quote}&rdquo;</p>
            </blockquote>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              <span className="flex items-center gap-3">
                <Image src={t.photo} alt="" width={88} height={88} sizes="44px" className="size-11 rounded-full object-cover" />
                <span>
                  <span className="block font-heading text-sm font-bold text-ink">{t.name}</span>
                  <span className="block text-[13px] text-muted">{t.city}</span>
                </span>
              </span>
              <span className="flex text-gold" role="img" aria-label="Rated 5 out of 5">
                {[0, 1, 2, 3, 4].map((i) => (
                  <StarIcon key={i} size={16} />
                ))}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
