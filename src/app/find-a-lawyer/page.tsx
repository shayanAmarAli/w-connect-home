import { Suspense } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { FindALawyer, FindALawyerSkeleton } from "@/components/site/find-a-lawyer";
import { HelpStrip } from "@/components/site/ui";

export const metadata = {
  title: "Find a Lawyer — WakeelConnect",
  description: "Search and filter verified lawyers in Pakistan by legal issue, city, court level, fee, experience, rating and language.",
};

// Screen 01. The search lives in the query string, so everything below the header streams in at request time; the
// skeleton keeps the layout meanwhile.
export default function FindALawyerPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return (
    <>
      <SiteHeader active="find-a-lawyer" />
      <main>
        <Suspense fallback={<FindALawyerSkeleton />}>
          <FindALawyer searchParams={searchParams} />
        </Suspense>
        <HelpStrip title="Need Help Finding a Lawyer?" text="Our team is here to assist you in finding the right legal expert." />
      </main>
      <SiteFooter />
    </>
  );
}
