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
import AiAutomationPage from "@/components/AiAutomationPage";
import AIAutomationExpertise from "@/components/AIAutomationExpertise";
import WhyChooseUsAutomationHosting from "@/components/WhyChooseUsAutomationHosting";
import AIAutomationFAQs from "@/components/AIAutomationFAQs";


export const metadata = {
  title:
    "Enterprise AI Automation Agency | Smart Workflow Solutions - Oktopus",
  description:
    "Partner with a leading AI automation company to streamline operations. We specialise in custom chatbots, intelligent workflow automation, and CRM integrations. Get a free consultation today!",
};

const page = () => {
  return (
    <>
    <AiAutomationPage/>
      <Section6 />
      <Section5 />
      <ElevateSection />
      <AIAutomationExpertise />
      <StackedCardsSection />
      <ClientTestimonials />
      <WhyChooseUsAutomationHosting />
      <Section10 />
      <AIAutomationFAQs />
      <Section12 />
    </>
  );
};

export default page;
