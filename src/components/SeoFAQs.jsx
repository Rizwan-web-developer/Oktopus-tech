"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { RiQuestionLine } from "react-icons/ri";

export default function SeoFAQs() {
  const faqList = [
    {
      id: 1,
      question: "What are enterprise SEO services?",
      answer: "Enterprise SEO services are specialised SEO solutions designed for large businesses with complex websites, multiple locations, and global audiences. These services include technical SEO, content optimisation, and advanced analytics to improve search rankings and drive organic traffic."
    },
    {
      id: 2,
      question: "Why should I hire an enterprise SEO company?",
      answer: "An enterprise SEO company has the expertise, tools, and resources to handle the unique challenges of large-scale business. They provide customised strategies, advanced analytics, and ongoing support to ensure long-term success."
    },
    {
      id: 3,
      question: "How much do enterprise SEOs cost?",
      answer: "The enterprise SEO services vary based on the scope of work, website size, and specific goals. Most agencies offer customised pricing plans to fit your budget and needs perfectly."
    },
    {
      id: 4,
      question: "What makes a good enterprise SEO strategy?",
      answer: "A good enterprise SEO includes comprehensive keyword research, technical SEO audits, content optimisation, competitor analysis, and ongoing performance tracking. It should be scalable and aligned with your business objectives."
    },
    {
      id: 5,
      question: "How long does it take to see results from enterprise SEO?",
      answer: "While some improvements can be seen in a few months, enterprise SEO optimisation is a long-term strategy. Significant results typically appear within 6-12 months, depending on the competitiveness of your industry."
    },
    {
      id: 6,
      question: "What is the difference between regular SEO and enterprise SEO?",
      answer: "Regular SEO focuses on smaller-scale optimisation for individual websites, while enterprise SEO services are designed for large, complex websites with multiple pages, global audiences, and intricate site architectures. Enterprise SEO solutions involve advanced technical SEO, scalability, and strategies to meet the unique needs of large businesses."
    },
    {
      id: 7,
      question: "What industries benefit most from enterprise SEO services?",
      answer: "Industries with large websites, global operations, or high competition—such as e-commerce, finance, healthcare, travel, and technology—benefit significantly from enterprise SEO services. These industries require scalable, data-driven strategies to maintain visibility and drive organic traffic."
    },
    {
      id: 8,
      question: "Does enterprise SEO work for multilingual or global websites?",
      answer: "Yes! A skilled enterprise SEO company can implement global SEO strategies, including hreflang tags, localised content, and region-specific keyword targeting, to optimise multilingual and global websites for search engines."
    },
    {
      id: 9,
      question: "What tools do Enterprise SEO Experts use?",
      answer: "Enterprise SEO experts use advanced tools like Google Search Console, SEMrush, Ahrefs, Screaming Frog, and custom analytics platforms to conduct technical audits, track rankings, analyse competitors, and measure performance."
    },
    {
      id: 10,
      question: "How does enterprise SEO improve ROI for large businesses?",
      answer: "By driving high-quality organic traffic, reducing reliance on paid ads, and improving user experience, Enterprise SEO Solutions help large businesses achieve a higher ROI. Effective enterprise SEO optimisation also increases brand visibility and customer trust, leading to long-term revenue growth."
    },
    {
      id: 11,
      question: "What is included in an enterprise SEO audit?",
      answer: "An enterprise SEO audit includes a comprehensive analysis of your website’s technical health, content quality, backlink profile, and competitor performance. It identifies issues like crawl errors, duplicate content, and slow page speed, providing actionable recommendations for improvement."
    },
    {
      id: 12,
      question: "How often should enterprise SEO strategies be updated?",
      answer: "SEO is an ongoing process, and enterprise SEO strategies should be reviewed and updated regularly, typically every 3-6 months, to adapt to algorithm changes, industry trends, and evolving business goals."
    },
    {
      id: 13,
      question: "Can enterprise SEO services help with voice search optimisation?",
      answer: "Yes! A forward-thinking Enterprise SEO Agency can optimize your content for voice search by targeting conversational keywords, improving site speed, and ensuring your website is mobile-friendly."
    },
    {
      id: 14,
      question: "What metrics do enterprise SEO experts track?",
      answer: "Enterprise SEO experts track key metrics like organic traffic, keyword rankings, click-through rates (CTR), bounce rates, domain authority, and conversion rates to measure the success of your SEO campaigns."
    },
    {
      id: 15,
      question: "How do enterprise SEO solutions handle algorithm updates?",
      answer: "A reliable enterprise SEO company stays ahead of algorithm changes by continuously monitoring industry trends, updating strategies, and implementing best practices to ensure your website remains compliant and competitive."
    },
    {
      id: 16,
      question: "Do you offer ongoing support for enterprise SEO?",
      answer: "Yes, we provide ongoing support, including regular performance reviews, strategy updates, and technical optimisations, to ensure your enterprise SEO strategy delivers consistent results."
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
      transition: { staggerChildren: 0.03, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.35, ease: "easeOut" }
    }
  };

  return (
    <section className="relative z-10 w-full bg-black text-white py-24 px-6 md:px-12 overflow-hidden border-t border-white/5 select-none">
      
      {/* Background Decorative Radial Gradient */}
      <div className="absolute top-1/2 right-12 w-[500px] h-[500px] bg-purple-600/[0.02] blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start relative z-10">
        
        {/* 📋 Left Column Title Node */}
        <div className="lg:col-span-5 flex flex-col text-left lg:sticky lg:top-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-purple-400 uppercase bg-purple-500/10 px-3.5 py-1.5 rounded-full border border-purple-500/20 mb-4 w-fit">
            <RiQuestionLine size={12} /> Optimization Hub
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.15] text-white mb-6">
            Enterprise SEO <br />
            Optimized FAQs
          </h2>
          <p className="text-sm sm:text-base text-gray-400 font-light leading-relaxed max-w-md">
            Have structural questions about deploying large-scale crawling frameworks? Explore our comprehensive breakdown of metrics, algorithmic adaptations, and cross-border configurations.
          </p>
        </div>

        {/* 🛠️ Right Scrollable Accordions Panel Track */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="lg:col-span-7 w-full lg:max-h-[650px] overflow-y-auto pr-4 border-t border-white/10 custom-seo-scrollbar scroll-smooth"
        >
          {faqList.map((item) => {
            const isOpen = openFaqId === item.id;
            return (
              <motion.div 
                key={item.id}
                variants={itemVariants}
                className="w-full border-b border-white/5 bg-transparent"
              >
                <button
                  onClick={() => toggleAccordion(item.id)}
                  className="w-full py-5 flex items-center justify-between text-left gap-4 group cursor-pointer focus:outline-none"
                >
                  <span className={`text-sm sm:text-base font-medium transition-colors duration-200 ${isOpen ? 'text-purple-400' : 'text-white/80 group-hover:text-white'}`}>
                    {item.question}
                  </span>
                  
                  <div className="relative w-5 h-5 flex items-center justify-center flex-shrink-0">
                    <span className="absolute w-3.5 h-[1.5px] bg-white rounded-full transition-transform duration-300" />
                    <span className={`absolute w-[1.5px] h-3.5 bg-white rounded-full transition-transform duration-300 ${isOpen ? 'scale-y-0 rotate-90' : 'scale-y-100'}`} />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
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
        .custom-seo-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-seo-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.01);
          border-radius: 10px;
        }
        .custom-seo-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(168, 85, 247, 0.15);
          border-radius: 10px;
        }
        .custom-seo-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(168, 85, 247, 0.4);
        }
      `}</style>
    </section>
  );
}