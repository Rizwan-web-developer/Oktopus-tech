import UiUxDesignPage from "@/components/UiUxDesignPage";
import UiUxFaqSection from "@/components/UiUxFaqSection";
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
import BrandApproach from "@/components/BrandApproach";
import BrandingExpertise from "@/components/BrandingExpertise";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import BrandingCostSection from "@/components/BrandingCostSection";
import GraphicDesigningFAQs from "@/components/GraphicDesigningFAQs";

export const metadata = {
  title:
    "Global Brand Identity Agency | Brand Identity & Design – Oktopus",
  description:
    "Partner with a leading brand identity agency to create a powerful visual identity. We design logos, brand guidelines & strategies that stand out. Get a free consultation today!",
};

const page = () => {
  return (
    <>
      <UiUxDesignPage />
      <Section6 />
      <Section5 />
      <BrandApproach />
      <ElevateSection />
      <StackedCardsSection />
      <BrandingExpertise  />
      <ClientTestimonials />
      <WhyChooseUsSection />
      <Section10 />
      <BrandingCostSection />
      <GraphicDesigningFAQs />
      <Section12 />
    </>
  );
};

export default page;
