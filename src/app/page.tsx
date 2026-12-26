import { Hero } from "@/components/hero";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Categories, CtaBanner, FeaturedAdvocates, HowItWorks, TestimonialsFaq, Verification, WhyChoose } from "@/components/sections";

// Homepage, in the order of the mockup.
export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Categories />
        <HowItWorks />
        <FeaturedAdvocates />
        <WhyChoose />
        <Verification />
        <TestimonialsFaq />
        <CtaBanner />
      </main>
      <SiteFooter />
    </>
  );
}
