"use client";

import { motion } from "framer-motion";

const fadeInUp = {
  hidden: {
    opacity: 0,
    y: 10,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 1, 0.5, 1],
    },
  },
};

export default function WebDesignHero() {
  return (
    <main className="flex flex-col z-10 items-center bg-black text-white px-4 text-center pt-0 font-poppins sans-serif">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
        variants={{
          visible: { transition: { staggerChildren: 0.2 } },
        }}
        className="flex flex-col items-center gap-0 max-w-4xl"
      >
        {/* 1. Top Tagline */}
        <motion.div
          variants={fadeInUp}
          className="flex items-center gap-2 text-sm md:text-base font-medium tracking-wide text-gray-300 font-poppins sans-serif capitalize"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#a855f7] shadow-[0_0_12px_#a855f7]" />
          What We Do
        </motion.div>

        {/* 2. Main Heading (Fixed Hardcoded Caps to Proper Capitalized Syntax) */}
        <motion.h1
          variants={fadeInUp}
          className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight leading-tight md:leading-snug max-w-3xl font-syne capitalize mt-4 mb-6"
        >
          Trusted by today’s leading <br className="hidden sm:inline" /> brands—and tomorrow’s icons.
        </motion.h1>

        {/* 3. Sub-heading / Description Paragraph Element */}
        <motion.p
          variants={fadeInUp}
          className="text-sm sm:text-base md:text-lg text-gray-400 tracking-tight leading-tight md:leading-snug max-w-3xl font-poppins sans-serif first-letter:capitalize"
        >
          Delivering business value and strategic wins across a variety of industries. We are proud to be a digital solutions partner for global brands and a top custom software development company.
        </motion.p>
        
      </motion.div>
    </main>
  );
}