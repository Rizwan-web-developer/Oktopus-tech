"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function AIAutomationHostingFAQs() {
  const faqList = [
    {
      id: 1,
      question: "What exactly is n8n and why is it preferred over Zapier or Make?",
      answer: "n8n is a fair-code node-based workflow automation framework. Unlike Zapier or Make.com, which introduce expensive multi-tier execution limits as your tasks scale, a self-hosted n8n environment grants you 100% data privacy, custom webhook structures, and unlimited operations with zero premium variable billing pipelines."
    },
    {
      id: 2,
      question: "Can your system automate sync loops between tools like HubSpot, Sheets, and WhatsApp?",
      answer: "Yes, fully. We architect advanced bidirectional API syncing structures. Whether it's pushing user details into HubSpot CRM instantly, generating operational data layers inside Google Sheets, or triggering real-time customer status alerts on WhatsApp, everything moves via automated webhooks."
    },
    {
      id: 3,
      question: "How do your automated engineering deployment and asset creation pipelines scale?",
      answer: "We establish absolute visual logic that interfaces directly with server scripts. For engineering ecosystems, we build continuous integration and deployment (CI/CD) pipelines. For modern automated systems, workflows can take user parameters, configure functional design layouts, and render assets onto live staging layers dynamically."
    },
    {
      id: 4,
      question: "What security measures protect our API keys and database endpoints?",
      answer: "Security is non-negotiable. Every custom chatbot script and automated server instance runs behind secure proxy guards, standard SSL encryption layers, and IP-restricted environment fields. This guarantees your corporate data assets are fully shielded against unauthorized cross-origin requests."
    },
    {
      id: 5,
      question: "What hosting environment parameters do you provide for server uptime?",
      answer: "We deploy client frameworks onto premium enterprise infrastructure via AWS, Google Cloud, and DigitalOcean managed VPS. Our standard stack setup includes automatic continuous backup routines, persistent system status monitors, and 99.9% server uptime guarantees to prevent operational failure."
    },
    {
      id: 6,
      question: "Will our internal team need complex technical training to manage these active nodes?",
      answer: "Not at all. We build fully decoupled system dashboards and intuitive operational visualizer blocks. Once our developers set up your core infrastructure engines, everything executes safely behind the scenes. We also deliver extensive operational handbooks and walk-through videos."
    },
    {
      id: 7,
      question: "How does AI automation directly impact my long-term business overhead costs?",
      answer: "By offloading repetitive operational actions—such as processing customer emails, lead assignment sorting, data entry, and status parsing—to autonomous script logic, companies reduce structural manual overhead by up to 70% while improving velocity."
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
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght=700;800&display=swap" rel="stylesheet" />

      {/* 🌐 Background Grid Layer */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="absolute bottom-12 left-12 w-[600px] h-[400px] bg-purple-600/5 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start relative z-10">
        
        {/* 📋 Left Heading Content Block */}
        <div id="faq-left-content" className="lg:col-span-5 flex flex-col text-left lg:sticky lg:top-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-purple-300 bg-purple-500/10 px-3.5 py-1.5 rounded-full border border-purple-500/20 mb-4 w-fit capitalize">
            <span className="w-1.5 h-1.5 rounded-full bg-[#a855f7] shadow-[0_0_8px_#a855f7]" />
            System Queries
          </div>
          <h2 style={syneStyle} className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.15] text-white mb-6 capitalize font-syne">
            Autonomous <br />
            AI Logic & <br />
            Scalable Cloud <br />
            Architecture
          </h2>
          <p className="text-sm sm:text-base text-gray-400/90 leading-relaxed max-w-md font-light">
            We architect self-hosted workflow systems that run 24/7 without friction. By blending deep n8n/Make node logic with secure cloud server infrastructure, we eliminate manual data bottlenecks and costly operational drops.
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