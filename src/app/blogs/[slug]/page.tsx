import Link from "next/link";
import { notFound } from "next/navigation";
import { cache, Suspense } from "react";
import { ArrowForwardIcon, CalendarMonthIcon, ChevronRightIcon, DescriptionIcon, InfoIcon, ListAltIcon, ScheduleIcon } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { formatPostDate, Thumb } from "@/components/site/blog/topics";
import { PersonPhoto } from "@/components/site/person-photo";
import { LoadError, settle } from "@/components/site/services/load-error";
import { HelpStrip, PageHero } from "@/components/site/ui";
import { ApiError } from "@/lib/api/http";
import { getPost, getPosts } from "@/lib/api/public";

// One request reads the post for both the metadata and the page.
const loadPost = cache(getPost);

export async function generateMetadata({ params }: PageProps<"/blogs/[slug]">) {
  const post = await loadPost((await params).slug).catch(() => null);
  return post ? { title: `${post.card.title} — WakeelConnect`, description: post.card.excerpt } : {};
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

// Screen 10. The slug is only known per request, so the article streams in behind Suspense.
export default function ArticlePage({ params }: PageProps<"/blogs/[slug]">) {
  return (
    <>
      <SiteHeader active="blogs" />
      <main>
        <Suspense fallback={<ArticleSkeleton />}>
          {params.then(({ slug }) => (
            <Article slug={slug} />
          ))}
        </Suspense>
        <HelpStrip title="Need Legal Help?" text="Get expert legal advice from verified lawyers in Pakistan." cta="Find a Lawyer" href="/find-a-lawyer" />
      </main>
      <SiteFooter />
    </>
  );
}

async function Article({ slug }: { slug: string }) {
  const post = await settle(loadPost(slug));
  if (post instanceof ApiError) {
    return (
      <div className="mx-auto max-w-[1160px] px-5 py-12">
        <LoadError title="We couldn't load this article" error={post} retryHref={`/blogs/${encodeURIComponent(slug)}`} />
      </div>
    );
  }
  if (!post) notFound();
  const { card, sections } = post;

  return (
    <>
      <PageHero pill={card.topic} title={card.title} intro={card.excerpt} image="/images/heroes/article.webp" crumbs={[{ label: "Blogs", href: "/blogs" }, { label: card.title }]}>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-body">
          <span className="flex items-center gap-2.5">
            <PersonPhoto name={card.authorName} px={40} className="size-10 rounded-full" />
            <span>
              {card.authorLawyerId ? (
                <Link href={`/lawyers/${card.authorLawyerId}`} className="block font-heading font-bold text-ink hover:text-brand">
                  {card.authorName}
                </Link>
              ) : (
                <span className="block font-heading font-bold text-ink">{card.authorName}</span>
              )}
              {card.authorLine && <span className="block text-xs">{card.authorLine}</span>}
            </span>
          </span>
          <span className="flex items-center gap-1.5">
            <CalendarMonthIcon size={18} className="text-brand" />
            <time dateTime={card.publishedAt}>{formatPostDate(card.publishedAt)}</time>
          </span>
          <span className="flex items-center gap-1.5">
            <ScheduleIcon size={18} className="text-brand" /> {card.readMins} min read
          </span>
        </div>
      </PageHero>

      <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-6 px-5 py-8 lg:grid-cols-[1fr_320px] lg:py-10">
        <article className="flex min-w-0 flex-col gap-8 rounded-3xl border border-line bg-white p-5 shadow-soft sm:p-8">
          {sections.map((sec, i) => (
            <section key={i}>
              {/* The opening section has no heading. */}
              {sec.heading && <Heading>{sec.heading}</Heading>}
              {sec.paragraphs.map((p, j) => (
                <p key={j} className={`text-[15px] leading-7 text-body ${sec.heading || j > 0 ? "mt-3" : ""}`}>
                  {p}
                </p>
              ))}
            </section>
          ))}

          <p className="flex gap-2 rounded-xl border border-line px-4 py-3 text-[13px] leading-5 text-muted">
            <InfoIcon size={18} className="shrink-0 text-brand" />
            This article is general information about Pakistani law, not legal advice. Laws and procedures change and every case is different, so consult a qualified lawyer about your situation.
          </p>
        </article>

        <aside className="flex flex-col gap-6">
          <Suspense fallback={null}>
            <Related topic={card.topic} slug={card.slug} />
          </Suspense>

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
    </>
  );
}

// Other posts on the same topic. A sidebar extra: hidden when there are none or they fail to load.
async function Related({ topic, slug }: { topic: string; slug: string }) {
  const posts = await settle(getPosts(topic));
  const related = posts instanceof ApiError ? [] : posts.filter((a) => a.slug !== slug).slice(0, 3);
  if (related.length === 0) return null;

  return (
    <section aria-labelledby="related-title" className="overflow-hidden rounded-3xl border border-line bg-white shadow-soft">
      <h2 id="related-title" className="flex items-center gap-2.5 bg-brand px-5 py-4 font-heading text-lg font-bold text-white">
        <DescriptionIcon size={24} /> Related Articles
      </h2>
      <ul className="divide-y divide-line px-3">
        {related.map((a) => (
          <li key={a.id}>
            <Link href={`/blogs/${a.slug}`} className="group flex items-center gap-3 py-3">
              <Thumb topic={a.topic} className="h-20 w-24 shrink-0 rounded-xl" />
              <span className="min-w-0 flex-1">
                <span className="block font-heading text-sm leading-snug font-bold text-ink group-hover:text-brand">{a.title}</span>
                <span className="mt-1.5 flex items-center gap-1 text-xs text-body">
                  <CalendarMonthIcon size={14} className="text-brand" />
                  <time dateTime={a.publishedAt}>{formatPostDate(a.publishedAt)}</time>
                </span>
                <span className="mt-0.5 flex items-center gap-1 text-xs text-body">
                  <ScheduleIcon size={14} className="text-brand" /> {a.readMins} min read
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
  );
}

function ArticleSkeleton() {
  return (
    <div aria-busy className="mx-auto grid max-w-[1160px] gap-6 px-5 py-10 lg:grid-cols-[1fr_320px]">
      <p className="sr-only">Loading article…</p>
      <div aria-hidden className="flex flex-col gap-4">
        <div className="h-4 w-48 animate-pulse rounded bg-band" />
        <div className="h-14 w-3/4 animate-pulse rounded-xl bg-band" />
        <div className="h-20 w-full animate-pulse rounded-xl bg-band" />
        <div className="mt-4 h-96 animate-pulse rounded-3xl bg-band" />
      </div>
      <div aria-hidden className="h-[320px] animate-pulse rounded-3xl bg-band" />
    </div>
  );
}
