import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowForwardIcon,
  BalanceIcon,
  CalendarMonthIcon,
  CheckCircleIcon,
  ExpandMoreIcon,
  GroupsIcon,
  HelpIcon,
  InfoIcon,
  NoteAddIcon,
  PaymentsIcon,
  SyncIcon,
} from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { PageHero } from "@/components/site/ui";
import { formatPKR } from "@/lib/lawyers";
import { findService, SERVICES } from "@/lib/services";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const service = findService((await params).slug);
  return service ? { title: `${service.title} — WakeelConnect`, description: service.tagline } : {};
}

// Screen 06 (Agreement Drafting), applied to every service.
export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = findService((await params).slug);
  if (!s) notFound();
  const related = s.related ? findService(s.related) : undefined;

  const chips = [
    { value: formatPKR(s.fee), label: "Service Fee", icon: <PaymentsIcon size={24} /> },
    { value: s.delivery, label: "Delivery Time", icon: <CalendarMonthIcon size={24} /> },
    { value: s.includes, label: "Included", icon: <SyncIcon size={24} /> },
  ];

  return (
    <>
      <SiteHeader active="services" />
      <main>
        <PageHero title={s.title} intro={s.tagline} image="/images/heroes/service.webp" crumbs={[{ label: "Our Services", href: "/services" }, { label: s.title }]}>
          <ul className="mt-5 grid max-w-[520px] grid-cols-1 gap-2 rounded-2xl bg-mint/70 p-3 sm:grid-cols-3">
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
          <p className="mt-4 max-w-[540px] text-sm leading-6 text-body">{s.about}</p>
          {related && (
            <Link href={`/services/${related.slug}`} className="mt-3 inline-flex items-center gap-1 font-heading text-sm font-bold text-brand hover:text-brand-deep">
              Need a contract? See {related.title} <ArrowForwardIcon size={16} />
            </Link>
          )}
        </PageHero>

        <div className="mx-auto grid max-w-[1160px] items-start gap-6 px-5 pt-4 pb-8 lg:grid-cols-[1fr_340px]">
          <div className="min-w-0 divide-y divide-line rounded-3xl border border-line bg-white px-5 shadow-soft sm:px-7">
            <section aria-labelledby="included" className="py-6">
              <h2 id="included" className="border-l-4 border-brand pl-3 font-heading text-xl font-bold text-navy">What&apos;s Included</h2>
              <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {s.included.map((item) => (
                  <li key={item} className="flex gap-2 text-sm text-body">
                    <CheckCircleIcon size={20} className="shrink-0 text-brand" /> {item}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="who" className="flex gap-4 py-6">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-mint text-brand">
                <GroupsIcon size={26} />
              </span>
              <div>
                <h2 id="who" className="font-heading text-lg font-bold text-navy">Who is this for?</h2>
                <p className="mt-1 text-sm leading-6 text-body">{s.whoFor}</p>
              </div>
            </section>

            <section aria-labelledby="needs" className="flex gap-4 py-6">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-mint text-brand">
                <NoteAddIcon size={26} />
              </span>
              <div className="min-w-0 flex-1">
                <h2 id="needs" className="font-heading text-lg font-bold text-navy">What we&apos;ll need from you</h2>
                <ol className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                  {s.needs.map((n, i) => (
                    <li key={n} className="flex gap-2 text-sm text-body">
                      <span aria-hidden className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand text-[11px] font-bold text-white">{i + 1}</span>
                      {n}
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            <section aria-labelledby="how" className="py-6">
              <h2 id="how" className="border-l-4 border-brand pl-3 font-heading text-xl font-bold text-navy">How the Service Works</h2>
              <ol className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-6">
                {s.steps.map((st, i) => (
                  <li key={st.title} className="relative flex gap-3 rounded-2xl bg-band p-4">
                    <span aria-hidden className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand font-heading text-sm font-bold text-white">{i + 1}</span>
                    <span>
                      <span className="block font-heading text-sm font-bold text-ink">
                        <span className="sr-only">Step {i + 1}: </span>
                        {st.title}
                      </span>
                      <span className="mt-1 block text-[13px] leading-5 text-body">{st.text}</span>
                    </span>
                    {i < s.steps.length - 1 && <ArrowForwardIcon size={18} className="absolute top-1/2 -right-5 hidden -translate-y-1/2 text-brand md:block" />}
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
              <p className="text-center font-heading text-[34px] font-extrabold text-brand-deep">{formatPKR(s.fee)}</p>
              <dl className="mt-4 divide-y divide-line border-y border-line text-sm">
                <div className="flex items-center justify-between gap-3 py-3">
                  <dt className="flex items-center gap-2 text-body">
                    <CalendarMonthIcon size={20} className="text-brand" /> Delivery Time
                  </dt>
                  <dd className="font-semibold text-ink">{s.delivery}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-3">
                  <dt className="flex items-center gap-2 text-body">
                    <SyncIcon size={20} className="text-brand" /> Included
                  </dt>
                  <dd className="font-semibold text-ink">{s.includes}</dd>
                </div>
              </dl>
              {/* shortcut: no checkout backend yet, so Order Now carries data-pending; wire it to checkout when one exists. */}
              <button type="button" data-pending="Ordering services" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 font-heading text-[15px] font-bold text-white hover:bg-brand-deep">
                Order Now <ArrowForwardIcon size={18} />
              </button>
              <p className="mt-4 flex gap-2 rounded-2xl bg-mint p-4 text-[13px] leading-5 text-body">
                <InfoIcon size={20} className="shrink-0 text-brand" />
                Please confirm any court fee, stamp paper, government duty or third-party charges before checkout.
              </p>
            </div>
          </aside>
        </div>

        <section aria-labelledby="faq" className="mx-auto max-w-[1160px] px-5 pb-12">
          <div className="grid gap-5 rounded-3xl border border-line bg-white p-5 shadow-soft sm:p-6 lg:grid-cols-[300px_1fr] lg:gap-8">
            <div className="flex items-center gap-3 lg:border-r lg:border-line">
              <HelpIcon size={44} className="shrink-0 text-brand" />
              <div>
                <h2 id="faq" className="font-heading text-lg font-bold text-navy">Frequently Asked Questions</h2>
                <p className="text-sm text-body">Find quick answers to common questions.</p>
              </div>
            </div>
            <div className="divide-y divide-line">
              {s.faqs.map((f) => (
                <details key={f.q} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-3 font-heading text-sm font-semibold text-ink [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <ExpandMoreIcon size={20} className="shrink-0 text-brand transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="pb-3 text-sm leading-6 text-body">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
