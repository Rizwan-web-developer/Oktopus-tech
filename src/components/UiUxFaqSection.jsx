"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function UiUxFaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  // 🛠️ Right Side Block: 10 Premium UI/UX Design Questions & Answers
  const faqData = [
    {
      title: "What is your typical UI/UX design workflow?",
      content: "Our workflow is structured across 4 key phases: Deep User Research & Discovery, Information Architecture (Wireframing), Interactive High-Fidelity Prototyping inside Figma, and User Testing validation cycles before handing off clean design tokens to developers."
    },
    {
      title: "What tools do your designers use for production?",
      content: "We design exclusively using Figma for collaboration, layout precision, and dynamic vector setups. For complex motion design, micro-interactions, and detailed animation mockups, we leverage Adobe After Effects and Principle."
    },
    {
      title: "What is the difference between UI and UX design?",
      content: "UX (User Experience) focuses on the structural blueprint, user psychology, journey mapping, and making the digital flow logical and frictionless. UI (User Interface) shapes the absolute visual skin—including colors, grid typography, card systems, and visual hierarchy."
    },
    {
      title: "Do you design using a mobile-first approach?",
      content: "Yes, entirely. We prioritize mobile screens first to compress core content layouts down to their absolute essentials, then cleanly scale those structures into fluid tablet, desktop, and ultra-wide responsive interface systems."
    },
    {
      title: "How do you ensure the interface designs are developer-friendly?",
      content: "We compile comprehensive Figma Design Systems complete with reusable component variants, global color tokens, explicit typography spacing scales, and interactive prototyping links. This ensures your development team can extract code assets seamlessly."
    },
    {
      title: "Will you analyze and audit our existing website or app layout?",
      content: "Absolutely. We perform detailed UX Audits where we track user drop-offs, evaluate compliance with WCAG accessibility ratios, map out conversion bottlenecks, and provide data-backed layout recommendations to boost retention metrics."
    },
    {
      title: "Do you build custom interactive prototypes for testing?",
      content: "Yes, we construct fully clickable, high-fidelity interactive prototypes in Figma. This lets you simulate actual user journeys, tap buttons, experience custom modal transitions, and preview the software flow before writing a single line of code."
    },
    {
      title: "How do you approach brand identity and styling guidelines?",
      content: "If you have brand guidelines, we strictly adapt them into our component libraries. If you don't, we can build custom style sheets containing mood boards, typography combinations, contrast-checked color palettes, and unique asset iconography."
    },
    {
      title: "What are your criteria for ensuring interface accessibility?",
      content: "We match strict WCAG 2.1 AA parameters. This means we closely check text-to-background contrast ratios, design precise minimum target click zones for mobile, and maintain logical reading hierarchies suitable for screen readers."
    },
    {
      title: "How do you handle revisions and design feedback during the loop?",
      content: "We use Figma's native live-commenting ecosystem. We review design frames at each major milestone (like low-fi wireframes vs high-fi visuals), allowing you to leave accurate context notes directly on specific pixels for rapid updates."
    }
  ];

  return (
    <section className="relative w-full bg-[#06020a] text-white py-28 px-6 md:px-12 overflow-visible select-none">
      
      {/* 🌐 Digital Tech Dotted Grid Background Matrix */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 opacity-40" 
        style={{ 
          backgroundImage: `
            radial-gradient(rgba(255, 255, 255, 0.15) 1px, transparent 1px), 
            linear-gradient(to right, rgba(255, 255, 255, 0.02) 1px, transparent 1px), 
            linear-gradient(to bottom, rgba(255, 255, 255, 0.02) 1px, transparent 1px)
          `,
          backgroundSize: '24px 24px, 48px 48px, 48px 48px',
          backgroundPosition: 'center center'
        }} 
      />

      {/* 🌌 Smooth Dark Purple Radial Glow */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col lg:flex-row items-start justify-between gap-16 lg:gap-8">
        
        {/* 📌 LEFT SIDE BLOCK: UI/UX Design Title Frame */}
        <div className="lg:sticky lg:top-32 w-full lg:w-[45%] flex flex-col text-left ml-[10px] self-start">
          <span className="text-purple-400 font-bold uppercase tracking-widest text-xs mb-3 block">
            FAQ Framework
          </span>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight leading-[1.15] text-white uppercase max-w-md drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]">
            UI/UX Design <br />
            Strategy & User <br />
            Architecture
          </h2>
        </div>

        {/* 🛠️ RIGHT SIDE BLOCK: 10 Interactive Expandable Questions */}
        <div className="w-full lg:w-[50%] flex flex-col items-start gap-4 mr-[10px]">
          {faqData.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div 
                key={idx} 
                className="w-full border-b border-white/10 pb-5 mb-2 transition-all duration-300"
              >
                {/* Accordion Header Button */}
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between text-left focus:outline-none py-3 group cursor-pointer"
                >
                  <span className={`text-lg sm:text-xl font-extrabold tracking-wide transition-colors duration-300 ${isOpen ? 'text-purple-400' : 'text-white/90 group-hover:text-purple-300'}`}>
                    {idx + 1}. {item.title}
                  </span>
                  
                  {/* Plus/Minus Indicator */}
                  <div className="relative w-6 h-6 flex items-center justify-center flex-shrink-0 ml-4">
                    <span className="absolute w-4 h-[2px] bg-white rounded" />
                    <motion.span 
                      className="absolute h-4 w-[2px] bg-white rounded"
                      animate={{ rotate: isOpen ? 90 : 0 }}
                      transition={{ duration: 0.25 }}
                    />
                  </div>
                </button>

                {/* Animated Accordion Content Box */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pt-2 pb-4 pr-4 pl-1">
                        <p className="text-sm sm:text-[15px] text-gray-400 leading-relaxed font-medium">
                          {item.content}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}