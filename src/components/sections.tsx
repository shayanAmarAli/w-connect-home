import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { searchLawyers } from "@/lib/api/public";
import type { LawyerView } from "@/lib/api/types";
import {
  AccountBalanceIcon,
  ArrowCircleRightIcon,
  ArrowForwardIcon,
  BalanceIcon,
  BoltIcon,
  CalendarMonthIcon,
  ExpandMoreIcon,
  FormatQuoteIcon,
  GroupsIcon,
  HeadsetMicIcon,
  HomeIcon,
  LockIcon,
  MoreHorizIcon,
  PlagiarismIcon,
  SearchIcon,
  StarIcon,
  TaskAltIcon,
  VerifiedUserIcon,
  WorkIcon,
} from "./icons";
import { Carousel } from "./site/lawyers/carousel";
import { LawyerTile } from "./site/lawyers/lawyer-card";
import { apiErrorDetail, LoadError } from "./site/lawyers/load-error";

// Homepage sections, in mockup order. Sizes are the mockup measured at a 1280px desktop width.

function SectionHeading({ title, sub, id }: { title: string; sub: string; id?: string }) {
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <div className="flex items-center gap-5 sm:gap-8">
        <span aria-hidden className="hidden h-0.5 w-16 rounded-full bg-brand sm:block sm:w-24" />
        <h2 id={id} className="font-heading text-2xl font-extrabold tracking-[-0.01em] text-navy sm:text-[30px] sm:leading-9">{title}</h2>
        <span aria-hidden className="hidden h-0.5 w-16 rounded-full bg-brand sm:block sm:w-24" />
      </div>
      <p className="text-base font-medium text-body">{sub}</p>
    </div>
  );
}

// Each tile searches Find a Lawyer by the closest specialization name in the API's lookups (exact names: the API matches
// them exactly). Inheritance has no specialization of its own; it is handled by property lawyers.
const CATEGORIES = [
  { title: "Property Issues", sub: "Land & Property Disputes", specialization: "Property & Real Estate", icon: <HomeIcon size={36} /> },
  { title: "Family Matters", sub: "Divorce, Khula, Child Custody", specialization: "Family Law", icon: <GroupsIcon size={38} /> },
  { title: "Inheritance", sub: "Property Distribution & Succession", specialization: "Property & Real Estate", icon: <PlagiarismIcon size={36} /> },
  { title: "Business Matters", sub: "Agreements & Business Disputes", specialization: "Corporate & Commercial Law", icon: <WorkIcon size={36} /> },
  { title: "Criminal Matters", sub: "FIR, Bail & Defence", specialization: "Criminal Law", icon: <BalanceIcon size={38} /> },
  { title: "Tax & FBR", sub: "Tax Notices & Tax Disputes", specialization: "Tax Law", icon: <Image src="/images/tax-icon.png" alt="" width={56} height={56} sizes="56px" className="size-14 rounded-full" /> },
  { title: "Civil Matters", sub: "Contracts & Claims", specialization: "Civil Law", icon: <AccountBalanceIcon size={36} /> },
  { title: "More Categories", sub: "Explore More Legal Services", icon: <MoreHorizIcon size={36} /> },
];

