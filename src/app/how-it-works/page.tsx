import Image from "next/image";
import Link from "next/link";
import {
  ArrowForwardIcon,
  BalanceIcon,
  CheckCircleIcon,
  EditNoteIcon,
  EventAvailableIcon,
  ExpandMoreIcon,
  GavelIcon,
  GroupsIcon,
  PersonIcon,
  SearchIcon,
  StarIcon,
  VerifiedIcon,
  WorkIcon,
} from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhyChooseStrip } from "@/components/site/services";
import { HelpStrip, PageHero, SectionHeading } from "@/components/site/ui";

export const metadata = {
  title: "How It Works — WakeelConnect",
  description: "Get legal help in just 3 simple steps: tell us your need, choose and connect with a lawyer, and get legal help.",
};

const STEPS = [
  {
    title: "Tell Us Your Need",
    text: "Search for a lawyer or post a legal brief.",
    icon: <SearchIcon size={34} />,
    // Illustration of the search bar, not a working control.
    art: (
      <div aria-hidden className="flex w-full flex-col items-center gap-3">
        <div className="flex w-full items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5 text-sm text-ink shadow-soft">
          <SearchIcon size={20} /> Property Dispute...
        </div>
        <div className="flex gap-2 text-[13px] text-ink">
          <span className="flex items-center gap-1 rounded-full border border-line bg-white px-3 py-1.5 shadow-soft">Karachi <ExpandMoreIcon size={16} /></span>
          <span className="rounded-full border border-line bg-white px-3 py-1.5 shadow-soft">Family Law</span>
        </div>
      </div>
    ),
  },
  {
    title: "Choose & Connect",
    text: "Select your preferred lawyer or get expert support.",
    icon: <GroupsIcon size={34} />,
    // Illustration of a lawyer card (no particular lawyer); the button opens the real directory.
    art: (
      <div className="flex w-full items-center gap-3 rounded-2xl border border-line bg-white p-3 text-left shadow-soft">
        <span aria-hidden className="flex size-20 shrink-0 items-center justify-center rounded-xl bg-mint text-brand">
          <PersonIcon size={44} />
        </span>
        <div className="min-w-0">
          <span aria-hidden className="flex text-gold">
            {[0, 1, 2, 3, 4].map((i) => <StarIcon key={i} size={14} />)}
          </span>
          <p aria-hidden className="mt-1 flex items-center gap-1 truncate font-heading text-sm font-bold text-ink">
            Verified Advocate <VerifiedIcon size={14} className="shrink-0 text-brand" />
          </p>
          <p aria-hidden className="truncate text-xs text-body">Experience, fees &amp; reviews</p>
          <Link href="/find-a-lawyer" className="mt-2 inline-flex items-center gap-1 rounded-full bg-brand px-3 py-1.5 font-heading text-xs font-bold text-white hover:bg-brand-deep">
            Browse Lawyers <ArrowForwardIcon size={14} />
          </Link>
        </div>
      </div>
    ),
  },
  {
    title: "Get Legal Help",
    text: "Book a consultation or receive expert advice.",
    icon: <EventAvailableIcon size={34} />,
    art: (
      <div aria-hidden className="flex items-center gap-3 text-brand">
        <EventAvailableIcon size={88} />
        <CheckCircleIcon size={44} />
      </div>
    ),
  },
];

const WAYS = [
  { title: "Find a Lawyer", text: "Connect with verified advocates across Pakistan.", cta: "Explore Lawyers", href: "/find-a-lawyer", icon: <GavelIcon size={44} /> },
  { title: "Post a Legal Brief", text: "Tell us your issue and let lawyers reach you.", cta: "Post a Brief", href: "/post-a-brief", icon: <EditNoteIcon size={44} /> },
  { title: "Book a Consultation", text: "Get expert advice at your convenience.", cta: "Book Now", href: "/book-consultation", icon: <BalanceIcon size={44} /> },
  { title: "Our Legal Services", text: "Professional legal services with fixed fees.", cta: "View Services", href: "/services", icon: <WorkIcon size={44} /> },
];

// Screen 07.
export default function HowItWorksPage() {
  return (
    <>
      <SiteHeader active="how-it-works" />
      <main>
        {/* The mascot (asset M3) stands over the hero photo on desktop, as in the mockup. */}
        <div className="relative">
          <PageHero pill="Simple • Secure • Reliable" title="How It Works?" intro="Get legal help in just 3 simple steps." image="/images/heroes/post-brief.webp">
            <p className="mt-3 max-w-[460px] text-[15px] leading-6 text-body">WakeelConnect makes it easy to find a lawyer, post a legal brief, or book a consultation.</p>
            <p aria-hidden className="mt-4 font-heading text-2xl font-bold text-brand italic">Legal Help. Made Easy.</p>
          </PageHero>
          <Image src="/images/mascot/laptop.webp" alt="" width={741} height={696} sizes="340px" className="pointer-events-none absolute right-[8%] bottom-10 hidden h-[300px] w-auto lg:block" />
        </div>

        <section aria-label="Steps" className="mx-auto max-w-[1160px] px-5 pt-6 pb-10">
          <ol className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {STEPS.map((s, i) => (
              <li key={s.title} className="relative flex flex-col items-center rounded-3xl border border-line bg-white px-5 pt-9 pb-6 text-center shadow-soft">
                <span className="absolute -top-4 rounded-full bg-brand px-5 py-1.5 font-heading text-sm font-bold text-white">Step {i + 1}</span>
                <span className="flex size-20 items-center justify-center rounded-full bg-mint text-brand">{s.icon}</span>
                <h2 className="mt-4 font-heading text-xl font-bold text-ink">{s.title}</h2>
                <p className="mt-1.5 max-w-[240px] text-[15px] leading-6 text-body">{s.text}</p>
                <div className="mt-5 flex w-full flex-1 items-center justify-center">{s.art}</div>
                {i < STEPS.length - 1 && <ArrowForwardIcon size={26} className="absolute top-1/2 -right-[34px] hidden -translate-y-1/2 text-brand md:block" />}
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="ways" className="mx-auto max-w-[1160px] px-5 pb-4">
          <div id="ways">
            <SectionHeading title="Explore More Ways to Get Help" />
          </div>
          <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WAYS.map((w) => (
              <li key={w.title} className="flex flex-col items-center rounded-2xl border border-line bg-band p-6 text-center shadow-soft">
                <span className="text-brand">{w.icon}</span>
                <h3 className="mt-3 font-heading text-lg font-bold text-ink">{w.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-body">{w.text}</p>
                <Link href={w.href} className="mt-auto inline-flex items-center gap-1 pt-4 font-heading text-sm font-bold text-brand hover:text-brand-deep">
                  {w.cta} <ArrowForwardIcon size={16} />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <WhyChooseStrip />
        <HelpStrip title="Need Help? We're Just a Click Away." text="Get started today and let our legal experts assist you." cta="Get Started Now" href="/find-a-lawyer" />
      </main>
      <SiteFooter />
    </>
  );
}
