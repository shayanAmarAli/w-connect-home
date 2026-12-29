import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckIcon, FormatQuoteIcon, LocationOnIcon, StarHalfIcon, StarIcon, VerifiedUserIcon, WorkIcon } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { chip } from "@/components/site/booking";
import { BookingWidget, ProfileTabs } from "@/components/site/lawyer-profile";
import { HelpStrip, SectionHeading } from "@/components/site/ui";
import { findLawyer, LAWYERS } from "@/lib/lawyers";

// Screen 02. "What Clients Say" uses the homepage's testimonial clients and quotes (copied from sections.tsx).
const TESTIMONIALS = [
  { quote: "WakeelConnect made it so easy to find a lawyer. The process was simple and the advocate was professional.", name: "Zainab Ali", city: "Lahore", photo: "/images/client-1.jpg" },
  { quote: "Excellent platform! Got the right legal advice on my property issue. Highly recommended.", name: "Hassan Raza", city: "Karachi", photo: "/images/client-2.jpg" },
  { quote: "Very helpful and trustworthy. I got clear guidance on my legal matter.", name: "Ayesha Khan", city: "Islamabad", photo: "/images/client-3.jpg" },
];

export function generateStaticParams() {
  return LAWYERS.map((l) => ({ id: l.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const lawyer = findLawyer((await params).id);
  return lawyer
    ? { title: `${lawyer.name} — WakeelConnect`, description: `${lawyer.name}, ${lawyer.courtName} in ${lawyer.city}: ${lawyer.area}. Verified advocate on WakeelConnect.` }
    : { title: "Lawyer not found — WakeelConnect" };
}

// Rating as stars, rounded to the nearest half.
function Stars({ rating }: { rating: number }) {
  const halves = Math.round(rating * 2);
  return (
    <span className="flex text-gold" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (i * 2 + 2 <= halves ? <StarIcon key={i} size={20} /> : i * 2 + 1 === halves ? <StarHalfIcon key={i} size={20} /> : <StarIcon key={i} size={20} className="text-line" />))}
    </span>
  );
}

export default async function LawyerProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const lawyer = findLawyer((await params).id);
  if (!lawyer) notFound();
  const intro = lawyer.about.match(/^.*?\.(?=\s|$)/)?.[0] ?? lawyer.about;

  return (
    <>
      <SiteHeader active="find-a-lawyer" />
      <main>
        <section className="relative overflow-hidden bg-linear-to-b from-white via-[#f4f9fd] to-white">
          <div className="absolute inset-y-0 right-0 hidden w-[45%] lg:block">
            <Image src="/images/cta-court.webp" alt="" fill preload sizes="45vw" className="object-cover [mask-image:linear-gradient(to_right,transparent,black_35%)]" />
          </div>
          <div className="relative mx-auto max-w-[1160px] px-5 pt-6 pb-14 lg:pb-16">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-body">
              <Link href="/" className="hover:text-brand">Home</Link>
              <span aria-hidden className="text-muted">›</span>
              <Link href="/find-a-lawyer" className="hover:text-brand">Find a Lawyer</Link>
              <span aria-hidden className="text-muted">›</span>
              <span aria-current="page" className="font-medium text-ink">{lawyer.name}</span>
            </nav>
            <div className="relative z-10 mt-5 flex max-w-[680px] flex-col gap-6 sm:flex-row sm:items-start">
              <div className="relative h-[220px] w-[190px] shrink-0 overflow-hidden rounded-2xl bg-mint shadow-card">
                <Image src={lawyer.photo} alt={lawyer.name} fill preload sizes="190px" className="object-cover object-[50%_22%]" />
                <span aria-hidden className="absolute top-2.5 right-2.5 flex size-7 items-center justify-center rounded-full bg-brand text-white">
                  <CheckIcon size={18} />
                </span>
              </div>
              <div className="min-w-0">
                <h1 className="font-heading text-[34px] leading-tight font-extrabold tracking-[-0.02em] text-navy sm:text-[42px]">{lawyer.name}</h1>
                <p className="mt-1 text-lg font-medium text-brand-deep">{lawyer.courtName}</p>
                <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[15px] text-body">
                  <span className="flex items-center gap-2">
                    <Stars rating={lawyer.rating} />
                    <span>
                      <b className="font-bold text-ink">{lawyer.rating}</b> ({lawyer.reviews} reviews)
                    </span>
                  </span>
                  <span aria-hidden className="h-5 w-px bg-line" />
                  <span className="flex items-center gap-1">
                    <LocationOnIcon size={18} className="text-brand" /> {lawyer.city}
                  </span>
                </p>
                <p className="mt-4 flex flex-wrap gap-2">
                  <span className={chip}>
                    <WorkIcon size={14} /> {lawyer.years}+ Years Exp
                  </span>
                  <span className={chip}>
                    <VerifiedUserIcon size={14} /> Verified
                  </span>
                  <span className={chip}>{lawyer.area}</span>
                </p>
                <p className="mt-4 max-w-[520px] text-[15px] leading-6 text-body">{intro}</p>
              </div>
            </div>
          </div>
          <div className="relative h-[200px] sm:h-[260px] lg:hidden">
            <Image src="/images/cta-court.webp" alt="" fill sizes="100vw" className="object-cover" />
          </div>
          <svg aria-hidden viewBox="0 0 1440 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 -bottom-px h-10 w-full text-white">
            <path d="M0,60 C360,0 1080,0 1440,60 Z" fill="currentColor" />
          </svg>
        </section>

        <div className="mx-auto grid max-w-[1160px] items-start gap-6 px-5 pt-4 pb-12 lg:grid-cols-[1fr_340px]">
          <div className="min-w-0">
            <ProfileTabs lawyer={lawyer} />
          </div>
          <BookingWidget lawyer={lawyer} />
        </div>

        <section id="clients" className="mx-auto max-w-[1160px] scroll-mt-4 px-5 pb-12">
          <SectionHeading title="What Clients Say" subtitle="Real stories. Real satisfaction." />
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
                  <span role="img" aria-label="Rated 5 out of 5" className="flex text-gold">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <StarIcon key={i} size={16} />
                    ))}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <HelpStrip title="Need Legal Help?" text="Get expert legal advice from verified lawyers in Pakistan." cta="Find a Lawyer" href="/find-a-lawyer" />
      </main>
      <SiteFooter />
    </>
  );
}
