import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowForwardIcon, BalanceIcon, CalendarMonthIcon, CheckCircleIcon, ChevronRightIcon, DescriptionIcon, InfoIcon, LightbulbIcon, ListAltIcon, ScheduleIcon } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Thumb } from "@/components/site/blog";
import { HelpStrip, PageHero } from "@/components/site/ui";
import { ARTICLES, findArticle, formatDate } from "@/lib/articles";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const article = findArticle((await params).slug);
  if (!article) notFound();
  return { title: `${article.title} — WakeelConnect`, description: article.excerpt };
}

const QUICK_LINKS = [
  { label: "Find a Lawyer", href: "/find-a-lawyer" },
  { label: "Our Services", href: "/services" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Contact Us", href: "/contact" },
];

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="border-l-4 border-brand pl-3 font-heading text-xl font-bold text-navy sm:text-2xl">{children}</h2>;
}

// Screen 10.
export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const article = findArticle((await params).slug);
  if (!article) notFound();

  // Other articles, same topic first, then newest.
  const related = ARTICLES.filter((a) => a.slug !== article.slug)
    .sort((a, b) => Number(b.topic === article.topic) - Number(a.topic === article.topic))
    .slice(0, 3);

  return (
    <>
      <SiteHeader active="blogs" />
      <main>
        <PageHero pill={article.topic} title={article.title} intro={article.excerpt} image="/images/heroes/article.webp" crumbs={[{ label: "Blogs", href: "/blogs" }, { label: article.title }]}>
          <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-body">
            <span className="flex items-center gap-1.5">
              <CalendarMonthIcon size={18} className="text-brand" />
              <time dateTime={article.date}>{formatDate(article.date)}</time>
            </span>
            <span className="flex items-center gap-1.5">
              <ScheduleIcon size={18} className="text-brand" /> {article.readTime} min read
            </span>
          </p>
        </PageHero>

        <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-6 px-5 py-8 lg:grid-cols-[1fr_320px] lg:py-10">
          <article className="flex min-w-0 flex-col gap-8 rounded-3xl border border-line bg-white p-5 shadow-soft sm:p-8">
            <section>
              <Heading>Introduction</Heading>
              <p className="mt-3 text-[15px] leading-7 text-body">{article.intro}</p>
            </section>

            <section>
              <Heading>{article.typesTitle}</Heading>
              <ul className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
                {article.types.map(({ label, icon: Icon }) => (
                  <li key={label} className="flex flex-col items-center gap-2 rounded-2xl border border-line bg-band px-3 py-4 text-center">
                    <Icon size={36} className="text-brand" />
                    <span className="font-heading text-sm font-semibold text-ink">{label}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <Heading>{article.rightsTitle}</Heading>
              <ul className="mt-4 flex flex-col gap-3">
                {article.rights.map((r) => (
                  <li key={r} className="flex gap-3 text-[15px] leading-6 text-body">
                    <CheckCircleIcon size={22} className="shrink-0 text-brand" />
                    {r}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <Heading>{article.stepsTitle}</Heading>
              <ol className="mt-4 flex flex-col gap-4">
                {article.steps.map((s, i) => (
                  <li key={s.title} className="relative flex gap-3 text-[15px] leading-6 text-body">
                    {i < article.steps.length - 1 && <span aria-hidden className="absolute top-7 bottom-[-16px] left-[13px] w-0.5 bg-mint-strong" />}
                    <span aria-hidden className="relative flex size-7 shrink-0 items-center justify-center rounded-full bg-brand font-heading text-sm font-bold text-white">{i + 1}</span>
                    <p>
                      <span className="font-heading font-bold text-ink">{s.title}</span> – {s.text}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            <section className="relative overflow-hidden rounded-2xl bg-linear-to-r from-mint to-band p-5 sm:p-6">
              <Image src="/images/skyline-right.webp" alt="" width={507} height={321} className="pointer-events-none absolute right-0 bottom-0 hidden h-[90px] w-auto opacity-50 sm:block" />
              <BalanceIcon size={72} className="pointer-events-none absolute top-1/2 right-16 hidden -translate-y-1/2 text-brand/80 md:block" />
              <div className="relative flex gap-3 md:pr-40">
                <LightbulbIcon size={36} className="shrink-0 text-brand" />
                <div>
                  <h2 className="font-heading text-xl font-bold text-navy">Key Takeaways</h2>
                  <ul className="mt-2 flex flex-col gap-2">
                    {article.takeaways.map((t) => (
                      <li key={t} className="flex gap-2 text-sm leading-6 text-body">
                        <CheckCircleIcon size={18} className="mt-0.5 shrink-0 text-brand" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            <p className="flex gap-2 rounded-xl border border-line px-4 py-3 text-[13px] leading-5 text-muted">
              <InfoIcon size={18} className="shrink-0 text-brand" />
              This article is general information about Pakistani law, not legal advice. Laws and procedures change and every case is different, so consult a qualified lawyer about your situation.
            </p>
          </article>

          <aside className="flex flex-col gap-6">
            <section aria-labelledby="related-title" className="overflow-hidden rounded-3xl border border-line bg-white shadow-soft">
              <h2 id="related-title" className="flex items-center gap-2.5 bg-brand px-5 py-4 font-heading text-lg font-bold text-white">
                <DescriptionIcon size={24} /> Related Articles
              </h2>
              <ul className="divide-y divide-line px-3">
                {related.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/blogs/${a.slug}`} className="group flex items-center gap-3 py-3">
                      <Thumb topic={a.topic} image={a.thumb} className="h-20 w-24 shrink-0 rounded-xl" />
                      <span className="min-w-0 flex-1">
                        <span className="block font-heading text-sm leading-snug font-bold text-ink group-hover:text-brand">{a.title}</span>
                        <span className="mt-1.5 flex items-center gap-1 text-xs text-body">
                          <CalendarMonthIcon size={14} className="text-brand" />
                          <time dateTime={a.date}>{formatDate(a.date)}</time>
                        </span>
                        <span className="mt-0.5 flex items-center gap-1 text-xs text-body">
                          <ScheduleIcon size={14} className="text-brand" /> {a.readTime} min read
                        </span>
                      </span>
                      <span aria-hidden className="flex size-8 shrink-0 items-center justify-center rounded-full bg-mint text-brand">
                        <ArrowForwardIcon size={16} />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <nav aria-labelledby="quick-links-title" className="rounded-3xl border border-line bg-band p-5 shadow-soft">
              <h2 id="quick-links-title" className="flex items-center gap-2.5 font-heading text-lg font-bold text-navy">
                <ListAltIcon size={22} className="text-brand" /> Quick Links
              </h2>
              <ul className="mt-3 divide-y divide-line">
                {QUICK_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="flex items-center justify-between py-3 text-[15px] text-ink hover:text-brand">
                      {l.label} <ChevronRightIcon size={20} className="text-brand" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>

        <HelpStrip title="Need Legal Help?" text="Get expert legal advice from verified lawyers in Pakistan." cta="Find a Lawyer" href="/find-a-lawyer" />
      </main>
      <SiteFooter />
    </>
  );
}
