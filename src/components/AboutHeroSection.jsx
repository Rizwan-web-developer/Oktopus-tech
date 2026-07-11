"use client";

import { motion } from "framer-motion";

export default function AboutHeroSection() {
  // Array updated with specific S3 production SVG source links
  const brands = [
    {
      label: "arabianpost",
      src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/client-logo/arabianpost.svg",
    },
    {
      label: "GULF NEWS",
      src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/client-logo/gulf-news.svg",
    },
    {
      label: "Khaleej Times",
      src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/client-logo/khalej-times.svg",
    },
    {
      label: "ZAWYA",
      src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/client-logo/zawya.svg",
    },
    {
      label: "ALJAZEERA",
      src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/client-logo/al-jazeera.svg",
    },
    // Duplicated set for seamless infinite marquee loop tracking
    {
      label: "arabianpost",
      src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/client-logo/arabianpost.svg",
    },
    {
      label: "GULF NEWS",
      src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/client-logo/gulf-news.svg",
    },
    {
      label: "Khaleej Times",
      src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/client-logo/khalej-times.svg",
    },
    {
      label: "ZAWYA",
      src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/client-logo/zawya.svg",
    },
    {
      label: "ALJAZEERA",
      src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/client-logo/al-jazeera.svg",
    },
  ];

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-between bg-[#06020a] text-white overflow-hidden pt-32 pb-12 px-6 md:px-12">
      {/* 🎥 Edge-to-Edge Full Screen Background Video */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="w-full h-full object-cover pointer-events-none select-none"
        >
          <source src="/abouthero.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* 🌐 Subtle Grid Overlay for Tech Vibe */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none z-1"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      {/* 🎯 Content Section with Left and Right Extreme Placements */}
      <div className="w-full flex flex-col lg:flex-row items-start justify-between relative z-10 my-auto gap-12">
        {/* 📋 Left Side Block - Tight to left with ml-[10px] */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col text-left max-w-xl ml-[10px]"
        >
          <span className="text-purple-400 font-bold uppercase tracking-widest text-xs mb-3 block font-sans">
            Our Journey
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-5xl font-bold tracking-tight leading-[1.1] text-white uppercase drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)] font-syne">
            From The Ultimate <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-300">
              #1 Tech Nerds
            </span>{" "}
            <br />
            to a Global Force
          </h1>
        </motion.div>

        {/* 🛠️ Right Side Block - Strict 40% Width and mr-[10px] */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="w-full lg:w-[30%] flex flex-col items-start lg:items-end text-left mr-[10px] lg:ml-auto"
        >
          <p className="text-sm sm:text-base md:text-lg text-gray-200 font-semibold leading-relaxed mb-6 drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)] capitalize font-sans">
            With 10+ years of experience, 500+ clients, 50+ expert developers,
            and a dedicated global team, Oktopus Tech stands as a premier
            digital transformation and marketing agency driving impact across
            Pakistan and the United Kingdom. We deliver efficient web, mobile,
            and digital solutions powered by innovative AI.
          </p>

          <p className="text-xs sm:text-sm text-gray-400 font-medium leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)] capitalize font-sans">
            Marking our footprints deeply across the PK and UK regions, we are
            rapidly expanding our modern tech frameworks worldwide—empowering
            global brands to build, scale, and lead confidently in the digital
            age.
          </p>
        </motion.div>
      </div>

      {/* 🏆 Bottom Row: Infinite Loop Brand Scrolling Marquee */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="w-full relative z-10 mt-auto overflow-hidden pt-6"
      >
        <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-6 text-left ml-[10px] font-sans">
          As Featured In / Our Trusted Partners
        </p>

        {/* Infinite Horizontal Animation Slider Wrapper Container */}
        <div className="relative w-full flex items-center overflow-hidden">
          {/* Side Fading Overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#06020a] to-transparent z-20 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#06020a] to-transparent z-20 pointer-events-none" />

          <motion.div
            className="flex gap-20 whitespace-nowrap items-center pr-20"
            animate={{ x: [0, -1200] }}
            transition={{
              ease: "linear",
              duration: 25,
              repeat: Infinity,
            }}
          >
            {brands.map((brand, idx) => (
              <img
                key={idx}
                src={brand.src}
                alt={brand.label}
                className="h-7 sm:h-8 md:h-9 object-contain opacity-50 hover:opacity-100 transition-opacity duration-300 filter brightness-0 invert flex-shrink-0 select-none pointer-events-none"
              />
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
