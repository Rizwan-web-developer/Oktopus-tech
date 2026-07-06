"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SocialMediaFaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqData = [
    {
      title: "Which social media platforms do you specialize in?",
      content: "We engineer strategies across all core networks based on market demographics: Meta (Instagram & Facebook), TikTok, LinkedIn for enterprise outreach, Snapchat, and high-performance X (Twitter) channels."
    },
    {
      title: "What is included in your social media management packages?",
      content: "Our end-to-end packages include deep audience research, monthly content calendar production, custom graphic designs, short-form reel/video editing, creative copywriting, community caption tracking, and paid amplification loops."
    },
    {
      title: "How do you tailor social campaigns for the Dubai & UAE demographic?",
      content: "We curate culturally accurate, bilingual strategies (English & Arabic) matching native regional consumer behaviors. We align asset creation with GCC market trends, local holidays, and demographic style shifts."
    },
    {
      title: "Do you design and execute influencer marketing campaigns?",
      content: "Yes, we handle end-to-end influencer outreach. We filter, vet, source, and manage nano, micro, and macro creators across the UAE, ensuring their audience engagement directly maps to your campaign goals."
    },
    {
      title: "What is your process for managing paid social media ads?",
      content: "We use granular custom audience mapping, build pixel-tracked retargeting funnels, deploy lookalike profiles, and constantly execute rapid creative creative changes to prevent ad fatigue and maximize your ROAS."
    },
    {
      title: "How do you maintain a consistent brand tone across different grids?",
      content: "Before pushing any creative asset live, we compile a strict Social Media Brand Playbook defining typography constraints, explicit graphic rules, response guidelines, and targeted caption styling."
    },
    {
      title: "Can you assist with professional short-form video creation (Reels/TikToks)?",
      content: "Yes, completely. Short-form video is the primary driver of modern organic reach. Our team designs precise audio hooks, transitions, overlay motion tracks, and video structures optimized for viral algorithms."
    },
    {
      title: "How do you handle community management and incoming inquiries?",
      content: "We establish clear customer response protocols. Our community monitoring setups actively track comment rows and direct message tags, answering basic queries fast and routing high-tier prospects straight to your sales team."
    },
    {
      title: "What is the typical timeline for content approval cycles?",
      content: "We submit a comprehensive monthly content layout blueprint 7 to 10 days before the upcoming month. This gives your internal team plenty of time to review, suggest tweaks, and sign off before any automated posting begins."
    },
    {
      title: "How do we track overall performance across all our social assets?",
      content: "We provide access to centralized performance tracking setups monitoring profile reach velocity, click-through rates, community growth velocity, total lead logs, and accurate conversion tracking attribution metrics."
    }
  ];

  return (
    <section className="relative w-full bg-[#06020a] text-white py-28 px-6 md:px-12 overflow-visible select-none">
      <div className="absolute inset-0 pointer-events-none z-0 opacity-40" style={{ backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.15) 1px, transparent 1px), linear-gradient(to right, rgba(255, 255, 255, 0.02) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.02) 1px, transparent 1px)`, backgroundSize: '24px 24px, 48px 48px, 48px 48px', backgroundPosition: 'center center' }} />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col lg:flex-row items-start justify-between gap-16 lg:gap-8">
        <div className="lg:sticky lg:top-32 w-full lg:w-[45%] flex flex-col text-left ml-[10px] self-start">
          <span className="text-purple-400 font-bold uppercase tracking-widest text-xs mb-3 block">FAQ Framework</span>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight leading-[1.15] text-white uppercase max-w-md drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]">Social Media <br />Marketing & <br />SMM Strategy</h2>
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