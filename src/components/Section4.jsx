"use client";

import { motion } from "framer-motion";

export default function GlobalPresenceBar() {
  const countries = ["UK", "Pakistan"];

  const barVariant = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 1, 0.5, 1],
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariant = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
  };

  return (
    <div className="w-full  py-5  flex justify-center px-4 z-10">
      {/* Width ko 'max-w-3xl' kiya hai taaki compact lage aur corners 'rounded-2xl' hain */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
        variants={barVariant}
        className="w-full max-w-lg rounded-2xl border border-gray-800/60 bg-gradient-to-r bg-gradient-to-r from-fuchsia-600/30 via-purple-900/40 to-[#09090b] px-6 py-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]"
      >
        {/* Left Side: Title */}
        <motion.div
          variants={itemVariant}
          className="text-white text-base md:text-md font-light tracking-wide whitespace-nowrap"
        >
          Our Global Presence
        </motion.div>

        {/* Middle Vertical Divider */}
        <div className="hidden md:block h-6 w-[1px] bg-gradient-to-b from-transparent via-gray-700 to-transparent mx-2" />

        {/* Right Side: Countries List */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 md:gap-x-8 gap-y-2 flex-1 md:justify-start">
          {countries.map((country, index) => (
            <motion.div
              key={index}
              variants={itemVariant}
              className="flex items-center gap-2 text-sm md:text-base text-gray-300 font-light hover:text-white transition-colors duration-200"
            >
              {/* Glowing Purple Dot */}
              <span className="w-2 h-2 rounded-full bg-[#a855f7] shadow-[0_0_8px_#a855f7]" />
              {country}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
