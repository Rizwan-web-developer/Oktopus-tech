import HeroSection from "@/components/HeroSection";
import Section2 from "@/components/Section2";
import Section3 from "@/components/Section3";
import Section4 from "@/components/Section4";
import Section5 from "@/components/Section5";
import Section6 from "@/components/Section6";
import React from "react";
import Section7 from "../components/Section7";
import Section8 from "@/components/Section8";
import Section9 from "@/components/Section9";
import Section10 from "@/components/Section10";
import Section11 from "@/components/Section11";
import Section12 from "@/components/Section12";
import TestimonialsSection from "@/components/TestimonialsSection";
import ServicesFAQSection from "@/components/ServicesFAQSection";

export const metadata = {
  title:
    "Digital Marketing Company | Expert Strategies for Growth & Engagement",
  description:
    "Boost your online presence with a trending Digital Marketing Company. We commit to deliver strategies with stunning outcomes. Consult with experts today!",
};

const page = () => {
  return (
    <>
      <div className="transformcapitalize relative w-full z-10 bg-black">
        <HeroSection />
      </div>
      <div className="transformcapitalize sticky top-0 z-10 w-full h-[100vh]  flex flex-col justify-end pb-10 ">
        <Section2 />
        <Section3 />
        <Section4 />
      </div>
      <div className="transformcapitalize relative z-20 w-full bg-transparent ">
        <Section5 />
      </div>
        <Section6 />
        <Section7 />
        <TestimonialsSection />
        <Section9 />
        <Section10 />
        <ServicesFAQSection />
        <Section12 />
    </>
  );
};

export default page;
