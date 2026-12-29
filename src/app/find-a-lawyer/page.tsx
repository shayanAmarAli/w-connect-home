import { Suspense } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { FindALawyer, FindALawyerFromParams } from "@/components/site/find-a-lawyer";
import { HelpStrip } from "@/components/site/ui";

export const metadata = {
  title: "Find a Lawyer — WakeelConnect",
  description: "Search and filter verified lawyers in Pakistan by legal issue, city, court level, consultation type and fee.",
};

// Screen 01. The static shell renders the unfiltered list; the ?q=&city= version replaces it once the URL is read.
export default function FindALawyerPage() {
  return (
    <>
      <SiteHeader active="find-a-lawyer" />
      <main>
        <Suspense fallback={<FindALawyer />}>
          <FindALawyerFromParams />
        </Suspense>
        <HelpStrip title="Need Help Finding a Lawyer?" text="Our team is here to assist you in finding the right legal expert." />
      </main>
      <SiteFooter />
    </>
  );
}
