"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function AiFaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqData = [
    {
      title: "What custom AI development services do you offer?",
      content: "We design high-impact enterprise AI components, including Natural Language Processing (NLP) models, custom conversational LLM interfaces, automated business intelligence tools, Predictive Data engines, and deep Machine Learning architectures."
    },
    {
      title: "Can you integrate AI features into our existing legacy software?",
      content: "Yes, we specialize in seamless integrations. We build secure, production-grade custom API wrappers or middleware nodes to connect modern model pipelines directly into your current CRM, ERP, or web platforms."
    },
    {
      title: "What technology frames do you use for Machine Learning setups?",
      content: "Our machine learning pipelines are built using modern, industry-standard frameworks including Python, PyTorch, TensorFlow, Scikit-Learn, Hugging Face engines, and cloud setups like AWS SageMaker or OpenAI API nodes."
    },
    {
      title: "How do you handle private company data and model security?",
      content: "Data privacy is a top priority. We implement end-to-end encryption frameworks, build strictly isolated cloud environments, and follow rigorous data anonymization protocols to ensure your proprietary information is never leaked or used for external public training."
    },
    {
      title: "What are your criteria for optimizing AI pipeline speeds?",
      content: "We use advanced performance tactics including prompt engineering controls, custom embedding optimizations, smart vector caching, and fine-tuning lightweight models to keep operational token processing costs low and response speeds fast."
    },
    {
      title: "Can you build custom internal AI knowledge bases for corporate teams?",
      content: "Absolutely. We develop specialized Retrieval-Augmented Generation (RAG) platforms. This lets your team safely search, query, and instantly pull insights from your private internal company documents, PDFs, and data sheets."
    },
    {
      title: "What is your approach to conversational AI and intelligent bots?",
      content: "We move far beyond basic, rigid rule-based chatbots. We engineer advanced, context-aware AI agents that understand complex user intents, maintain multi-turn conversations, and seamlessly execute real-time backend API tasks."
    },
    {
      title: "How do predictive analytics systems benefit modern enterprises?",
      content: "Predictive modules analyze your historical data trends to forecast future patterns. This helps businesses accurately project inventory consumer demands, map customer churn behaviors, and optimize sales cycles based on data-driven trends."
    },
    {
      title: "Do you offer post-deployment optimization for active model drift?",
      content: "Yes, because live data behaviors change over time. We set up active monitoring pipelines to watch model outputs, track performance drops, and periodically retrain neural arrays to keep predictions accurate."
    },
    {
      title: "How do we map out our initial AI validation and scoping phase?",
      content: "We kick off with a thorough discovery audit to evaluate your technical data readiness and map out high-ROI automation areas. From there, we build a fast Proof of Concept (PoC) model to validate performance before moving into full production scaling."
    }
  ];

  return (
    <section className="relative w-full bg-[#06020a] text-white py-28 px-6 md:px-12 overflow-visible select-none">
      <div className="absolute inset-0 pointer-events-none z-0 opacity-40" style={{ backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.15) 1px, transparent 1px), linear-gradient(to right, rgba(255, 255, 255, 0.02) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.02) 1px, transparent 1px)`, backgroundSize: '24px 24px, 48px 48px, 48px 48px', backgroundPosition: 'center center' }} />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col lg:flex-row items-start justify-between gap-16 lg:gap-8">
        <div className="lg:sticky lg:top-32 w-full lg:w-[45%] flex flex-col text-left ml-[10px] self-start">
          <span className="text-purple-400 font-bold uppercase tracking-widest text-xs mb-3 block">FAQ Framework</span>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight leading-[1.15] text-white uppercase max-w-md drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]">Artificial <br />Intelligence & <br />Automation</h2>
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