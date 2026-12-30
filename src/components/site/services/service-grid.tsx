import Link from "next/link";
import { Suspense } from "react";
import { ApiError } from "@/lib/api/http";
import { getPlatformServices } from "@/lib/api/public";
import { ArrowForwardIcon, BalanceIcon, CalendarMonthIcon } from "../../icons";
import { SectionHeading } from "../ui";
import { LoadError, settle } from "./load-error";

// The Our Legal Services (05) catalogue, from the backend. Every service has a fixed fee (`custom` only marks a service the
// desk added, not a quoted price), so cards show the price as is.

export const formatPKR = (n: number) => `PKR ${n.toLocaleString("en-PK")}`;

export function ServiceGrid() {
  return (
    <section aria-labelledby="services-title" className="mx-auto max-w-[1160px] px-5 py-10 lg:py-12">
      <div id="services-title">
        <SectionHeading title="Explore Our Legal Services" subtitle="Choose the service you need and get expert help." />
      </div>
      <Suspense fallback={<CardsSkeleton />}>
        <ServiceCards />
      </Suspense>
    </section>
  );
}

const GRID = "mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4";

async function ServiceCards() {
  const services = await settle(getPlatformServices());
  if (services instanceof ApiError) {
    return (
      <div className="mt-8">
        <LoadError title="We couldn't load our services" error={services} retryHref="/services" />
      </div>
    );
  }
  if (services.length === 0) {
    return <p className="mt-8 rounded-3xl bg-band px-6 py-12 text-center text-sm text-body">No services are available to order right now. Please check back soon.</p>;
  }

  return (
    <ul className={GRID}>
      {services.map((s) => (
        <li key={s.id} className="flex flex-col rounded-2xl border border-line bg-white p-5 shadow-soft transition-shadow hover:shadow-card">
          <div className="flex items-start gap-3">
            <span aria-hidden className="flex size-14 shrink-0 items-center justify-center rounded-full bg-mint text-[28px] text-brand">
              {s.emoji || <BalanceIcon size={30} />}
            </span>
            <div className="min-w-0">
              <h3 className="font-heading text-[15px] font-bold text-ink">{s.name}</h3>
              <p className="mt-1 line-clamp-4 text-[13px] leading-[18px] text-body">{s.blurb}</p>
            </div>
          </div>
          <p className="mt-4 flex items-center gap-1.5 text-xs text-body">
            <CalendarMonthIcon size={16} className="text-brand" /> {s.timeline}
          </p>
          <div className="mt-auto flex items-center justify-between gap-2 pt-3">
            <span className="font-heading text-sm font-bold text-ink">{formatPKR(s.pricePkr)}</span>
            <Link href={`/services/${s.slug}`} className="inline-flex items-center gap-1 font-heading text-[13px] font-bold text-brand hover:text-brand-deep">
              Learn More <ArrowForwardIcon size={16} />
              <span className="sr-only">about {s.name}</span>
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}

function CardsSkeleton() {
  return (
    <ul aria-busy className={GRID}>
      <li className="sr-only">Loading services…</li>
      {[0, 1, 2, 3].map((i) => (
        <li key={i} aria-hidden className="h-[200px] animate-pulse rounded-2xl border border-line bg-band" />
      ))}
    </ul>
  );
}
