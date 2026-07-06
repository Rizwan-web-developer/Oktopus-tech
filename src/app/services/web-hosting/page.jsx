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
import WebHostingPage from "@/components/WebHostingPage";
import WebHostingExpertise from "@/components/WebHostingExpertise";
import WhyChooseUsHosting from "@/components/WhyChooseUsHosting";
import WebHostingFAQs from "@/components/WebHostingFAQs";

export const metadata = {
  title:
    "Enterprise Cloud & Web Hosting Services | High-Performance Servers UK",
  description:
    "Deploy your digital products on a premium enterprise cloud infrastructure. We specialise in managed VPS, NVMe SSD hosting, and 99.99% uptime solutions. Get your free deployment quote today!",
};

const page = () => {
  return (
    <>
    <WebHostingPage/>
      <Section6 />
      <Section5 />
      <ElevateSection />
      <WebHostingExpertise />
      <StackedCardsSection />
      <ClientTestimonials />
      <WhyChooseUsHosting />
      <Section10 />
      <WebHostingFAQs />
      <Section12 />
    </>
  );
};

export default page;
