import HeroSection from "@/components/home/HeroSection";
import IntroSection from "@/components/home/IntroSection";
import ServicesOverview from "@/components/home/ServicesOverview";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import DevelopmentApproach from "@/components/home/DevelopmentApproach";
import TechCapabilities from "@/components/home/TechCapabilities";
import WhyCodeThadam from "@/components/home/WhyCodeThadam";
import Testimonial from "@/components/home/Testimonial";
import Faq from "@/components/home/Faq";
import CTASection from "@/components/shared/CTASection";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "CodeThadam — Turning Ideas Into Digital Experiences",
  description:
    "CodeThadam is an independent software development company building digital products, web and mobile applications, and custom software solutions.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <ServicesOverview />
      <FeaturedProjects />
      <DevelopmentApproach />
      <TechCapabilities />
      <WhyCodeThadam />
      <CTASection />
      {/* <Testimonial /> */}
      <Faq />
    </>
  );
}
