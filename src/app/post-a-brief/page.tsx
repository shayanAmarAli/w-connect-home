import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowForwardIcon, BoltIcon, GroupsIcon, ScheduleIcon, SearchIcon, StarIcon, ThumbUpIcon, VerifiedUserIcon } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { BriefForm, BriefFormMessage } from "@/components/site/post-a-brief";
import { TrustStrip } from "@/components/site/services";
import { PageHero } from "@/components/site/ui";
import { getLookups } from "@/lib/api/public";
import { getCurrentUser } from "@/lib/session";

export const metadata = {
  title: "Post a Legal Brief — WakeelConnect",
  description: "Tell us about your legal issue and let us find the best lawyer for you.",
};

const BENEFITS = [
  { title: "Find the Right Lawyer", text: "Get connected with verified advocates who can help.", icon: <SearchIcon size={30} /> },
  { title: "Save Time", text: "Describe your issue once, we'll do the rest.", icon: <ScheduleIcon size={30} /> },
  { title: "Get Expert Advice", text: "From experienced and trusted lawyers.", icon: <ThumbUpIcon size={30} /> },
  { title: "100% Secure", text: "Your information is kept private and safe.", icon: <VerifiedUserIcon size={30} /> },
];

// Screen 04. The form needs the API's categories and cities and the session (posting requires login), so it streams in
// behind <Suspense>; the rest of the page is static.
export default function PostABriefPage() {
  return (
    <>
      <SiteHeader active="none" />
      <main>
        <PageHero pill="Trusted Legal Assistance in Pakistan" title="Post a Legal Brief" intro="Tell us about your legal issue and let us find the best lawyer for you." image="/images/heroes/post-brief.webp">
          <TrustStrip
            items={[
              { title: "Quick Response", sub: "Within Hours", icon: <BoltIcon size={26} /> },
              { title: "Expert Advocates", sub: "Across Pakistan", icon: <GroupsIcon size={26} /> },
              { title: "Complete Privacy", sub: "Your Data is Safe", icon: <VerifiedUserIcon size={26} /> },
            ]}
          />
        </PageHero>

        <div className="mx-auto grid max-w-[1160px] items-start gap-6 px-5 pt-4 pb-12 lg:grid-cols-[1fr_340px]">
          <div className="min-w-0">
            <Suspense fallback={<BriefFormMessage title="Loading the form…" />}>
              <Brief />
            </Suspense>
          </div>

          <aside className="flex flex-col gap-6">
            <section aria-labelledby="why-brief" className="overflow-hidden rounded-3xl border border-line bg-white shadow-soft">
              <h2 id="why-brief" className="flex items-center gap-3 bg-mint px-6 py-4 font-heading text-xl font-bold text-navy">
                <StarIcon size={26} className="text-brand" /> Why Post a Legal Brief?
              </h2>
              <ul className="divide-y divide-line px-5">
                {BENEFITS.map((b) => (
                  <li key={b.title} className="flex items-center gap-4 py-4">
                    <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-mint text-brand">{b.icon}</span>
                    <span>
                      <span className="block font-heading text-[15px] font-bold text-ink">{b.title}</span>
                      <span className="mt-0.5 block text-[13px] leading-5 text-body">{b.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="urgent" className="relative flex items-center gap-4 overflow-hidden rounded-3xl bg-linear-to-r from-band to-mint p-6">
              <div className="min-w-0 flex-1">
                <h2 id="urgent" className="font-heading text-xl font-bold text-navy">Need Urgent Help?</h2>
                <p className="mt-1 text-sm text-body">Chat with our support team for quick assistance.</p>
                <Link href="/contact" className="mt-4 inline-flex items-center gap-2 rounded-full border-2 border-brand px-5 py-2 font-heading text-sm font-bold text-brand hover:bg-white">
                  Contact Support <ArrowForwardIcon size={16} />
                </Link>
              </div>
              <Image src="/images/mascot/thumbs-up.webp" alt="" width={568} height={829} sizes="96px" className="h-28 w-auto shrink-0" />
            </section>
          </aside>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

async function Brief() {
  let data;
  try {
    data = await Promise.all([getLookups(), getCurrentUser()]);
  } catch {
    return <BriefFormMessage title="We couldn't load the form" text="Please try again in a moment." retryHref="/post-a-brief" />;
  }
  const [lookups, user] = data;
  return <BriefForm categories={lookups.specializations.map((s) => s.name)} cities={lookups.cities.map((c) => c.name)} signedIn={!!user} />;
}
