import { BalanceIcon, BoltIcon, VerifiedUserIcon } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { LegalHelpBanner, TrustStrip, WhyChooseStrip } from "@/components/site/services";
import { ServiceGrid } from "@/components/site/services/service-grid";
import { PageHero } from "@/components/site/ui";

export const metadata = {
  title: "Our Legal Services — WakeelConnect",
  description: "Fixed-fee legal services in Pakistan, ordered online and handled end to end by WakeelConnect.",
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
