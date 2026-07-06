"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function FAQAccordionSection() {
  const faqList = [
    {
      id: 1,
      question: "What does a web development company do?",
      answer: "A web development company designs, builds, and maintains websites. They offer custom web development services to create websites tailored to a business’s unique needs."
    },
    {
      id: 2,
      question: "Why should I hire a professional web development agency?",
      answer: "Hiring a professional web development agency ensures your website is built with expertise, is SEO-friendly, and provides an exceptional user experience."
    },
    {
      id: 3,
      question: "What are custom web development services?",
      answer: "Custom web development services involve creating websites from scratch, tailored to your specific business requirements, rather than using pre-built templates."
    },
    {
      id: 4,
      question: "How long does it take to develop a website?",
      answer: "The timeline depends on the complexity of the project. A basic website may take 4-6 weeks, while more complex projects can take up to 6 months, approx."
    },
    {
      id: 5,
      question: "Does Oktopus-Tech offer website maintenance services?",
      answer: "Yes, our web development services include ongoing maintenance to ensure your website remains secure, up-to-date, and performs optimally."
    },
    {
      id: 6,
      question: "What is the cost of hiring a web development company?",
      answer: "The cost of hiring a web development company varies depending on the complexity of the project, the features required, and the level of customisation. On average, businesses can expect to invest anywhere from £2,000 to £20,000+ for a professionally developed website."
    },
    {
      id: 7,
      question: "Can a web development company help with SEO?",
      answer: "Yes, many web development companies, including ours, integrate SEO best practices into the development process. This includes creating SEO-friendly URLs, optimising site speed, and ensuring mobile responsiveness."
    },
    {
      id: 8,
      question: "What are the benefits of custom web development services over template-based websites?",
      answer: "Custom web development services offer tailored solutions that align with your brand and business goals. Unlike template-based websites, custom websites are unique, scalable, and designed to provide a better user experience."
    },
    {
      id: 9,
      question: "Can a web development company redesign an existing website?",
      answer: "Absolutely. A web development company can redesign your existing website to improve its functionality, design, and performance. This includes updating the layout, enhancing the user experience, and optimising for SEO."
    },
    {
      id: 10,
      question: "Can a web development company integrate third-party tools into my website?",
      answer: "Yes, a web development agency can integrate third-party tools like CRM systems, payment gateways, analytics platforms, and marketing automation tools into your website."
    },
    {
      id: 11,
      question: "What is the role of a web development team in a project?",
      answer: "A web development team typically includes developers, designers, project managers, and QA testers who collaborate to deliver a high-quality website that meets your business goals."
    },
    {
      id: 12,
      question: "Can a web development company help with website migration?",
      answer: "Yes, a web development agency can assist with migrating your website to a new platform or server, ensuring minimal downtime and no loss of data."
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
            FAQs Hub
          </div>
          
          {/* Main Heading */}
          <h2 
            style={syneStyle} 
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.15] text-white mb-6 font-syne capitalize"
          >
            Expert <br />
            Web Design & <br />
            Scalable <br />
            Development
          </h2>
          
          <p className="text-sm sm:text-base text-gray-400/90 leading-relaxed max-w-md font-light">
            We drive the vision—we engineer for the future. At Oktopus-Tech, we combine technical mastery with intelligent architectures to provide robust engineering, high-performance web systems, and custom UI/UX development.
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