"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function WebDevFaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  // 🛠️ Right Side Block: 10 Premium Web Development Questions & Answers
  const faqData = [
    {
      title: "What technology stack do you use for development?",
      content: "We specialize in modern, high-performance stacks including React, Next.js, Node.js, and MongoDB for dynamic applications, alongside robust PHP/Laravel layouts. For scalable enterprise systems, we leverage modern cloud architecture on AWS."
    },
    {
      title: "Will my website be mobile-friendly and fully responsive?",
      content: "Absolutely. Every project we design uses a mobile-first philosophy built with clean Tailwind CSS utility frames. Your platform will adapt perfectly across smartphones, tablets, laptops, and massive desktop screens."
    },
    {
      title: "Do you provide custom UI/UX design or use templates?",
      content: "We design 100% custom layouts from scratch via Figma tailored entirely to your business persona. We completely avoid generic templates to ensure your digital presence is unique, fast, and competitive."
    },
    {
      title: "How do you handle website security and database protection?",
      content: "Security is non-negotiable. We integrate end-to-end SSL certificates, structural route parameters verification, sanitization blocks to completely halt injection scripts, and deploy dynamic automated verification mechanisms like timed OTP models."
    },
    {
      title: "Will the source code be search-engine optimized (SEO)?",
      content: "Yes, by utilizing Next.js, we enforce native Server-Side Rendering (SSR) alongside clean semantic markup. This guarantees high core web vitals, exceptionally fast page speeds, and structured schema tags that rank effortlessly on Google."
    },
    {
      title: "How long does it typically take to complete a custom project?",
      content: "A standard landing framework or business profile typically spans 2-3 weeks. Complex multi-vendor ecosystems or high-tier enterprise applications with intricate API webhooks range anywhere from 4 to 8 weeks depending on specifications."
    },
    {
      title: "Do you integrate third-party APIs and payment gateways?",
      content: "Yes, we specialize in seamless backend integrations. Whether it's localized enterprise payment hubs like Stripe, Checkout, or HyperPay, or global CRM systems like HubSpot, Salesforce, and inventory control nodes, we handle it cleanly."
    },
    {
      title: "Can I manage the website content myself after deployment?",
      content: "Definitely. We build highly intuitive, zero-code administrative dashboards utilizing modern Headless CMS systems or custom admin portals. You will easily edit text blocks, control product rows, and track inquiries without touching any code."
    },
    {
      title: "What is your website maintenance and post-launch support policy?",
      content: "We provide comprehensive 30-day dedicated structural support post-launch covering server optimizations and feature adjustments. Beyond that, we offer customized lifecycle protection retainers tailored to your active operational scaling."
    },
    {
      title: "How do we monitor and start our web development journey?",
      content: "We initiate with a clear dynamic discovery call to finalize system specifications. Once structured milestones are mapped, we share dedicated project staging URLs where you can monitor real-time active building cycles until launch."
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
        
        {/* 📌 LEFT SIDE BLOCK: Web Development Title Frame */}
        <div className="lg:sticky lg:top-32 w-full lg:w-[45%] flex flex-col text-left ml-[10px] self-start">
          <span className="text-purple-400 font-bold uppercase tracking-widest text-xs mb-3 block">
            FAQ Framework
          </span>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight leading-[1.15] text-white uppercase max-w-md drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]">
            Web Development <br />
            Insights & Core <br />
            Capabilities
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