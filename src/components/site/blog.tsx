"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Topic } from "@/lib/articles";
import {
  AccountBalanceIcon,
  ArrowForwardIcon,
  BalanceIcon,
  CalendarMonthIcon,
  GavelIcon,
  GroupsIcon,
  HomeIcon,
  MailIcon,
  MoreHorizIcon,
  ReceiptLongIcon,
  ScheduleIcon,
  SearchIcon,
  ShieldIcon,
  WorkIcon,
} from "../icons";
import { PageHero, SectionHeading } from "./ui";

// Blogs & Legal Guides (09): hero search, topic tiles and the article grid share one filter state, so they live in one
// client component. The page passes only the card fields, not the article bodies.

export type ArticleCard = { slug: string; title: string; excerpt: string; topic: Topic; date: string; dateLabel: string; readTime: number; thumb: string };

const TOPIC_ICONS: Record<Topic, React.ReactNode> = {
  "Property Law": <HomeIcon size={30} />,
  "Family Law": <GroupsIcon size={30} />,
  "Business Law": <WorkIcon size={30} />,
  "Criminal Law": <GavelIcon size={30} />,
  "Tax & FBR": <ReceiptLongIcon size={30} />,
  "Civil Law": <AccountBalanceIcon size={30} />,
  "Legal Process": <BalanceIcon size={30} />,
  "Fundamental Rights": <ShieldIcon size={30} />,
};

// The mockup's six tiles. "More" collects every topic without its own tile.
const TILES: Topic[] = ["Property Law", "Family Law", "Business Law", "Criminal Law", "Tax & FBR"];
const MORE = "More";
type Tile = Topic | typeof MORE;

// Article thumbnail: the generated photo, with the topic icon on mint behind it while it loads.
export function Thumb({ topic, image, className = "" }: { topic: Topic; image: string; className?: string }) {
  return (
    <span aria-hidden className={`relative flex items-center justify-center overflow-hidden bg-linear-to-br from-mint to-mint-strong text-brand [&_svg]:size-1/3 [&_svg]:max-h-16 [&_svg]:max-w-16 ${className}`}>
      {TOPIC_ICONS[topic]}
      <Image src={image} alt="" fill sizes="(min-width: 1024px) 360px, 100vw" className="object-cover" />
    </span>
  );
}

const INITIAL = 6;