export function Categories() {
  return (
    <section aria-labelledby="categories-title" className="relative -mt-6 overflow-hidden rounded-t-[48px] bg-white pt-10 pb-12 sm:rounded-t-[50%_48px] lg:pt-12 lg:pb-14">
      <div className="relative mx-auto max-w-[1160px] px-5">
        <SectionHeading id="categories-title" title="Popular Legal Problems" sub="Choose the category that matches your issue" />
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:mt-8 xl:grid-cols-4">
          {CATEGORIES.map((c) => (
            <li key={c.title}>
              <Link
                href={c.specialization ? `/find-a-lawyer?${new URLSearchParams({ specialization: c.specialization })}` : "/find-a-lawyer"}
                className="group flex h-full min-h-[88px] items-center gap-3 rounded-2xl border border-line bg-[#fcfcfc] p-2 pr-3.5 shadow-soft transition-shadow hover:shadow-card">
                <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-mint text-brand">{c.icon}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-heading text-[15px] font-bold text-ink xl:whitespace-nowrap">{c.title}</span>
                  <span className="mt-0.5 block text-[13px] leading-[18px] text-body">{c.sub}</span>
                </span>
                <ArrowCircleRightIcon size={24} className="shrink-0 text-brand transition-transform group-hover:translate-x-0.5" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex justify-center lg:mt-8">
          <Link href="/find-a-lawyer" className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-2.5 font-heading text-sm font-bold text-white shadow-soft hover:bg-brand-deep">
            View All Categories <ArrowForwardIcon size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  { n: 1, title: "Tell us what you need", text: "Search by your legal issue and the city.", icon: <SearchIcon size={34} /> },
  { n: 2, title: "Choose a lawyer", text: "Review profiles, experience and fees.", icon: <GroupsIcon size={36} /> },
  { n: 3, title: "Book a consultation", text: "Pick a time and get expert advice.", icon: <CalendarMonthIcon size={32} /> },
];

export function HowItWorks() {
  return (
    <section aria-labelledby="how-it-works" className="relative pb-8 lg:pb-10">
      {/* Mint band behind the heading that fades back to white under the subtitle, with the skyline halves either side of
          the heading (from 1280px, where they clear the heading's side lines). Every edge fades, so no line shows. */}
      <div className="relative bg-linear-to-b from-white via-mint via-75% to-white pt-8 pb-5 lg:pt-10 lg:pb-6">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto hidden max-w-[1440px] xl:block">
          <Image src="/images/skyline-left.webp" alt="" width={574} height={321} className="absolute bottom-0 left-0 h-[160px] w-auto opacity-80 [mask-image:linear-gradient(to_right,black_50%,transparent),linear-gradient(to_bottom,transparent,black_40%,black_82%,transparent)] [mask-composite:intersect]" />
          <Image src="/images/skyline-right.webp" alt="" width={507} height={321} className="absolute right-0 bottom-0 h-[160px] w-auto opacity-80 [mask-image:linear-gradient(to_left,black_50%,transparent),linear-gradient(to_bottom,transparent,black_40%,black_82%,transparent)] [mask-composite:intersect]" />
        </div>
        <div className="relative mx-auto max-w-[1160px] px-5">
          <SectionHeading id="how-it-works" title="How WakeelConnect Works?" sub="Get legal help in just 3 simple steps." />
        </div>
      </div>
      <div className="mx-auto max-w-[1160px] px-5">
        {/* Same card language as the rest of the page: white bordered cards, round mint icon, carousel-style arrow chips. */}
        <ol className="mt-5 grid gap-4 md:grid-cols-3 lg:mt-6 lg:gap-6">
          {STEPS.map((s, i) => (
            <li key={s.n} className="relative flex flex-col rounded-2xl border border-line bg-white p-6 shadow-soft transition-shadow hover:shadow-card">
              <div className="flex items-start justify-between">
                <span className="flex size-16 items-center justify-center rounded-full bg-mint text-brand">{s.icon}</span>
                <span aria-hidden className="font-heading text-[44px] leading-none font-extrabold text-mint-strong">{String(s.n).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-5 font-heading text-lg font-bold text-ink">
                <span className="sr-only">Step {s.n}: </span>
                {s.title}
              </h3>
              <p className="mt-1.5 text-sm leading-6 text-body">{s.text}</p>
              {i < STEPS.length - 1 && (
                <span aria-hidden className="absolute top-1/2 -right-[22px] z-10 hidden size-9 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-brand shadow-soft lg:flex">
                  <ArrowForwardIcon size={18} />
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// Up to eight live lawyers: the API's recommended order, with featured lawyers moved to the front.
async function FeaturedAdvocateList() {
  let lawyers: LawyerView[];
  try {
    lawyers = (await searchLawyers({ sort: "recommended", size: 12 })).items;
  } catch (e) {
    return (
      <div className="mt-6 lg:mt-8">
        <LoadError compact title="We couldn't load advocates" detail={apiErrorDetail(e)} retryHref="/#advocates-title" />
      </div>
    );
  }
  if (!lawyers.length) {
    return <p className="mt-6 rounded-2xl border border-line bg-band px-6 py-10 text-center text-[15px] text-body lg:mt-8">Verified advocates will appear here soon.</p>;
  }
  // toSorted is stable, so each group keeps the API's order.
  const shown = lawyers.toSorted((a, b) => Number(b.featured) - Number(a.featured)).slice(0, 8);
  return (
    <Carousel label="advocates">
      {shown.map((l) => (
        <LawyerTile key={l.id} lawyer={l} />
      ))}
    </Carousel>
  );
}

function FeaturedAdvocatesSkeleton() {
  return (
    <ul aria-hidden className="mt-6 flex gap-4 overflow-hidden py-1 lg:mt-8">
      {[0, 1, 2, 3].map((i) => (
        <li key={i} className="w-[260px] shrink-0 overflow-hidden rounded-2xl border border-line bg-white shadow-soft xl:w-[calc((100%-48px)/4)]">
          <span className="block h-[230px] animate-pulse bg-mint" />
          <span className="flex flex-col gap-2 p-4">
            <span className="h-5 w-36 animate-pulse rounded bg-line/70" />
            <span className="h-4 w-28 animate-pulse rounded bg-line/70" />
            <span className="h-4 w-40 animate-pulse rounded bg-line/70" />
          </span>
        </li>
      ))}
    </ul>
  );
}

export function FeaturedAdvocates() {
  return (
    <section aria-labelledby="advocates-title" className="relative overflow-hidden bg-white py-8 lg:py-10">
      <div aria-hidden className="pointer-events-none absolute -top-24 -right-40 h-[520px] w-[480px] rounded-full bg-linear-to-bl from-[#c4e0cf] from-10% via-mint via-55% to-transparent blur-md [mask-image:linear-gradient(to_bottom,transparent_18%,black_45%,black_75%,transparent)]" />
      <div className="relative mx-auto max-w-[1160px] px-5">
        <SectionHeading id="advocates-title" title="Featured Verified Advocates" sub="Trusted professionals, ready to help you" />
        <Suspense fallback={<FeaturedAdvocatesSkeleton />}>
          <FeaturedAdvocateList />
        </Suspense>
      </div>
    </section>
  );
}

const REASONS = [
  { title: "Verified Advocates", sub: "Trusted & Background Checked", icon: <VerifiedUserIcon size={26} /> },
  { title: "Transparent Fees", sub: "No Hidden Charges", icon: <BoltIcon size={26} /> },
  { title: "Secure Platform", sub: "Your Data is Safe", icon: <LockIcon size={26} /> },
  { title: "24/7 Support", sub: "Always Here to Help", icon: <HeadsetMicIcon size={26} /> },
];

export function WhyChoose() {
  return (
    <section aria-labelledby="why-title" className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-[1160px] items-center gap-8 px-5 py-8 lg:py-10 xl:grid-cols-[1fr_742px]">
        <div className="flex flex-col items-start gap-1">
          <h2 id="why-title" className="font-heading text-2xl font-extrabold tracking-[-0.01em] text-brand-deep sm:text-[25px] xl:whitespace-nowrap">Why Choose WakeelConnect?</h2>
          <p className="text-[15px] text-body">Your trusted legal partner in Pakistan</p>
          <Link href="/about" className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-2.5 font-heading text-sm font-bold text-white hover:bg-brand-deep">
            Learn More <ArrowForwardIcon size={18} />
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-y-6 rounded-3xl bg-band px-4 py-6 sm:grid-cols-4">
          {REASONS.map((r, i) => (
            <li key={r.title} className={`flex flex-col items-center px-2 text-center ${i > 0 ? "sm:border-l sm:border-line" : ""}`}>
              <span className="flex size-12 items-center justify-center rounded-full bg-mint text-brand">{r.icon}</span>
              <span className="mt-2.5 font-heading text-[15px] font-bold text-ink">{r.title}</span>
              <span className="mt-0.5 text-[13px] leading-[18px] text-muted">{r.sub}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const CHECKS = ["Identity Verification", "Professional Credentials", "Client Reviews", "Regulatory Compliance"];

export function Verification() {
  return (
    <section aria-labelledby="verification-title" className="bg-white py-8 lg:py-10">
      <div className="mx-auto max-w-[1160px] px-5">
        <div className="relative grid items-center gap-10 overflow-hidden rounded-3xl bg-band p-6 sm:p-8 lg:grid-cols-[260px_1fr] xl:grid-cols-[260px_1fr_300px] xl:gap-12">
          <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-mint" />
          <Image src="/images/verification.webp" alt="" width={622} height={595} sizes="(min-width: 1024px) 460px, 240px" className="relative mx-auto h-auto w-[240px] lg:w-full" />
          <div className="relative flex flex-col items-start">
            <h2 id="verification-title" className="font-heading text-2xl font-extrabold tracking-[-0.01em] text-navy sm:text-[25px]">Advocate Verification Process</h2>
            <p className="mt-1 text-[15px] text-body">Your trust is our priority</p>
            <p className="mt-3 max-w-[460px] text-[15px] leading-6 text-body">Every lawyer on WakeelConnect goes through a strict verification process for your peace of mind.</p>
            <Link href="/about" className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-2.5 font-heading text-sm font-bold text-white shadow-soft hover:bg-brand-deep">
              Learn More <ArrowForwardIcon size={18} />
            </Link>
          </div>
          <ul className="relative grid gap-3 sm:grid-cols-2 lg:col-span-2 xl:col-span-1 xl:grid-cols-1">
            {CHECKS.map((c) => (
              <li key={c} className="flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 shadow-soft">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-mint text-brand">
                  <TaskAltIcon size={18} />
                </span>
                <span className="font-heading text-sm font-semibold text-ink">{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const TESTIMONIALS = [
  { quote: "WakeelConnect made it so easy to find a lawyer. The process was simple and the advocate was professional.", name: "Zainab Ali", city: "Lahore", photo: "/images/client-1.jpg" },
  { quote: "Excellent platform! Got the right legal advice on my property issue. Highly recommended.", name: "Hassan Raza", city: "Karachi", photo: "/images/client-2.jpg" },
  { quote: "Very helpful and trustworthy. I got clear guidance on my legal matter.", name: "Ayesha Khan", city: "Islamabad", photo: "/images/client-3.jpg" },
];

// The mockup shows only the questions; answers restate what the page itself says. Replace with approved copy.
const FAQS = [
  { q: "How do I find a lawyer on WakeelConnect?", a: "Search by your legal issue and city, review advocates' profiles, experience and fees, then book a consultation." },
  { q: "Is the platform safe and secure?", a: "Yes. Every advocate goes through identity, credential and regulatory checks, and your data is kept secure." },
  { q: "What are the consultation charges?", a: "Each advocate's fee is shown upfront on their profile, with no hidden charges." },
  { q: "Can I get legal help in my city?", a: "Advocates are listed by city, including Lahore, Karachi, Islamabad and Rawalpindi. Choose your city in the search to see who is available." },
];

function Stars() {
  return (
    <span className="flex text-gold" role="img" aria-label="Rated 5 out of 5">
      {[0, 1, 2, 3, 4].map((i) => (
        <StarIcon key={i} size={16} />
      ))}
    </span>
  );
}

export function TestimonialsFaq() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1160px] px-5 py-8 lg:py-10">
        <div aria-labelledby="clients-title">
          <h2 id="clients-title" className="font-heading text-2xl font-extrabold tracking-[-0.01em] text-navy sm:text-[25px]">What Our Clients Say</h2>
          <p className="mt-1 text-base text-body">Real stories. Real satisfaction.</p>
          <ul className="mt-6 grid gap-5 md:grid-cols-3">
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
                  <Stars />
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div aria-labelledby="faq-title" className="mt-10 grid gap-6 rounded-3xl bg-band p-6 sm:p-8 lg:mt-12 lg:grid-cols-[300px_1fr] lg:gap-10">
          <div className="flex flex-col items-start">
            <h2 id="faq-title" className="font-heading text-2xl font-extrabold tracking-[-0.01em] text-navy sm:text-[25px]">Frequently Asked Questions</h2>
            <p className="mt-1 text-base text-body">Find quick answers to common questions.</p>
            <Link href="/faqs" className="mt-4 inline-flex items-center gap-1.5 py-1 font-heading text-sm font-bold text-brand">
              View More FAQs <ArrowForwardIcon size={16} />
            </Link>
          </div>
          <div className="flex flex-col gap-2.5">
            {FAQS.map((f) => (
              <details key={f.q} className="group rounded-xl border border-line bg-white">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 font-heading text-[15px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ExpandMoreIcon size={22} className="shrink-0 text-brand transition-transform group-open:rotate-180" />
                </summary>
                <p className="px-4 pb-4 text-sm leading-6 text-body">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function CtaBanner() {
  return (
    <section className="bg-white px-5 pt-2 pb-12">
      <div className="relative mx-auto flex max-w-[1240px] flex-col items-start gap-5 overflow-hidden rounded-[40px] bg-linear-to-r from-cta-light to-cta px-8 py-7 sm:flex-row sm:items-center sm:px-14 lg:py-8">
        <span aria-hidden className="pointer-events-none absolute inset-y-0 right-0 hidden w-[440px] [mask-image:linear-gradient(to_right,transparent,black_40%)] lg:block">
          <Image src="/images/cta-court.webp" alt="" fill sizes="440px" className="object-cover object-[60%_62%]" />
        </span>
        <BalanceIcon size={52} className="relative shrink-0 text-white" />
        <div className="relative flex-1">
          <h2 className="font-heading text-2xl font-extrabold text-white sm:text-[28px]">Get Expert Legal Help Today</h2>
          <p className="text-[15px] text-white/90">Post a brief and connect with trusted lawyers in Pakistan.</p>
        </div>
        <Link href="/post-a-brief" className="relative inline-flex items-center gap-2 rounded-full bg-white px-8 py-3 font-heading text-base font-bold whitespace-nowrap text-brand hover:bg-mint lg:mr-[260px]">
          Post a Brief <ArrowForwardIcon size={20} />
        </Link>
      </div>
    </section>
  );
}
