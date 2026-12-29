import Image from "next/image";
import Link from "next/link";
import { HeroCorner, HeroWaves } from "../hero-patterns";
import { ArrowForwardIcon, HeadsetMicIcon, VerifiedUserIcon } from "../icons";

// Shared parts of the website's inner pages (screens 01–11), in the homepage's style.

// Page hero: pill, two-tone H1, intro and optional content (e.g. a search bar) on the left; a photo on the right that fades
// into the page, ending in a soft wave. Same corner bands and bottom-left waves as the homepage hero. `crumbs` adds a
// breadcrumb above the pill.
export function PageHero({
  pill,
  title,
  accent,
  intro,
  image,
  imageAlt = "",
  crumbs,
  children,
}: {
  pill?: string;
  title: string;
  accent?: string;
  intro: string;
  image: string;
  imageAlt?: string;
  crumbs?: { label: string; href?: string }[];
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-white via-[#f4f9fd] to-white">
      <div className="absolute inset-y-0 right-0 hidden w-[52%] lg:block">
        <Image src={image} alt={imageAlt} fill preload sizes="(min-width: 1280px) 52vw, 80vw" className="object-cover object-center [mask-image:linear-gradient(to_right,transparent,black_30%)]" />
      </div>
      <HeroCorner />
      <HeroWaves className="bottom-0 h-[46%] w-[48%]" />
      <div className="relative mx-auto max-w-[1160px] px-5 pt-8 pb-14 lg:min-h-[400px] lg:pt-12 lg:pb-20">
        <div className="relative z-10 max-w-[620px]">
          {crumbs && (
            <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-sm text-body">
              <Link href="/" className="hover:text-brand">Home</Link>
              {crumbs.map((c) => (
                <span key={c.label} className="flex items-center gap-1.5">
                  <span aria-hidden className="text-muted">›</span>
                  {c.href ? <Link href={c.href} className="hover:text-brand">{c.label}</Link> : <span aria-current="page" className="font-medium text-ink">{c.label}</span>}
                </span>
              ))}
            </nav>
          )}
          {pill && (
            <p className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 text-[13px] font-semibold text-brand shadow-soft">
              <VerifiedUserIcon size={16} /> {pill}
            </p>
          )}
          <h1 className="mt-4 font-heading text-[38px] leading-[1.08] font-extrabold tracking-[-0.02em] text-brand-deep sm:text-[50px] lg:text-[58px]">
            {title}
            {accent && <span className="block text-navy">{accent}</span>}
          </h1>
          <p className="mt-4 max-w-[540px] text-base leading-relaxed text-body sm:text-[17px]">{intro}</p>
          {children}
        </div>
      </div>
      <div className="relative h-[220px] sm:h-[280px] lg:hidden">
        <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
      </div>
      <svg aria-hidden viewBox="0 0 1440 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 -bottom-px h-10 w-full text-white">
        <path d="M0,60 C360,0 1080,0 1440,60 Z" fill="currentColor" />
      </svg>
    </section>
  );
}

// Centred section heading with thin rules either side ("Popular Searches", "Why Choose WakeelConnect?").
export function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="text-center">
      <h2 className="flex items-center justify-center gap-4 font-heading text-2xl font-bold text-navy sm:text-[28px]">
        <span aria-hidden className="hidden h-px w-24 bg-brand/40 sm:block" />
        {title}
        <span aria-hidden className="hidden h-px w-24 bg-brand/40 sm:block" />
      </h2>
      {subtitle && <p className="mt-2 text-[15px] text-body">{subtitle}</p>}
    </div>
  );
}

// Green help strip above the footer ("Need Help Finding a Lawyer?" on 01, "Need Legal Help?" elsewhere).
export function HelpStrip({ title, text, cta = "Contact Us", href = "/contact" }: { title: string; text: string; cta?: string; href?: string }) {
  return (
    <section className="mx-auto max-w-[1160px] px-5 pb-12">
      <div className="relative flex flex-col gap-5 overflow-hidden rounded-3xl bg-linear-to-r from-mint to-band p-6 sm:flex-row sm:items-center sm:p-8">
        <Image src="/images/skyline-right.webp" alt="" width={507} height={321} className="pointer-events-none absolute right-0 bottom-0 hidden h-[110px] w-auto opacity-70 lg:block" />
        <HeadsetMicIcon size={56} className="relative shrink-0 text-brand" />
        <div className="relative min-w-0 flex-1">
          <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">{title}</h2>
          <p className="mt-1 text-[15px] text-body">{text}</p>
        </div>
        <Link href={href} className="relative inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-brand px-6 py-3 font-heading text-[15px] font-bold text-white hover:bg-brand-deep sm:self-center lg:mr-48">
          {cta} <ArrowForwardIcon size={18} />
        </Link>
      </div>
    </section>
  );
}
