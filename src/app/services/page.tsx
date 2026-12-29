import { BalanceIcon, BoltIcon, VerifiedUserIcon } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { LegalHelpBanner, ServiceGrid, TrustStrip, WhyChooseStrip } from "@/components/site/services";
import { PageHero } from "@/components/site/ui";

export const metadata = {
  title: "Our Legal Services — WakeelConnect",
  description: "Professional legal support for property, family, corporate, criminal, tax and other legal matters in Pakistan.",
};

// Screen 05.
export default function ServicesPage() {
  return (
    <>
      <SiteHeader active="services" />
      <main>
        <PageHero
          pill="Comprehensive Legal Solutions"
          title="Our Legal Services"
          intro="Get professional legal support for all your legal needs in Pakistan."
          image="/images/header_image.jpeg"
          imageAlt="Sandstone courthouse with a columned entrance"
        >
          <TrustStrip
            items={[
              { title: "Expert Advocates", sub: "Across Pakistan", icon: <BalanceIcon size={26} /> },
              { title: "Transparent Fees", sub: "No Hidden Charges", icon: <BoltIcon size={26} /> },
              { title: "Trusted & Verified", sub: "Professionals", icon: <VerifiedUserIcon size={26} /> },
            ]}
          />
        </PageHero>
        <ServiceGrid />
        <WhyChooseStrip />
        <LegalHelpBanner />
      </main>
      <SiteFooter />
    </>
  );
}
