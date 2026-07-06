"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function GraphicDesigningFAQs() {
  const faqList = [
    {
      id: 1,
      question: "What’s included in a brand identity package?",
      answer: "A full brand identity package typically covers logo design, brand style guidelines, business cards, typography selection, and presentation templates for a cohesive look."
    },
    {
      id: 2,
      question: "How long does logo design take?",
      answer: "The process usually takes 2–4 weeks, including research, concept development, and final refinements."
    },
    {
      id: 3,
      question: "Why do I need a brand style guide?",
      answer: "A brand style guide ensures consistency across all marketing materials, maintaining professionalism and strengthening brand recall."
    },
    {
      id: 4,
      question: "Can you redesign existing branding?",
      answer: "Yes! We offer brand refreshes to modernise outdated logos, colours, or fonts while keeping your core identity intact."
    },
    {
      id: 5,
      question: "Do you provide print-ready files for stationery?",
      answer: "Absolutely. We deliver high-resolution, print-ready files for business cards, letterheads, and other branded materials."
    },
    {
      id: 6,
      question: "What’s the ROI of investing in brand identity services?",
      answer: "A well-constructed brand identity increases customer trust & loyalty, boosts perceived value allowing premium pricing, and reduces marketing costs. Consistent branding translates directly into higher market recognition."
    },
    {
      id: 7,
      question: "How does branding impact mergers, acquisitions, or scaling a business?",
      answer: "A strong brand identity makes your business significantly more attractive to buyers or investors, easier to scale internationally, and far more resilient during major market shifts."
    },
    {
      id: 8,
      question: "We’re rebranding—how do you retain brand equity while modernising?",
      answer: "We conduct a comprehensive brand audit to identify core legacy assets to keep (like core brand colours) and outdated elements to evolve. This includes logo simplification, modern typography adjustments, and a strategic transition plan to avoid confusing existing customers."
    },
    {
      id: 9,
      question: "I’m a small business—are brand identity services worth the cost?",
      answer: "Absolutely. For SMEs, branding is your ultimate competitive edge. We offer scalable packages, budget-friendly solutions, and long-term asset creation. Statistics show that 86% of consumers prefer consistent brands, even when buying from small businesses."
    },
    {
      id: 10,
      question: "How quickly can I get a brand identity for my new business?",
      answer: "We can deliver a premium logo and basic guidelines in just 2 weeks. For a full-scale brand identity—complete with custom typography systems, extended colour palettes, and tailored stationery design—the process takes 4 weeks."
    }
  ];

  const [openFaqId, setOpenFaqId] = useState(null);

  const toggleAccordion = (id) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  const syneStyle = { fontFamily: "'Syne', sans-serif" };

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
    <section className="relative z-10 w-full bg-[#06020a] text-white py-24 px-6 md:px-12 overflow-hidden border-t border-white/5 select-none font-sans">
      
      {/* 📥 Fonts Linkage Context */}
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&display=swap" rel="stylesheet" />

      {/* 🌐 Background Grid Layer */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="absolute bottom-12 left-12 w-[600px] h-[400px] bg-purple-600/5 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start relative z-10">
        
        {/* 📋 Left Heading Content Block */}
        <div id="faq-left-content" className="lg:col-span-5 flex flex-col text-left lg:sticky lg:top-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-purple-300 bg-purple-500/10 px-3.5 py-1.5 rounded-full border border-purple-500/20 mb-4 w-fit capitalize">
            <span className="w-1.5 h-1.5 rounded-full bg-[#a855f7] shadow-[0_0_8px_#a855f7]" />
            Visitors queries
          </div>
          <h2 style={syneStyle} className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.15] text-white mb-6 capitalize font-syne">
            Creative <br />
            Brand assets & <br />
            Visual identity <br />
            Architecture
          </h2>
          <p className="text-sm sm:text-base text-gray-400/90 leading-relaxed max-w-md font-light">
            We build corporate visual systems that command authority. At Oktopus-Tech, we blend modern aesthetic mastery with strategic layouts to give your business high-performing logos, cohesive brand guides, and memorable identity kits.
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
                      <div className="pb-5 pr-4 text-sm md:text-base text-gray-400 leading-relaxed font-light">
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