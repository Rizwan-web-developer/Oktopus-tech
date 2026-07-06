"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function DigitalMarketingFaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqData = [
    {
      title: "What channels do you cover in your digital marketing services?",
      content: "We deliver full-funnel multi-channel marketing covering Search Engine Optimization (SEO), Pay-Per-Click (PPC) on Google Ads, Programmatic Display Advertising, Conversion Rate Optimization (CRO), and targeted Lead Generation funnels."
    },
    {
      title: "How do you measure the success of a digital marketing campaign?",
      content: "We focus heavily on metrics that move your bottom line: Return on Ad Spend (ROAS), Cost Per Acquisition (CPA), overall conversion rates, organic impressions growth, and high-intent lead volume tracked via real-time Looker Studio dashboards."
    },
    {
      title: "How long does it take to see tangible results from organic SEO?",
      content: "Organic SEO is a compounding long-term asset. While initial technical optimizations and keyword indexing take effect within the first 30 to 60 days, sustainable top-tier rankings and high organic traffic volume typically show between 3 to 6 months."
    },
    {
      title: "Do you manage paid ad budgets directly or is that separate?",
      content: "Ad spend budgets (for Google or Meta Ads) are paid directly to the ad networks by the client. Our agency fee covers strategic planning, continuous campaign structure management, landing page optimization, A/B copy testing, and reporting analytics."
    },
    {
      title: "What is your approach to Local SEO for the Dubai/UAE market?",
      content: "We optimize your Google Business Profile with hyper-local geo-targeting configurations, build strong localized citations, target dual-language intent (English and Arabic), and implement schema markups to capture maximum map-pack visibility."
    },
    {
      title: "Can you help optimize our existing website conversions?",
      content: "Yes, via Conversion Rate Optimization (CRO). We run heatmap tracking tests, monitor user navigation dropdown drop-offs, streamline checking or signup form fields, and redesign key Call-to-Action blocks to convert passive traffic into active buyers."
    },
    {
      title: "Do you provide copywriting and landing page creation for ads?",
      content: "Absolutely. A campaign only succeeds if the landing page converts. We write high-converting, persuasive ad copy and design dedicated, lightning-fast lead capture or sales landing pages specifically optimized for ad traffic hooks."
    },
    {
      title: "How do you prevent ad spend wastage on PPC campaigns?",
      content: "We enforce strict negative keyword lists, design phrase/exact match bidding strategies, run deep device and time-of-day optimizations, and eliminate poor-performing placements to ensure every single dirham targets ready-to-buy users."
    },
    {
      title: "Do you handle B2B lead generation campaigns differently than B2C?",
      content: "Definitely. Our B2B approach heavily focuses on high-intent environments like LinkedIn Ads, Google Search, and detailed whitepaper lead magnets. For B2C, we prioritize high-impact visual emotional triggers, remarketing cycles, and social proof validation."
    },
    {
      title: "How often will our business receive performance reports?",
      content: "We provide automated, transparent dashboards updated in real-time that you can view 24/7. Additionally, your dedicated account growth manager will conduct bi-weekly syncs and monthly strategic reviews to go over performance and next steps."
    }
  ];

  return (
    <section className="relative w-full bg-[#06020a] text-white py-28 px-6 md:px-12 overflow-visible select-none">
      <div className="absolute inset-0 pointer-events-none z-0 opacity-40" style={{ backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.15) 1px, transparent 1px), linear-gradient(to right, rgba(255, 255, 255, 0.02) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.02) 1px, transparent 1px)`, backgroundSize: '24px 24px, 48px 48px, 48px 48px', backgroundPosition: 'center center' }} />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col lg:flex-row items-start justify-between gap-16 lg:gap-8">
        <div className="lg:sticky lg:top-32 w-full lg:w-[45%] flex flex-col text-left ml-[10px] self-start">
          <span className="text-purple-400 font-bold uppercase tracking-widest text-xs mb-3 block">FAQ Framework</span>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight leading-[1.15] text-white uppercase max-w-md drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]">Digital Marketing <br />Growth & <br />Acquisition</h2>
        </div>
        <div className="w-full lg:w-[50%] flex flex-col items-start gap-4 mr-[10px]">
          {faqData.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="w-full border-b border-white/10 pb-5 mb-2 transition-all duration-300">
                <button onClick={() => setOpenIndex(isOpen ? -1 : idx)} className="w-full flex items-center justify-between text-left focus:outline-none py-3 group cursor-pointer">
                  <span className={`text-lg sm:text-xl font-extrabold tracking-wide transition-colors duration-300 ${isOpen ? 'text-purple-400' : 'text-white/90 group-hover:text-purple-300'}`}>{idx + 1}. {item.title}</span>
                  <div className="relative w-6 h-6 flex items-center justify-center flex-shrink-0 ml-4">
                    <span className="absolute w-4 h-[2px] bg-white rounded" /><motion.span className="absolute h-4 w-[2px] bg-white rounded" animate={{ rotate: isOpen ? 90 : 0 }} transition={{ duration: 0.25 }} />
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: "easeInOut" }} className="overflow-hidden">
                      <div className="pt-2 pb-4 pr-4 pl-1"><p className="text-sm sm:text-[15px] text-gray-400 leading-relaxed font-medium">{item.content}</p></div>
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