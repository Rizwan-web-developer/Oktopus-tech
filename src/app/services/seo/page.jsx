import AiDevelopmentPage from "@/components/AiDevelopmentPage";
import AiFaqSection from "@/components/AiFaqSection";
import React from "react";
import Section5 from "@/components/Section5";
import Section6 from "@/components/Section6";
import WebDevTechStack from "@/components/WebDevTechStack";
import ServicesSection from "@/components/Section7";
import OurServices from "@/components/OurServices";
import ElevateSection from "@/components/ElevateSection";
import SeamlessProcess from "@/components/SeamlessProcess";
import StackedCardsSection from "@/components/StackedCardsSection";
import ClientTestimonials from "@/components/ClientTestimonials";
import Section10 from "@/components/Section10";
import Section11 from "@/components/Section11";
import Section12 from "@/components/Section12";
import SeoExpertiseSection from "@/components/SeoExpertiseSection";
import SeoInclusionsSection from "@/components/SeoInclusionsSection";
import SeoPricingSection from "@/components/SeoPricingSection";
import SeoAdvancedTechSection from "@/components/SeoAdvancedTechSection";
import SeoFAQs from "@/components/SeoFAQs";

export const metadata = {
  title:
    "Enterprise SEO Services | Scalable SEO Solutions for Large Businesses",
  description:
    "Drive growth and dominate search rankings with our Enterprise SEO Services. As a leading enterprise SEO company, we deliver customised strategies, advanced optimisation, and measurable results. Get a free consultation today!",
};

const page = () => {
  return (
    <>
      <AiDevelopmentPage />
      <Section6 />
      <Section5 />
      <SeoExpertiseSection />
      <ElevateSection />
      <StackedCardsSection />
      <SeoInclusionsSection />
      <ClientTestimonials />
      <SeoPricingSection />
      <Section10 />
      <SeoAdvancedTechSection />
      <SeoFAQs />
      <Section12 />
    </>
  );
};

export default page;
