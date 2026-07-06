"use client";

import { motion } from "framer-motion";

export default function CoreValuesStickySection() {
  // 🛠️ Highly Integrated Structured Data with Individual Glow Profiles
  const coreData = [
    { title: "Leadership", desc: "We use our experience to lead with purpose, inspire action, and create lasting progress.", glowClass: "border-purple-500/30 hover:shadow-[0_0_35px_rgba(168,85,247,0.25)] hover:border-purple-500/60" },
    { title: "Passion", desc: "We put heart into everything we do, fueling our work with relentless energy and unwavering purpose.", glowClass: "border-pink-500/30 hover:shadow-[0_0_35px_rgba(236,72,153,0.25)] hover:border-pink-500/60" },
    { title: "Transparency", desc: "We build trust through honesty and clear communication across teams, projects, and relationships.", glowClass: "border-blue-500/30 hover:shadow-[0_0_35px_rgba(59,130,246,0.25)] hover:border-blue-500/60" },
    { title: "Creativity", desc: "We think outside the box to create bold, innovative ideas that drive lasting impact.", glowClass: "border-cyan-500/30 hover:shadow-[0_0_35px_rgba(6,182,212,0.25)] hover:border-cyan-500/60" },
    { title: "Excellence", desc: "We push boundaries to deliver our best and exceed expectations with every outcome.", glowClass: "border-indigo-500/30 hover:shadow-[0_0_35px_rgba(99,102,241,0.25)] hover:border-indigo-500/60" },
    { title: "Fun", desc: "We believe in fun that sparks innovation, turning challenges into energizing and joyful experiences.", glowClass: "border-emerald-500/30 hover:shadow-[0_0_35px_rgba(16,185,129,0.25)] hover:border-emerald-500/60" }
  ];

  return (
    <section className="relative w-full bg-[#06020a] text-white py-28 px-6 md:px-12 overflow-hidden select-none font-syne">
      
      {/* 🌐 Digital Tech Dotted Grid Background Matrix */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 opacity-20" 
        style={{ 
          backgroundImage: `
            radial-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1px), 
            linear-gradient(to right, rgba(255, 255, 255, 0.01) 1px, transparent 1px), 
            linear-gradient(to bottom, rgba(255, 255, 255, 0.01) 1px, transparent 1px)
          `,
          backgroundSize: '24px 24px, 48px 48px, 48px 48px',
          backgroundPosition: 'center center'
        }} 
      />

      {/* 🌌 Atmospheric Center Deep Blur Nodes */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-purple-900/10 rounded-full blur-[150px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col items-center">
        
        {/* ✨ TOP BLOCK: Main Headings Segment */}
        <div className="w-full flex flex-col items-center text-center mb-20 max-w-3xl">
          <motion.span 
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-purple-400 font-bold uppercase tracking-widest text-xs sm:text-sm mb-4 block font-syne"
          >
            Our Strategy & Framework
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: -15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl font-bold text-white  tracking-wider font-syne group-hover:text-purple-300 transition-colors duration-300"
          >
            What Moves and Defines Us
          </motion.h2>
        </div>

        {/* 🛠️ BOTTOM BLOCK: Premium Glass Prism Container Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch justify-center">
          {coreData.map((point, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className={`group relative flex flex-col items-start justify-between p-8 bg-[#110b1c]/40 border rounded-[28px] cursor-pointer transition-all duration-500 backdrop-blur-xl ${point.glowClass}`}
            >
              {/* Internal Multi-Layer Prism Flare */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-transparent pointer-events-none rounded-[28px]" />
              <div className="absolute inset-0 bg-gradient-to-b from-white/[0.01] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[28px]" />

              {/* Core Text Elements */}
              <div className="w-full flex flex-col items-start relative z-10">
                {/* Visual Bullet Connector */}
                <div className="flex items-center gap-3 mb-5">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.8)]" />
                  <h3 className="text-lg sm:text-xl font-black text-white uppercase tracking-wider font-syne group-hover:text-purple-300 transition-colors duration-300">
                    {point.title}
                  </h3>
                </div>

                <p className="text-sm text-gray-400 font-medium leading-relaxed group-hover:text-gray-300 transition-colors duration-300 capitalize font-sans">
                  {point.desc}
                </p>
              </div>

              {/* Decorative Corner Prism Edge Reflection */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-white/[0.05] to-transparent rounded-tr-[28px] pointer-events-none" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}