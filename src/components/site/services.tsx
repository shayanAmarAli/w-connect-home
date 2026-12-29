import Image from "next/image";
import Link from "next/link";
import { formatPKR } from "@/lib/lawyers";
import { SERVICES } from "@/lib/services";
import { ArrowForwardIcon, HeadsetMicIcon, LockIcon, PaidIcon, VerifiedUserIcon } from "../icons";
import { SectionHeading } from "./ui";

// Parts of Our Legal Services (05), also used by Post a Brief (04) and How It Works (07).

// White strip of three features under a hero's intro (04, 05).
export function TrustStrip({ items }: { items: { title: string; sub: string; icon: React.ReactNode }[] }) {
  return (
    <ul className="mt-6 grid max-w-[560px] grid-cols-1 gap-3 rounded-3xl bg-white p-4 shadow-card sm:grid-cols-3 sm:gap-0 sm:rounded-full sm:px-6 sm:py-3">
      {items.map((it, i) => (
        <li key={it.title} className={`flex items-center gap-2.5 sm:px-3 ${i > 0 ? "sm:border-l sm:border-line" : ""}`}>
          <span className="shrink-0 text-brand">{it.icon}</span>
          <span className="min-w-0">
            <span className="block font-heading text-[13px] font-bold text-ink">{it.title}</span>
            <span className="block text-xs text-body">{it.sub}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function ServiceGrid() {
  return (
    <section aria-labelledby="services-title" className="mx-auto max-w-[1160px] px-5 py-10 lg:py-12">
      <div id="services-title">
        <SectionHeading title="Explore Our Legal Services" subtitle="Choose the service you need and get expert help." />
      </div>
      <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.filter((s) => s.inCatalogue).map((s) => (
          <li key={s.slug} className="flex flex-col rounded-2xl border border-line bg-white p-5 shadow-soft transition-shadow hover:shadow-card">
            <div className="flex items-start gap-3">
              <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-mint text-brand">
                <s.icon size={30} />
              </span>
              <div className="min-w-0">
                <h3 className="font-heading text-[15px] font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-[13px] leading-[18px] text-body">{s.short}</p>
              </div>
            </div>
            <div className="mt-auto flex items-center justify-between gap-2 pt-4">
              <span className="text-xs text-muted">
                From <span className="font-semibold text-ink">{formatPKR(s.fee)}</span>
              </span>
              <Link href={`/services/${s.slug}`} className="inline-flex items-center gap-1 font-heading text-[13px] font-bold text-brand hover:text-brand-deep">
                Learn More <ArrowForwardIcon size={16} />
                <span className="sr-only">about {s.title}</span>
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

const REASONS = [
  { title: "Verified Advocates", sub: "Bar Council Checked", icon: <VerifiedUserIcon size={26} /> },
  { title: "Transparent Fees", sub: "No Hidden Charges", icon: <PaidIcon size={26} /> },
  { title: "Secure & Confidential", sub: "Your Data is Safe", icon: <LockIcon size={26} /> },
  { title: "24/7 Support", sub: "Always Here to Help", icon: <HeadsetMicIcon size={26} /> },
];

// "Why Choose WakeelConnect?" mint band (05, 07).
export function WhyChooseStrip() {
  return (
    <section aria-labelledby="why-title" className="bg-linear-to-b from-white via-band to-white py-10">
      <div className="mx-auto max-w-[1160px] px-5">
        <div id="why-title">
          <SectionHeading title="Why Choose WakeelConnect?" subtitle="Your trusted legal partner in Pakistan." />
        </div>
        <ul className="mt-6 grid grid-cols-1 gap-y-6 rounded-3xl bg-mint/60 px-4 py-6 min-[400px]:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((r, i) => (
            <li key={r.title} className={`flex flex-col items-center px-2 text-center ${i > 0 ? "lg:border-l lg:border-brand/20" : ""}`}>
              <span className="text-brand">{r.icon}</span>
              <span className="mt-2 font-heading text-[15px] font-bold text-ink">{r.title}</span>
              <span className="mt-0.5 text-[13px] text-body">{r.sub}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// "Need Legal Help Today?" promo banner (05).
export function LegalHelpBanner() {
  return (
    <section className="mx-auto max-w-[1160px] px-5 pb-12">
      <div className="relative grid overflow-hidden rounded-3xl bg-linear-to-r from-band to-mint md:grid-cols-[35%_1fr]">
        <div className="relative h-[180px] md:h-auto">
          <Image src="/images/banner.webp" alt="" fill sizes="(min-width: 768px) 400px, 100vw" className="object-cover md:[mask-image:linear-gradient(to_right,black_60%,transparent)]" />
        </div>
        <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 className="font-heading text-2xl font-extrabold text-navy">Need Legal Help Today?</h2>
            <p className="mt-1 text-[15px] text-body">Our team is ready to assist you with any legal matter.</p>
            <Link href="/contact" className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-2.5 font-heading text-[15px] font-bold text-white hover:bg-brand-deep">
              Contact Us <ArrowForwardIcon size={18} />
            </Link>
          </div>
          <p aria-hidden className="font-heading text-2xl font-bold text-brand italic -rotate-6 sm:text-3xl">
            Legal Help.
            <br />
            Made Easy.
          </p>
        </div>
      </div>
    </section>
  );
}
