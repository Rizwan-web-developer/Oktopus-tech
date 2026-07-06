"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function ServicesFAQSection() {
  const faqList = [
    // Web Development
    {
      id: 1,
      question: "What technologies do you use for web development?",
      answer: "We specialize in modern frontend and backend frameworks including Next.js, React, Node.js, and scalable cloud solutions to build high-performance web applications."
    },
    {
      id: 2,
      question: "Will my website be fully responsive and mobile-friendly?",
      answer: "Absolutely. Every digital architecture we engineer is completely optimized across all modern mobile screen layouts and responsive grid system breakpoints."
    },
    // Graphic Designing
    {
      id: 3,
      question: "What is included in your brand identity design assets?",
      answer: "Our graphic design solutions include complete minimalist typography guidelines, custom logo variants, packaging assets, and structured brand design books tailored for scalable deployment."
    },
    {
      id: 4,
      question: "Can you redesign my company's digital marketing visuals?",
      answer: "Yes, we create scroll-stopping social presentation assets, modern editorial layouts, and abstract premium 3D graphics built to maximize user engagement flows."
    },
    // SMM (Social Media Marketing)
    {
      id: 5,
      question: "How do you optimize paid social ad structures?",
      answer: "We deploy precision targeting infrastructures and visual storytelling frameworks that direct audience traffic loops straight into conversion-optimized checkout paths."
    },
    {
      id: 6,
      question: "Do you handle complete multi-platform community management?",
      answer: "Yes, our social strategies foster brand loyalists on active feeds through daily dynamic visual updates, structured content funnels, and performance monitoring data analytics."
    },
    // SEO
    {
      id: 7,
      question: "What is technical SEO and why does my system need it?",
      answer: "Technical SEO optimizes your website's underlying code structure, asset speeds, and crawl architecture so that major search engines can seamlessly rank your business first."
    },
    {
      id: 8,
      question: "How fast will our website start seeing ranking growth loops?",
      answer: "While keyword mastery and authority backlink integration strategies take time, most optimized systems experience organic traffic spikes within 3 to 6 months of layout deployment."
    },
    // AI Automation
    {
      id: 9,
      question: "How can AI automation modernize my business workflows?",
      answer: "By building custom generative engine integrations and machine learning flows, we convert repetitive structural tasks into hands-off instant operations."
    },
    {
      id: 10,
      question: "Can AI automation tools sync directly with our active CRM?",
      answer: "Yes, we integrate intelligent automated data bridges into your existing third-party platforms, marketing hubs, and management tools smoothly."
    },
    // Web Hosting
    {
      id: 11,
      question: "What type of server hosting structure do you provide?",
      answer: "We deliver secure, cloud-managed cluster infrastructures designed for high traffic handling capacity with lightning-fast speeds and localized CDN edge networks."
    },
    {
      id: 12,
      question: "Do your web hosting options include automated secure backups?",
      answer: "Yes, all hosting systems feature managed daily server images, real-time security scanning, active SSL validation, and maximum operational uptime protocols."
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
    <section className="relative z-10 w-full bg-[#06020a] text-white py-24 px-6 md:px-12 overflow-hidden border-t border-white/5 font-sans select-none">
      
      {/* 📥 Direct Google Fonts Injection for Syne */}
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght=700;800&display=swap" rel="stylesheet" />

      {/* 🌐 Background Grid Layer */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="absolute bottom-12 left-12 w-[600px] h-[400px] bg-purple-600/5 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start relative z-10">
        
        {/* 📋 Left Heading Content Block */}
        <div id="services-faq-left-content" className="lg:col-span-5 flex flex-col text-left lg:sticky lg:top-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-purple-300 bg-purple-500/10 px-3.5 py-1.5 rounded-full border border-purple-500/20 mb-4 w-fit capitalize">
            <span className="w-1.5 h-1.5 rounded-full bg-[#a855f7] shadow-[0_0_8px_#a855f7]" />
            Services Capabilities Hub
          </div>
          
          {/* Main Heading Modified */}
          <h2 
            style={syneStyle} 
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.15] text-white mb-6 font-syne capitalize"
          >
            Answering <br />
            Our Core <br />
            Digital Service <br />
            Ecosystem
          </h2>
          
          <p className="text-sm sm:text-base text-gray-400/90 leading-relaxed max-w-md font-light">
            We drive the vision—we engineer for the future. Explore detailed answers about our multi-platform solutions, technical integrations, AI workflows, and design infrastructures crafted tailored to your scaling needs.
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
                  <span 
                    style={syneStyle} 
                    className={`text-sm sm:text-base font-bold transition-colors duration-200 font-syne capitalize ${isOpen ? 'text-purple-400' : 'text-white/90 group-hover:text-white'}`}
                  >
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
          border-radius: 10px;
        }
      `}</style>
    </section>
  );
}