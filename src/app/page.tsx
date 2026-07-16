import { Hero } from "@/components/sections/Hero";
import { FeaturedTreatments } from "@/components/sections/FeaturedTreatments";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";
import { LocationSection } from "@/components/sections/LocationSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedTreatments />
      <Testimonials />
      <FAQSection />
      <CTASection />
      <LocationSection />
    </>
  );
}
