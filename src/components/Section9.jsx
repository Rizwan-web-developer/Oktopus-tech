"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function LogoGridSection() {
  const partnersData = [
    {
      id: 1,
      name: "BEYOND",
      logoUrl:
        "https://www.digitalgravity.ae/assets/svg/client/our-client/beyond.svg",
      href: "/case-study/beyond",
      text: "We provided them with a fully customized Website aiming to make their business thrive.",
    },
    {
      id: 2,
      name: "GBM",
      logoUrl:
        "https://www.digitalgravity.ae/assets/svg/client/our-client/gbm.svg",
      href: "/case-study/gbm",
      text: "Delivered state-of-the-art enterprise solution architectures tailored to their ecosystem.",
    },
    {
      id: 3,
      name: "skillbridge ACADEMY",
      logoUrl:
        "https://www.digitalgravity.ae/assets/svg/client/our-client/skillbridge-academy.svg",
      href: "/case-study/skillbridge",
      text: "Our expert developer created a website for their streamlined education process.",
    },
    {
      id: 4,
      name: "EMDAD",
      logoUrl:
        "https://www.digitalgravity.ae/assets/svg/client/our-client/imdaad.svg",
      href: "/case-study/emdad",
      text: "Developed and designed a fully customized website for an unbelievable user experience.",
    },
    {
      id: 5,
      name: "mediaPro INTERNATIONAL",
      logoUrl:
        "https://www.digitalgravity.ae/assets/svg/client/our-client/media-pro.svg",
      href: "/case-study/mediapro",
      text: "Our strategic layout engineering amplified their global media tracking operations.",
    },
    {
      id: 6,
      name: "SANAD",
      logoUrl:
        "https://www.digitalgravity.ae/assets/svg/client/our-client/sanad-abu-dhabi.svg",
      href: "/case-study/sanad",
      text: "Our website design and development services helped them to showcase their brand.",
    },
    {
      id: 7,
      name: "GOVERNMENT DEPT",
      logoUrl:
        "https://www.digitalgravity.ae/assets/svg/client/our-client/sharjah-fdi-forum.svg",
      href: "/case-study/gov",
      text: "We built a bespoke website design and development for them.",
    },
    {
      id: 8,
      name: "ATMOSPHERE",
      logoUrl:
        "https://www.digitalgravity.ae/assets/svg/client/our-client/atmosphere-burj-khalifa.svg",
      href: "/case-study/atmosphere",
      text: "Crafted an immersive luxury portal matching their premium fine-dining aesthetics.",
    },
    {
      id: 9,
      name: "exa",
      logoUrl:
        "https://www.digitalgravity.ae/assets/svg/client/our-client/exa-porcelain.svg",
      href: "/case-study/exa",
      text: "Built a high-performance web solution optimized for extreme rapid scalability.",
    },
    {
      id: 10,
      name: "Terra Nexus",
      logoUrl:
        "https://www.digitalgravity.ae/assets/svg/client/our-client/america-ae.svg",
      href: "/case-study/terra-nexus",
      text: "Their website developed by us, helped them to maintain their brand value.",
    },
    {
      id: 11,
      name: "UNIVERSITY",
      logoUrl:
        "https://www.digitalgravity.ae/assets/svg/client/our-client/terra-nexus.svg",
      href: "/case-study/university",
      text: "We created a well-crafted and informative website for better conversion.",
    },
    {
      id: 12,
      text: "500+ Clients worldwide trust our premium elite production services.",
      isStatic: true,
    },
  ];

  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section className="relative z-10  w-full bg-[#06020a] text-white py-24 px-6 md:px-12 overflow-hidden">
      {/* 🌐 Exact Video Style Light White Grid Pattern Background */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Ambient Large Purple Soft Radial Light Core */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[450px] bg-purple-600/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Compact Bold Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-purple-300 bg-purple-500/10 px-4 py-1.5 rounded-full border border-purple-500/20 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#a855f7] shadow-[0_0_8px_#a855f7]" />
            Partners & Recognition
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight max-w-2xl leading-tight text-white">
            Five Stars, Backed by GCC Titans
          </h2>
        </div>

        {/* 🚀 Infinite Border Seamless Grid Matrix */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 border-t border-l border-white/10 bg-transparent rounded-2xl overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.5)]">
          {partnersData.map((item) => {
            const isHovered = hoveredId === item.id;

            // 500+ Clients Static Footer Box
            if (item.isStatic) {
              return (
                <div
                  key={item.id}
                  className="h-[165px] flex flex-col items-center justify-center p-4 text-center border-b border-r border-white/10 bg-white/[0.01] select-none"
                >
                  <span className="text-2xl font-bold text-purple-400 tracking-tight">
                    500+
                  </span>
                  <span className="text-[10px] font-semibold text-gray-400 tracking-widest uppercase mt-1">
                    Clients Worldwide
                  </span>
                </div>
              );
            }

            return (
              <div
                key={item.id}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="h-[165px] flex items-center justify-center relative cursor-pointer overflow-hidden border-b border-r border-white/10 bg-transparent group"
              >
                {/* 🖼️ LOGO IMAGE LAYER (Stays White, Shrinks & Moves Upwards on Hover) */}
                <motion.div
                  animate={{
                    scale: isHovered ? 0.55 : 0.8, // Default 0.8 structure, scales down cleanly on hover
                    y: isHovered ? -35 : 0, // Slides to top center as seen in your video clip
                    opacity: isHovered ? 0.5 : 0.85, // Keeps logo visible without clashing with the text
                  }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="w-full h-full flex items-center justify-center p-6 absolute inset-0 select-none pointer-events-none"
                >
                  <img
                    src={item.logoUrl}
                    alt={item.name}
                    className="max-w-[100%] max-h-[100%] object-contain brightness-0 invert"
                  />
                </motion.div>

                {/* 🔗 TEXT OVERLAY LINK (Fades in perfectly at the bottom half area) */}
                <Link
                  href={item.href}
                  className="absolute inset-0 w-full h-full p-4 flex flex-col justify-end items-center text-center z-10"
                >
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{
                      opacity: isHovered ? 1 : 0,
                      y: isHovered ? -12 : 5,
                    }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="text-[10.5px] sm:text-[11px] font-normal text-gray-300/90 leading-relaxed tracking-wide px-1"
                  >
                    {item.text}
                  </motion.p>
                </Link>

                {/* Bottom Border Accent Highlight Indicator Effect */}
                <div
                  className={`absolute bottom-0 left-0 right-0 h-[2px] bg-purple-500/80 transition-transform duration-300 origin-left ${
                    isHovered ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
