"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

export default function WorksSection() {
  const [activeTab, setActiveTab] = useState("Website");
  const categories = ["Website", "Graphic Designing", "SEO", "SMM"];

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["end end", "end start"]
  });

  const containerY = useTransform(scrollYProgress, [0, 1], ["0px", "-100px"]);

  const portfolioData = {
    Website: [
      { id: 1, title: "AsiaClick", img: "/AsiaClick.png",  services: "Development , Marketing", industries: "E-Commerce" },
      { id: 2, title: "JDMA Nursing", img: "/Nursing.png",  services: "Web Development", industries: "E-Commerce" },
      { id: 3, title: "MEKJ-Construction", img: "/MEKJ-Construction.png",  services: "Development", industries: "Construction" },
      { id: 4, title: "UtilitiesTech.png", img: "/UtilitiesTech.png",  services: "UI/UX, Development", industries: "IT" },
      { id: 5, title: "Orvanta Open College", img: "/Orvanta Open College.png",  services: "Web Development , SEO", industries: "Education" },
      { id: 6, title: "Urban Fasion Studio", img: "/Urban Fashion Studio.png",  services: "Development ,Graphic , SEO , Marketing", industries: "E-Commerce" },
    ],
    "Graphic Designing": [
      { id: 1, title: "Book Cover", img: "/book-cover.png",  services: "Designing", industries: "Marketing & Advertising" },
      { id: 2, title: "Social Media post", img: "/social-media-post.png",  services: "Designing", industries: "Advertising & Marketing" },
      { id: 3, title: "Logo Design", img: "/illustartive-logo.png",  services: "Designing", industries: "Brand Identity / Branding" },
      { id: 4, title: "Product Design", img: "/product-packaging.png",  services: "Designing", industries: "Package & Label Design." },
      { id: 5, title: "App Design", img: "/app-design.png",  services: "UI-UX Designing", industries: "Tech & Software Development" },
      { id: 6, title: "", img: "/animated-logo.gif",  services: "Animated Logo", industries: "local Buisness" },
    ],
    SEO: [
      { id: 1, title: "AsiaClick", img: "/AsiaClick.png",  services: "Development , Marketing", industries: "E-Commerce" },
      { id: 2, title: "JDMA Nursing", img: "/Nursing.png",  services: "Web Development", industries: "E-Commerce" },
      { id: 3, title: "MEKJ-Construction", img: "/MEKJ-Construction.png",  services: "Development", industries: "Construction" },
      { id: 4, title: "UtilitiesTech.png", img: "/UtilitiesTech.png",  services: "UI/UX, Development", industries: "IT" },
      { id: 5, title: "Orvanta Open College", img: "/Orvanta Open College.png",  services: "Web Development , SEO", industries: "Education" },
      { id: 6, title: "Urban Fasion Studio", img: "/Urban Fashion Studio.png",  services: "Development ,Graphic , SEO , Marketing", industries: "E-Commerce" },
    ],
    SMM: [
      { id: 1, title: "AsiaClick", img: "/AsiaClick.png",  services: "Development , Marketing", industries: "E-Commerce" },
      { id: 2, title: "JDMA Nursing", img: "/Nursing.png",  services: "Web Development", industries: "E-Commerce" },
      { id: 3, title: "MEKJ-Construction", img: "/MEKJ-Construction.png",  services: "Development", industries: "Construction" },
      { id: 4, title: "UtilitiesTech.png", img: "/UtilitiesTech.png",  services: "UI/UX, Development", industries: "IT" },
      { id: 5, title: "Orvanta Open College", img: "/Orvanta Open College.png",  services: "Web Development , SEO", industries: "Education" },
      { id: 6, title: "Urban Fasion Studio", img: "/Urban Fashion Studio.png",  services: "Development ,Graphic , SEO , Marketing", industries: "E-Commerce" },
    ],
  };

  const activeItems = portfolioData[activeTab] || portfolioData["Website"];

  return (
    <motion.section 
      ref={containerRef}
      style={{ y: containerY }}
      className="relative z-30 w-full bg-[#0b0513] -mb-15 text-white rounded-t-[40px] border-t border-purple-500/20 px-6 py-16 md:py-24 shadow-[0_-50px_100px_rgba(0,0,0,0.9)] font-poppins sans-serif"
    >
      {/* Top Center Shiny Light Ray */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-purple-400 to-transparent opacity-60 shadow-[0_1px_20px_rgba(168,85,247,0.8)]" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Navigation */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-white/5 pb-10 mb-12">
          <div>
            <div className="flex items-center gap-2 text-sm font-medium tracking-wide text-purple-300 mb-3 capitalize">
              <span className="w-2.5 h-2.5 rounded-full bg-[#a855f7] shadow-[0_0_12px_#a855f7]" />
              Our Work
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight max-w-xl leading-tight text-white/95 font-syne capitalize">
              10+ Years of Crafting <br /> Digital Breakthroughs
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 lg:max-w-2xl justify-start lg:justify-end">
            {categories.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative text-sm md:text-base font-medium tracking-wide transition-all duration-300 py-1 capitalize ${
                  activeTab === tab ? "text-white" : "text-gray-400/60 hover:text-white"
                }`}
              >
                <div className="flex items-center gap-1.5">
                  {activeTab === tab && <span className="text-[#a855f7] font-mono text-xs md:text-sm">↳</span>}
                  {tab}
                </div>
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTabLine"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-purple-500 to-fuchsia-400 mt-1 shadow-[0_0_10px_#a855f7]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Grid */}
        <div className="relative min-h-[600px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16"
            >
              {activeItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group cursor-pointer flex flex-col justify-between h-full border border-[#190f25] pl-5 pb-5 rounded-2xl"
                >
                  {/* IMAGE WRAPPER (Inner Overflow Masking Container) */}
                  <div className="relative w-full aspect-[4/3] overflow-hidden rounded-t-2xl pl-12  flex justify-end items-start">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-contain object-right-top transition-transform duration-500 ease-out group-hover:scale-110 origin-right-top"
                    />
                  </div>

                  {/* Content Area directly below the image */}
                  <div className="pt-6 flex flex-col justify-between flex-grow">
                    <h3 className="text-xl font-bold leading-snug tracking-tight text-white group-hover:text-purple-400 transition-colors duration-300 font-syne">
                      {item.title}
                    </h3>

                    {/* Divider Line with 20% rounding effect */}
                    <div className="w-full h-[1px] bg-white/10 rounded-[20%] mt-6 mb-4" />

                    {/* Meta Info */}
                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div className="flex flex-col gap-1">                        
                        <span className="text-gray-500 font-bold uppercase tracking-wider text-[10px] mt-2">Services</span>
                        <span className="text-purple-400 font-semibold">{item.services}</span>
                      </div>
                      
                      <div className="flex flex-col gap-1">
                        <span className="text-gray-500 font-bold uppercase tracking-wider text-[10px]">Industries</span>
                        <span className="text-gray-300 font-medium leading-relaxed">{item.industries}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </motion.section>
  );
}