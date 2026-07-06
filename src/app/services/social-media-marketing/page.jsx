import SocialMediaFaqSection from "@/components/SocialMediaFaqSection";
import SocialMediaMarketingPage from "@/components/SocialMediaMarketingPage";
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
import SmmExpertiseSection from "@/components/SmmExpertiseSection";
import SmmProcessHub from "@/components/SmmProcessHub";
import SmmDifferentiatorSection from "@/components/SmmDifferentiatorSection";
import SmmFAQs from "@/components/SmmFAQs";

export const metadata = {
  title:
    "Social Media Marketing Agency | Expert SMM Strategies UK",
  description:
"Looking for a top social media marketing company? We specialise in social media strategies, management, and white-labelled services to grow your brand. Get expert results today!"};

const page = () => {
  return (
    <>
      <SocialMediaMarketingPage />
      <Section6 />
      <Section5 />
      <SmmExpertiseSection />
      <ElevateSection />
      <SmmProcessHub />
      <StackedCardsSection />
      <SmmDifferentiatorSection />
      <ClientTestimonials />
      <Section10 />
      <SmmFAQs />
      <Section12 />
    </>
  );
};

export default page;
