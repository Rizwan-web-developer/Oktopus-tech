"use client";

import { motion } from "framer-motion";

export default function PartnersSection() {
  // Top row logos with original colors (Kept exactly as requested)
  const upperRowBrands = [
    { name: "CNBC", logo: "https://images.seeklogo.com/logo-png/3/1/cnbc-logo-png_seeklogo-32648.png" },
    { name: "Clutch", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQX47CJY2LAC3WqyOgbviOnQaTmdeQbRFW51oqCxA-HDw&s=10" },
    { name: "Facebook", logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg" },
    { name: "Forbes", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjKzxV8LxNAdQkSMI_Vua1m4VrSmunex5amYfWzNWdhg&s=10" },
    { name: "Entrepreneur", logo: "https://assets.entrepreneur.com/static/1413842518-entrepreneur-logo.jpg" },
    { name: "Bloomberg", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTa3Tr_Hjd6YAftvVmChqBR0KvMab1zg5catowJcdECTA&s=10" }
  ];

  // Bottom row logos with original colors (Kept exactly as requested)
  const lowerRowBrands = [
    { name: "HubSpot Elite", logo: "https://upload.wikimedia.org/wikipedia/commons/3/3f/HubSpot_Logo.svg" },
    { name: "Snapchat Partner", logo: "https://upload.wikimedia.org/wikipedia/en/c/c4/Snapchat_logo.svg" },
    { name: "Instagram", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAfDHLEBApWX-CTjkTIzClXtIv-pFgjTbgHaKrqL-d-vjsHrqh78EW6r1w&s=10" }, 
    { name: "Tiktok", logo: "https://img.magnific.com/premium-vector/tik-tok-logo_578229-290.jpg?semt=ais_hybrid&w=740&q=80" },
    { name: "Twitter", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXYY1ddQAX31Ch28LJ7yE1RUmWgYsDgmnKdBDBDIfziA&s=10" },
  ];

  const marqueeVariantsLeft = {
    animate: {
      x: [0, -1000],
      transition: {
        x: { repeat: Infinity, repeatType: "loop", duration: 25, ease: "linear" },
      },
    },
  };

  const marqueeVariantsRight = {
    animate: {
      x: [-1000, 0],
      transition: {
        x: { repeat: Infinity, repeatType: "loop", duration: 25, ease: "linear" },
      },
    },
  };

  return (
    <section className="relative z-10 w-full bg-[#000000] text-white py-24 overflow-hidden font-poppins sans-serif">
      
      {/* 🌟 Heading ke peeche background light glow effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-gradient-to-b from-purple-600/20 via-purple-900/5 to-transparent blur-[80px] pointer-events-none z-0" />

      {/* Header Container */}
      <div className="max-w-7xl mx-auto px-4 mb-16 flex flex-col items-center relative z-10">
        <div className="flex items-center gap-2 text-sm font-medium tracking-wide text-purple-300 mb-3 bg-purple-500/10 px-4 py-1.5 rounded-full border border-purple-500/20 shadow-[0_0_15px_rgba(168,85,247,0.15)] font-poppins sans-serif capitalize">
          <span className="w-2 h-2 rounded-full bg-[#a855f7] shadow-[0_0_10px_#a855f7]" />
          Partners & recognition
        </div>
      </div>

      {/* Seamless Marquee Loop */}
      <div className="flex flex-col gap-6 w-full relative mask-gradient z-10">
        
        {/* TOP ROW (Left) */}
        <div className="flex overflow-hidden w-full">
          <motion.div className="flex gap-6 whitespace-nowrap pr-6" variants={marqueeVariantsLeft} animate="animate">
            {[...upperRowBrands, ...upperRowBrands, ...upperRowBrands].map((brand, idx) => (
              <div
                key={`up-${idx}`}
                className="w-[150px] h-[130px] flex-shrink-0 bg-[#333336] border border-white/10 rounded-2xl flex items-center justify-center p-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.03)] hover:border-purple-500/30 transition-all duration-300 group"
              >
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="max-w-full max-h-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            ))}
          </motion.div>
        </div>

        {/* BOTTOM ROW (Right) */}
        <div className="flex overflow-hidden w-full">
          <motion.div className="flex gap-6 whitespace-nowrap pr-6" variants={marqueeVariantsRight} animate="animate">
            {[...lowerRowBrands, ...lowerRowBrands, ...lowerRowBrands].map((brand, idx) => (
              <div
                key={`down-${idx}`}
                className="w-[150px] h-[130px] flex-shrink-0 bg-[#333336] border border-white/10 rounded-2xl flex items-center justify-center p-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.03)] hover:border-purple-500/30 transition-all duration-300 group"
              >
                {brand.name.includes("MENA") ? (
                  <div className="text-center text-xs font-mono text-purple-300 border border-purple-500/30 bg-purple-500/5 px-3 py-2 rounded-xl">
                    {brand.name} Winner
                  </div>
                ) : (
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className="max-w-full max-h-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                )}
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        .mask-gradient {
          mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
        }
      `}</style>
    </section>
  );
}