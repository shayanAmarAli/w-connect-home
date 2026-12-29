import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { AboutHero, AboutTestimonials, AboutWhyChoose, Impact, MissionValues } from "@/components/site/about";
import { HelpStrip } from "@/components/site/ui";

export const metadata = {
  title: "About Us — WakeelConnect",
  description: "WakeelConnect helps people and businesses in Pakistan find verified lawyers and get legal help easily and securely.",
};

// Screen 08.
export default function AboutPage() {
  return (
    <>
      <SiteHeader active="about" />
      <main>
        <AboutHero />
        <MissionValues />
        <AboutWhyChoose />
        <Impact />
        <AboutTestimonials />
        <HelpStrip title="Need Legal Help?" text="Our team is here to assist you in finding the right legal expert." />
      </main>
      <SiteFooter />
    </>
  );
}
