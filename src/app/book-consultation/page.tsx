import { Suspense } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { BookConsultation, BookConsultationFromParams } from "@/components/site/booking";
import { HelpStrip, PageHero } from "@/components/site/ui";

export const metadata = {
  title: "Book a Consultation — WakeelConnect",
  description: "Choose an advocate, date, time and meeting type, and review your consultation fee before booking.",
};

// Screen 03. The static shell shows the flow for the first advocate; ?lawyer=&date=&time=&type= pre-fills it.
export default function BookConsultationPage() {
  return (
    <>
      <SiteHeader active="none" />
      <main>
        <PageHero
          pill="Secure & Confidential"
          title="Book a Consultation"
          intro="Choose your preferred time and get expert legal advice from verified advocates."
          image="/images/header_image.jpeg"
        />
        <Suspense fallback={<BookConsultation />}>
          <BookConsultationFromParams />
        </Suspense>
        <HelpStrip title="Need Help? Our Support Team is Here" text="For any assistance, feel free to contact us." />
      </main>
      <SiteFooter />
    </>
  );
}
