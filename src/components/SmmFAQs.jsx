"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function SmmFAQs() {
  const faqList = [
    {
      id: 1,
      question: "What is the primary benefit of hiring a social media marketing agency?",
      answer: "Hiring a social media marketing agency ensures access to expert social media strategies, consistent brand growth, and measurable ROI, allowing you to focus on running your business."
    },
    {
      id: 2,
      question: "How can social media marketing help small businesses?",
      answer: "A social media marketing agency for small business provides cost-effective solutions to increase brand visibility, engage with your audience, and drive sales without the need for a large in-house team."
    },
    {
      id: 3,
      question: "What makes a top social media marketing company?",
      answer: "A top social media marketing company combines creativity, data-driven strategies, and a proven track record to deliver exceptional results for their clients."
    },
    {
      id: 4,
      question: "What is white-labelled social media management?",
      answer: "White-labelled social media management service allows agencies to offer social media services under their own brand, while we handle the execution behind the scenes."
    },
    {
      id: 5,
      question: "Why are social media strategies important?",
      answer: "Effective social media strategies ensure your content reaches the right audience, drives engagement, and aligns with your business goals, maximising your online impact."
    }
  ];

  const [openFaqId, setOpenFaqId] = useState(null);

  const toggleAccordion = (id) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" }
    }
  };

  return (
    <section className="relative z-10 w-full bg-[#06020a] text-white py-24 px-6 md:px-12 overflow-hidden border-t border-white/5 select-none">
      
      {/* 🌐 Background Grid Layer */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="absolute bottom-12 left-12 w-[600px] h-[400px] bg-purple-600/5 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start relative z-10">
        
        {/* 📋 Left Heading Content Block */}
        <div id="faq-left-content" className="lg:col-span-5 flex flex-col text-left lg:sticky lg:top-8">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-purple-300 bg-purple-500/10 px-3.5 py-1.5 rounded-full border border-purple-500/20 mb-4 w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-[#a855f7] shadow-[0_0_8px_#a855f7]" />
            SMM FAQs Hub
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.15] text-white mb-6">
            Social Media <br />
            Marketing <br />
            Services FAQ
          </h2>
          <p className="text-sm sm:text-base text-gray-400/90 leading-relaxed max-w-md font-light">
            Got questions about scaling your digital footprint? Explore our quick brief on how we deploy custom targeting parameters to turn basic interactions into high-performing conversion systems.
          </p>
        </div>

        {/* 🛠️ Right Scrollable Track */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="lg:col-span-7 w-full lg:max-h-[550px] overflow-y-auto pr-4 border-t border-white/10 custom-faq-scrollbar scroll-smooth"
        >
          {faqList.map((item) => {
            const isOpen = openFaqId === item.id;
            return (
              <motion.div 
                key={item.id}
                variants={itemVariants}
                className="w-full border-b border-white/10 bg-transparent"
              >
                <button
                  onClick={() => toggleAccordion(item.id)}
                  className="w-full py-5 flex items-center justify-between text-left gap-4 group cursor-pointer focus:outline-none"
                >
                  <span className={`text-sm sm:text-base font-semibold transition-colors duration-200 ${isOpen ? 'text-purple-400' : 'text-white/90 group-hover:text-white'}`}>
                    {item.question}
                  </span>
                  
                  <div className="relative w-5 h-5 flex items-center justify-center flex-shrink-0">
                    <span className="absolute w-3.5 h-[2px] bg-white rounded-full transition-transform duration-300" />
                    <span className={`absolute w-[2px] h-3.5 bg-white rounded-full transition-transform duration-300 ${isOpen ? 'scale-y-0 rotate-90' : 'scale-y-100'}`} />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pb-5 pr-4 text-xs sm:text-sm text-gray-400 leading-relaxed font-light">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>

      </div>

      <style jsx global>{`
        .custom-faq-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-faq-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.01);
          border-radius: 10px;
        }
        .custom-faq-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(168, 85, 247, 0.2);
          border-radius: 10px;
        }
        .custom-faq-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(168, 85, 247, 0.5);
        }
      `}</style>
    </section>
  );
}