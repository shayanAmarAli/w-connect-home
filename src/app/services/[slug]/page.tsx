import { notFound } from "next/navigation";
import { cache, Suspense } from "react";
import { ArrowForwardIcon, BalanceIcon, CalendarMonthIcon, CheckCircleIcon, InfoIcon, PaymentsIcon } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { LoadError, settle } from "@/components/site/services/load-error";
import { OrderForm } from "@/components/site/services/order-form";
import { formatPKR } from "@/components/site/services/service-grid";
import { PageHero } from "@/components/site/ui";
import { ApiError } from "@/lib/api/http";
import { getPlatformService } from "@/lib/api/public";

// One request reads the service for both the metadata and the page.
const loadService = cache(getPlatformService);

export async function generateMetadata({ params }: PageProps<"/services/[slug]">) {
  const service = await loadService((await params).slug).catch(() => null);
  return service ? { title: `${service.name} — WakeelConnect`, description: service.blurb } : {};
}

// The same three steps for every service: the desk calls to confirm the scope, then delivers within the timeline.
const STEPS = [
  { title: "Place your order", text: "Tell us what you need and how to reach you. No payment is taken online." },
  { title: "We call to confirm", text: "Our service desk calls you to confirm the scope and the documents we need." },
  { title: "Delivered on time", text: "Our panel completes the work within the stated delivery time." },
];

// Screen 06 (Agreement Drafting), applied to every service. The slug is only known per request, so the content streams
// in behind Suspense.
export default function ServicePage({ params }: PageProps<"/services/[slug]">) {
  return (
    <>
      <SiteHeader active="services" />
      <main>
        <Suspense fallback={<ServiceSkeleton />}>
          {params.then(({ slug }) => (
            <ServiceDetail slug={slug} />
          ))}
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}

async function ServiceDetail({ slug }: { slug: string }) {
  const s = await settle(loadService(slug));
  if (s instanceof ApiError) {
    return (
      <div className="mx-auto max-w-[1160px] px-5 py-12">
        <LoadError title="We couldn't load this service" error={s} retryHref={`/services/${encodeURIComponent(slug)}`} />
      </div>
    );
  }
  if (!s) notFound();

  const chips = [
    { value: formatPKR(s.pricePkr), label: "Service Fee", icon: <PaymentsIcon size={24} /> },
    { value: s.timeline, label: "Delivery Time", icon: <CalendarMonthIcon size={24} /> },
  ];

  return (
    <>
      <PageHero title={s.name} intro={s.blurb} image="/images/heroes/service.webp" crumbs={[{ label: "Our Services", href: "/services" }, { label: s.name }]}>
        <ul className="mt-5 grid max-w-[360px] grid-cols-1 gap-2 rounded-2xl bg-mint/70 p-3 sm:grid-cols-2">
          {chips.map((c) => (
            <li key={c.label} className="flex items-center gap-2 px-1">
              <span className="shrink-0 text-brand">{c.icon}</span>
              <span>
                <span className="block font-heading text-[13px] font-bold text-ink">{c.value}</span>
                <span className="block text-xs text-body">{c.label}</span>
              </span>
            </li>
          ))}
        </ul>
      </PageHero>

      <div className="mx-auto grid max-w-[1160px] items-start gap-6 px-5 pt-4 pb-12 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0 divide-y divide-line rounded-3xl border border-line bg-white px-5 shadow-soft sm:px-7">
          <section aria-labelledby="included" className="py-6">
            <h2 id="included" className="border-l-4 border-brand pl-3 font-heading text-xl font-bold text-navy">What&apos;s Included</h2>
            {s.includes.length > 0 ? (
              <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {s.includes.map((item) => (
                  <li key={item} className="flex gap-2 text-sm text-body">
                    <CheckCircleIcon size={20} className="shrink-0 text-brand" /> {item}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-body">Our desk will confirm exactly what is included when they call you.</p>
            )}
          </section>

          <section aria-labelledby="how" className="py-6">
            <h2 id="how" className="border-l-4 border-brand pl-3 font-heading text-xl font-bold text-navy">How the Service Works</h2>
            <ol className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-6">
              {STEPS.map((st, i) => (
                <li key={st.title} className="relative flex gap-3 rounded-2xl bg-band p-4">
                  <span aria-hidden className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand font-heading text-sm font-bold text-white">{i + 1}</span>
                  <span>
                    <span className="block font-heading text-sm font-bold text-ink">
                      <span className="sr-only">Step {i + 1}: </span>
                      {st.title}
                    </span>
                    <span className="mt-1 block text-[13px] leading-5 text-body">{st.text}</span>
                  </span>
                  {i < STEPS.length - 1 && <ArrowForwardIcon size={18} className="absolute top-1/2 -right-5 hidden -translate-y-1/2 text-brand md:block" />}
                </li>
              ))}
            </ol>
          </section>
        </div>

        <aside aria-labelledby="order" className="overflow-hidden rounded-3xl border border-line bg-white shadow-card lg:sticky lg:top-6">
          <h2 id="order" className="flex items-center gap-3 bg-brand px-6 py-4 font-heading text-lg font-bold text-white">
            <BalanceIcon size={26} /> Order This Service
          </h2>
          <div className="p-6">
            <p className="text-center font-heading text-[34px] font-extrabold text-brand-deep">{formatPKR(s.pricePkr)}</p>
            <dl className="mt-4 divide-y divide-line border-y border-line text-sm">
              <div className="flex items-center justify-between gap-3 py-3">
                <dt className="flex items-center gap-2 text-body">
                  <CalendarMonthIcon size={20} className="text-brand" /> Delivery Time
                </dt>
                <dd className="font-semibold text-ink">{s.timeline}</dd>
              </div>
            </dl>
            <OrderForm serviceId={s.id} />
            <p className="mt-4 flex gap-2 rounded-2xl bg-mint p-4 text-[13px] leading-5 text-body">
              <InfoIcon size={20} className="shrink-0 text-brand" />
              Please confirm any court fee, stamp paper, government duty or third-party charges with our desk before work begins.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}

function ServiceSkeleton() {
  return (
    <div aria-busy className="mx-auto grid max-w-[1160px] gap-6 px-5 py-10 lg:grid-cols-[1fr_340px]">
      <p className="sr-only">Loading service…</p>
      <div aria-hidden className="flex flex-col gap-4">
        <div className="h-4 w-48 animate-pulse rounded bg-band" />
        <div className="h-14 w-3/4 animate-pulse rounded-xl bg-band" />
        <div className="h-20 w-full animate-pulse rounded-xl bg-band" />
        <div className="mt-4 h-64 animate-pulse rounded-3xl bg-band" />
      </div>
      <div aria-hidden className="h-[480px] animate-pulse rounded-3xl bg-band" />
    </div>
  );
}
