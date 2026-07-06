"use client";

import { motion } from "framer-motion";

export default function FeaturedSection() {
  const earthVariant = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 1.2,
        ease: [0.25, 1, 0.5, 1],
      },
    },
  };

  const logos = [
    { name: "ZAWYA", src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/home/client-3.svg" },
    { name: "GULF NEWS", src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/home/client-4.svg" },
    { name: "Khaleej Times", src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/home/client-6.svg" },
    { name: "arabianpost", src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/home/client-1.svg" },
    { name: "ALJAZEERA", src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/home/client-2.svg" },
  ];

  const duplicatedLogos = [...logos, ...logos, ...logos];

  return (
    <section className="relative w-full z-10  bg-black text-white flex flex-col items-center overflow-hidden pt-0 pb-10">
      
      {/* --- Earth Image Section --- */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.1 }}
        variants={earthVariant}
        className="relative w-full max-w-4xl flex justify-center px-4"
      >
        <img
          src="/globecurve.webp"
          alt="Globe Curve"
          className="w-[50%] h-auto object-contain select-none pointer-events-none"
        />
        
        {/* Glow Effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4/5 h-1/2 bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />
      </motion.div>

      {/* --- Infinite Moving Brands Section --- */}
      {/* Width ko 60% kiya aur screen par center karne ke liye 'mx-auto' lagaya hai */}
      <div className="w-full max-w-[90%] md:max-w-[60%] mx-auto mt-0  relative z-10 flex overflow-hidden">
        <motion.div
          className="flex whitespace-nowrap min-w-full items-center gap-16 md:gap-24 py-4"
          animate={{ x: [0, "-33.33%"] }}
          transition={{
            ease: "linear",
            duration: 25,
            repeat: Infinity,
          }}
        >
          {duplicatedLogos.map((logo, index) => (
            <div
              key={index}
              className="flex items-center justify-center min-w-[120px] md:min-w-[130px] h-12 opacity-50 hover:opacity-100 transition-opacity duration-300"
            >
              <span className="text-sm md:text-lg font-semibold tracking-wider uppercase text-gray-100">
                {logo.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

    </section>
  );
}