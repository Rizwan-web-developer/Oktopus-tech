"use client";

import { useRef } from "react";
import { motion } from "framer-motion";

export default function StackedCardsSection() {
  const carouselRef = useRef(null);

  const industryCards = [
    { id: 1, title: "Real Estate", subtitle: "We offer more than just Web Development!", stat1: "10 +", stat1Label: "Years of experience in the web development.", stat2: "90 +", stat2Label: "Clients across various web development.", img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=600&auto=format&fit=crop" },
    { id: 2, title: "Health", subtitle: "We offer more than just Digital Marketing!", stat1: "10 +", stat1Label: "Years of experience in digital marketing.", stat2: "85 +", stat2Label: "Clients across various digital marketing.", img: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=600&auto=format&fit=crop" },
    { id: 3, title: "Fashion", subtitle: "We offer more than just E-Commerce!", stat1: "10 +", stat1Label: "Years of experience in e-commerce.", stat2: "65 +", stat2Label: "Clients across various e-commerce tracks.", img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=600&auto=format&fit=crop" },
    { id: 4, title: "Government", subtitle: "We offer more than just Mobile Apps!", stat1: "10 +", stat1Label: "Years of experience in infrastructure apps.", stat2: "75 +", stat2Label: "Clients across public sectors.", img: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?q=80&w=600&auto=format&fit=crop" },
    { id: 5, title: "Corporate", subtitle: "We offer more than just UI/UX Design!", stat1: "10 +", stat1Label: "Years of design strategy architecture.", stat2: "95 +", stat2Label: "Global entities served confidently.", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600&auto=format&fit=crop" },
    { id: 6, title: "Technology", subtitle: "We offer more than just AI Integration!", stat1: "10 +", stat1Label: "Years of advanced model fine-tuning.", stat2: "60 +", stat2Label: "Intelligent systems launched.", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=600&auto=format&fit=crop" }
  ];

  return (
    <section className="relative w-full bg-[#06020a] pt-32 pb-48 px-6 md:px-12 overflow-hidden select-none">
      
      {/* Background Matrix Dotted Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 opacity-20" 
        style={{ 
          backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1px)`,
          backgroundSize: '28px 28px'
        }} 
      />

      {/* 📌 Main Parent Frame (90% width context) */}
      <div className="mx-auto w-[90%] relative z-10 flex flex-col items-center">
        
        {/* Title Hub */}
        <div className="w-full text-center mb-16 max-w-3xl">
          <span className="text-purple-400 font-bold capitalize tracking-widest text-xs sm:text-sm mb-3 block font-sans">
            Industries We Serve
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold capitalize tracking-tight text-white leading-tight font-syne">
            Our Business Verticals
          </h1>
        </div>

        {/* 🎢 Horizontal Drag Track Content Frame */}
        <div 
          ref={carouselRef} 
          className="w-full overflow-hidden cursor-grab active:cursor-grabbing py-4"
        >
          <motion.div 
            drag="x"
            dragConstraints={carouselRef}
            className="flex gap-6 w-max flex-nowrap"
          >
            {industryCards.map((card) => (
              <div 
                key={card.id}
                className="w-[calc(90vw-32px)] sm:w-[320px] md:w-[calc(45vw-24px)] lg:w-[calc(30vw-32px)] xl:max-w-[360px] rounded-[24px] bg-[#120b1e]/90 border border-white/10 p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.6)] flex flex-col justify-start backdrop-blur-xl h-[490px] flex-shrink-0 transition-all duration-300 hover:border-purple-500/30"
              >
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold capitalize text-white tracking-tight mb-2 truncate font-syne">
                    {card.title}
                  </h2>
                  <p className="text-purple-400 font-bold text-[11px] mb-6 capitalize tracking-wider line-clamp-1 font-sans">
                    {card.subtitle}
                  </p>
                  
                  {/* Dynamic Media Image Grid Frame */}
                  <div className="w-full h-[180px] rounded-xl overflow-hidden relative shadow-md mb-6">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#120b1e]/50 via-transparent to-transparent z-10 pointer-events-none" />
                    <img
                      src={card.img}
                      alt={card.title}
                      className="w-full h-full object-cover pointer-events-none"
                      loading="lazy"
                    />
                  </div>

                  {/* Core Stats Modules */}
                  <div className="flex flex-col gap-4 border-l-2 border-purple-500/30 pl-4 font-sans">
                    <div>
                      <span className="text-3xl font-bold text-white">{card.stat1}</span>
                      <p className="text-[11px] text-gray-400 font-medium line-clamp-1 capitalize">{card.stat1Label}</p>
                    </div>
                    <div>
                      <span className="text-3xl font-bold text-white">{card.stat2}</span>
                      <p className="text-[11px] text-gray-400 font-medium line-clamp-1 capitalize">{card.stat2Label}</p>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}