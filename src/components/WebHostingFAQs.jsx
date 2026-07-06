"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function WebHostingFAQs() {
  const faqList = [
    {
      id: 1,
      question: "What exactly is NVMe SSD hosting, and why is it faster?",
      answer: "NVMe (Non-Volatile Memory Express) is a storage protocol designed explicitly for high-speed solid-state drives. Unlike traditional SATA drives, NVMe offers up to 10x faster data read/write speeds, translating to instant database responses and minimal website loading times."
    },
    {
      id: 2,
      question: "How do you guarantee a 99.99% network uptime loop?",
      answer: "Our hosting infrastructure relies on isolated multi-region cloud clusters with automatic failovers. If one hardware node encounters a routine error, traffic routes immediately to an active mirror instance without interrupting your operations."
    },
    {
      id: 3,
      question: "Is a free SSL certificate included with every host deployment?",
      answer: "Yes, absolutely. We automatically provision and renew Let's Encrypt Wildcard SSL certificates for all primary domains and connected subdomains to maintain strict end-to-end data encryption."
    },
    {
      id: 4,
      question: "What type of DDoS shield and server protection do you use?",
      answer: "We deploy dedicated Layer 3, 4, and 7 hardware firewalls alongside continuous live scrubbing engines. This system filters out malicious traffic and automated botnets long before they can reach or impact your web resources."
    },
    {
      id: 5,
      question: "Can I easily migrate my website from another host?",
      answer: "Yes! We offer zero-downtime migration services. Our team shifts your files, relational databases, and active email inboxes seamlessly without breaking your operational live status."
    },
    {
      id: 6,
      question: "How often are snapshots and data backups processed?",
      answer: "We execute automated point-in-time snapshots every 24 hours. These recovery points are kept in secondary, isolated storage environments for up to 30 days, ready for instance restoration if custom script errors occur."
    },
    {
      id: 7,
      question: "What is the core difference between Shared and Managed VPS hosting?",
      answer: "Shared hosting shares hardware pool allocations among multiple accounts. A Managed VPS provides a fully isolated partition with dedicated virtual CPU cores, ram blocks, and system scripts managed completely by our tech team."
    },
    {
      id: 8,
      question: "Do your cloud infrastructures support staging and DevOps features?",
      answer: "Yes, our environments are ready for deployment automation. We provide clean staging environments, Git source control webhooks, custom SSH keys, and support for multi-version PHP, Node.js, and Python application deployment."
    },
    {
      id: 9,
      question: "How does resource scaling work if my traffic increases suddenly?",
      answer: "Our flexible billing and cloud dashboards allow for dynamic resource upgrades. You can increase database space, bandwidth limits, or active RAM loops immediately from your control area without forcing a system reboot."
    },
    {
      id: 10,
      question: "What level of priority tech support do you provide?",
      answer: "Our senior DevOps technicians are available 24/7/365. We manage server anomalies, coordinate performance diagnostics, and monitor network infrastructure continuously so your application layer remains consistently stable."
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
            Infrastructure Queries
          </div>
          <h2 style={syneStyle} className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.15] text-white mb-6 capitalize font-syne">
            Cloud <br />
            Performance & <br />
            Data Hosting <br />
            Architecture
          </h2>
          <p className="text-sm sm:text-base text-gray-400/90 leading-relaxed max-w-md font-light">
            We operate automated server architectures built for absolute platform stability. At Oktopus-Tech, we combine NVMe enterprise storage hardware with global edge protection to give your applications fast response layers and zero operational downtime.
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