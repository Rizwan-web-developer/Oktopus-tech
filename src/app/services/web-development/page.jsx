import CoreValuesStickySection from "@/components/CoreValuesStickySection";
import WebDevelopmentPage from "@/components/WebDevelopmentPage";
import WebDevFaqSection from "@/components/WebDevFaqSection";
import React from "react";
import Section6 from "@/components/Section6";
import Section5 from "@/components/Section5";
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
import OurExpertise from "@/components/OurExpertise";
import GrowthSection from "@/components/GrowthSection";
import PricingChartSection from "@/components/PricingChartSection";

export const metadata = {
  title:
    "Web Development Company – Get Discovered",
  description:
    "A reliable web development company in the UK. We specialise in custom website design and e-commerce solutions. Get a free quote today!",
};

const Page = () => {
  return (
    <>
      <WebDevelopmentPage />
      <Section6 />
      <Section5 />
      <WebDevTechStack />
      <SeamlessProcess />
      <ElevateSection />
      <StackedCardsSection />
      <OurExpertise/>
      <ClientTestimonials />
      <GrowthSection />
      <Section10 />
      <PricingChartSection />
      <Section11 />
      <Section12 />
    </>
  );
};

export default Page;