export function BlogIndex({ articles }: { articles: ArticleCard[] }) {
  const [query, setQuery] = useState("");
  const [tile, setTile] = useState<Tile | null>(null);
  const [showAll, setShowAll] = useState(false);

  const q = query.trim().toLowerCase();
  const matches = articles.filter(
    (a) =>
      (!tile || (tile === MORE ? !TILES.includes(a.topic) : a.topic === tile)) &&
      (!q || `${a.title} ${a.excerpt} ${a.topic}`.toLowerCase().includes(q)),
  );
  const filtering = q !== "" || tile !== null;
  const shown = filtering || showAll ? matches : matches.slice(0, INITIAL);

  function clear() {
    setQuery("");
    setTile(null);
  }

  return (
    <>
      <PageHero
        pill="Legal Knowledge Hub"
        title="Blogs & Legal Guides"
        intro="Learn, prepare and stay informed with expert legal advice in simple words. Explore our latest articles, tips and guides on Pakistan's laws, legal rights and practical solutions."
        image="/images/heroes/blogs.webp"
      >
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            document.getElementById("articles")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="mt-6 flex max-w-[480px] items-center gap-2 rounded-full border border-line bg-white p-1.5 pl-4 shadow-soft"
        >
          <SearchIcon size={22} className="shrink-0 text-muted" />
          <label htmlFor="article-search" className="sr-only">Search articles</label>
          <input
            id="article-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            className="min-w-0 flex-1 bg-transparent py-2 text-[15px] text-ink outline-none placeholder:text-muted"
          />
          <button type="submit" className="shrink-0 rounded-full bg-brand px-5 py-2.5 font-heading text-sm font-bold text-white hover:bg-brand-deep">
            Search
          </button>
        </form>
      </PageHero>

      <section aria-label="Browse by topic" className="mx-auto max-w-[1160px] px-5 pt-4">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {[...TILES, MORE].map((t) => {
            const active = tile === t;
            return (
              <li key={t}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTile(active ? null : (t as Tile))}
                  className={`flex h-full w-full flex-col items-center gap-2 rounded-2xl border px-3 py-4 text-center shadow-soft transition-shadow hover:shadow-card ${active ? "border-brand bg-mint" : "border-line bg-white"}`}
                >
                  <span className={`flex size-14 items-center justify-center rounded-full ${active ? "bg-brand text-white" : "bg-mint text-brand"}`}>
                    {t === MORE ? <MoreHorizIcon size={30} /> : TOPIC_ICONS[t as Topic]}
                  </span>
                  <span className="font-heading text-sm font-bold text-ink">{t}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section id="articles" aria-label="Latest Articles" className="mx-auto max-w-[1160px] scroll-mt-24 px-5 py-10 lg:py-12">
        <SectionHeading title="Latest Articles" subtitle="Expert insights, practical tips and legal guidance." />
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p aria-live="polite" className="text-sm text-body">
            {filtering ? `${matches.length} ${matches.length === 1 ? "article" : "articles"} found${tile ? ` in ${tile}` : ""}` : ""}
          </p>
          {filtering ? (
            <button type="button" onClick={clear} className="font-heading text-sm font-bold text-brand hover:underline">
              Clear filters
            </button>
          ) : (
            !showAll &&
            matches.length > INITIAL && (
              <button type="button" onClick={() => setShowAll(true)} className="inline-flex items-center gap-1.5 font-heading text-sm font-bold text-brand hover:underline">
                View All Articles <ArrowForwardIcon size={16} />
              </button>
            )
          )}
        </div>

        {shown.length > 0 ? (
          <ul className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((a) => (
              <li key={a.slug}>
                <Link href={`/blogs/${a.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-soft transition-shadow hover:shadow-card">
                  <Thumb topic={a.topic} image={a.thumb} className="h-40" />
                  <span className="flex flex-1 flex-col p-5">
                    <span className="font-heading text-lg leading-snug font-bold text-navy group-hover:text-brand">{a.title}</span>
                    <span className="mt-2 text-sm leading-6 text-body">{a.excerpt}</span>
                    <span className="mt-auto flex items-center gap-4 pt-4 text-[13px] text-body">
                      <span className="flex items-center gap-1.5">
                        <CalendarMonthIcon size={16} className="text-brand" />
                        <time dateTime={a.date}>{a.dateLabel}</time>
                      </span>
                      <span className="flex items-center gap-1.5">
                        <ScheduleIcon size={16} className="text-brand" /> {a.readTime} min read
                      </span>
                      <span className="ml-auto flex size-9 shrink-0 items-center justify-center rounded-full bg-mint text-brand transition-transform group-hover:translate-x-0.5">
                        <ArrowForwardIcon size={18} />
                        <span className="sr-only">Read more</span>
                      </span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-5 flex flex-col items-center rounded-3xl bg-band px-6 py-12 text-center">
            <span className="flex size-16 items-center justify-center rounded-full bg-mint text-brand">
              <SearchIcon size={32} />
            </span>
            <h3 className="mt-4 font-heading text-lg font-bold text-ink">No articles found</h3>
            <p className="mt-1 max-w-[420px] text-sm leading-6 text-body">
              {tile && !q ? `We haven't published any ${tile} articles yet.` : "Try a different search term or topic."} A verified lawyer can still help with your question.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={clear} className="rounded-full border-[1.5px] border-brand px-5 py-2.5 font-heading text-sm font-bold text-brand hover:bg-mint">
                Clear filters
              </button>
              <Link href="/find-a-lawyer" className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 font-heading text-sm font-bold text-white hover:bg-brand-deep">
                Find a Lawyer <ArrowForwardIcon size={18} />
              </Link>
            </div>
          </div>
        )}
      </section>

      <section className="mx-auto max-w-[1160px] px-5 pb-12">
        <div className="relative flex flex-col gap-5 overflow-hidden rounded-3xl bg-linear-to-r from-mint to-band p-6 sm:p-8 lg:flex-row lg:items-center">
          <Image src="/images/skyline-right.webp" alt="" width={507} height={321} className="pointer-events-none absolute right-0 bottom-0 hidden h-[100px] w-auto opacity-60 lg:block" />
          <MailIcon size={56} className="relative shrink-0 text-brand" />
          <div className="relative min-w-0 flex-1">
            <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">Stay Updated with Legal Tips</h2>
            <p className="mt-1 text-[15px] text-body">Subscribe to our newsletter and get the latest legal insights straight to your inbox.</p>
          </div>
          {/* shortcut: no newsletter backend yet, so Subscribe only runs the browser's email check; wire to the mailing-list API when it exists. */}
          <form onSubmit={(e) => e.preventDefault()} className="relative flex w-full max-w-[440px] items-center gap-2 rounded-full border border-line bg-white p-1.5 pl-4 shadow-soft lg:mr-40">
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <input id="newsletter-email" type="email" required autoComplete="email" placeholder="Enter your email address" className="min-w-0 flex-1 bg-transparent py-2 text-[15px] text-ink outline-none placeholder:text-muted" />
            <button type="submit" className="shrink-0 rounded-full bg-brand px-5 py-2.5 font-heading text-sm font-bold text-white hover:bg-brand-deep">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
