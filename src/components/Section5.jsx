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
      { id: 1, title: "Identity Craft: Minimalist Branding That Speaks volumes", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUezperPXvwcMyQPRLBqZUxlxosPBPkng_aQ&s", client: "Aura", services: "Brand Identity", industries: "Lifestyle" },
      { id: 2, title: "Premium Packaging: Unboxing Unique First Impressions", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTh6FLrgmZ6M9AfTGl72gDhwocbVTQlh_jsew&s", client: "Verve", services: "Packaging Art", industries: "Luxury Goods" },
      { id: 3, title: "Scroll-Stopping Visuals: Elevating Social Feeds Presentation", img: "https://i.pinimg.com/736x/d6/57/76/d6577653a054ca77171b2e33c2bb3fb4.jpg", client: "Pulse", services: "Social Assets", industries: "Marketing" },
      { id: 4, title: "Bold Typography: Modern Print & Editorial Layouts Showcase", img: "https://cdn.dribbble.com/userupload/17705055/file/original-cc5842bc974cb66f915ff17c5ba82559.jpg?resize=400x300", client: "Chronicle", services: "Print Design", industries: "Publishing" },
      { id: 5, title: "Master jeweller unlocks £1m in monthly revenue via assets", img: "https://cdn.dribbble.com/userupload/46258002/file/97c706bede39c5a0bc453608d2b6598b.png?format=webp&resize=400x300&vertical=center", client: "Queensmith", services: "Digital Art", industries: "Fashion & Luxury" },
      { id: 6, title: "Abstract 3D motion graphics render colorful concept modeling", img: "https://elements-resized.envatousercontent.com/elements-video-cover-images/a78f82d4-b44e-4151-9ca7-a4f2fadcb820/video_preview/video_preview_0000.jpg?w=500&cf_fit=cover&q=85&format=auto&s=de924a18b0950806c92057a11bead5ab0062a246c151c6e41fa1a7f9b962e3a0", client: "Nexus", services: "3D Motion", industries: "Entertainment" },
    ],
    SEO: [
      { id: 1, title: "Rank First: Dominating Search Engine Results Fast", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxB1UUheQGQmI4gucW4v8zSMyoQqvwTsR2jw&s", client: "Apex", services: "Technical SEO", industries: "SaaS" },
      { id: 2, title: "Keyword Mastery: Targeting the Right High Value Audience", img: "https://www.seoservices.com.au/wp-content/uploads/2024/09/SEO-keywords.jpg", client: "CoreCorp", services: "Keyword Research", industries: "Finance" },
      { id: 3, title: "Code Optimization: Speed & Structure for Google Search Architecture", img: "https://kontra.agency/wp-content/uploads/2023/11/website-speed-optimization-code2.jpg", client: "DevFlow", services: "Performance SEO", industries: "Tech Services" },
      { id: 4, title: "Local Domination: Connecting Brands with Nearby Customers Directly", img: "https://media.istockphoto.com/id/1363480730/photo/local-map-pin-marker-search.jpg?s=612x612&w=0&k=20&c=AFAa-Mbys77CM4g4HR1FWH3klnkJYmAYXbh7KJgKeK8=", client: "BistroGo", services: "Local SEO", industries: "Hospitality" },
      { id: 5, title: "Authority Boost: Building Backlinks That Matter Strategically", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROmo-IEsu5nRSOEf3g8JtDfnTGRFaIVhj6uw&s", client: "LinkPro", services: "Link Building", industries: "Digital Media" },
      { id: 6, title: "Data-Driven Success: Analytics & Traffic Growth Engineering Infrastructure", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdJRv_ysl8LTQDJg6xAIhG7YzZ7DyyAptgMw&s", client: "ScaleUp", services: "SEO Analytics", industries: "Enterprise" },
    ],
    SMM: [
      { id: 1, title: "Viral Velocity: Creating Content That Demands Worldwide Attention", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCd_SjmHoGmDNRNgg5i3xhOdI6N_2qxzBL2Q&s", client: "Buzzify", services: "Viral Campaigns", industries: "Consumer Tech" },
      { id: 2, title: "Brand Tribes: Fostering Loyal Online Communities On Everyday Feeds", img: "https://thumbs.dreamstime.com/b/happy-friends-laughing-together-joyful-men-showing-video-his-mobile-phone-friends-as-sit-together-laugh-group-118256177.jpg", client: "Kinship", services: "Community Management", industries: "D2C Brands" },
      { id: 3, title: "Influencer Synergy: Amplifying Voices That Matter Globally On Socials", img: "https://www.shutterstock.com/shutterstock/videos/3890357941/thumb/1.jpg?ip=x480", client: "TalentHub", services: "Influencer Marketing", industries: "Fashion" },
      { id: 4, title: "Precision Targeting: High-Converting Social Ad Funnel Implementations", img: "https://cdn.dribbble.com/userupload/47031270/file/b900d206881fbe29cb404672ac384a51.png", client: "ConvertX", services: "Paid Ads / SMM", industries: "E-Commerce" },
      { id: 4, title: "Visual Storytelling: Crafting an Irresistible Profile Aesthetic Layout", img: "https://i.pinimg.com/236x/26/5d/ea/265dea6656b59733f4d8fc1cbf652ca0.jpg", client: "Vivid", services: "Content Creation", industries: "Creative Agency" },
      { id: 6, title: "Social to Checkout: Turning Modern Double-Taps into Direct Digital Sales", img: "https://img.magnific.com/free-vector/progress-meter-set-line-flat_78370-10806.jpg?semt=ais_hybrid&w=740&q=80", client: "CartFlow", services: "Social Commerce", industries: "Retail" },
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