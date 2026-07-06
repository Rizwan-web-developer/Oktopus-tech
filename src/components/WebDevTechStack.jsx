"use client";

import { motion } from "framer-motion";

export default function WebDevTechStack() {
  const technologies = [
    { name: "Python", src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/technology/python.svg", glowClass: "border-[#3773a5]/20 shadow-[0_0_15px_rgba(55,115,165,0.15)] group-hover:border-[#3773a5]/90 group-hover:shadow-[0_0_35px_rgba(55,115,165,0.6)]", bgGlow: "bg-[#3773a5]/10 group-hover:bg-[#3773a5]/35" },
    { name: "ASP.Net", src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/technology/asp-net.svg", glowClass: "border-[#1477c4]/20 shadow-[0_0_15px_rgba(20,119,196,0.15)] group-hover:border-[#1477c4]/90 group-hover:shadow-[0_0_35px_rgba(20,119,196,0.6)]", bgGlow: "bg-[#1477c4]/10 group-hover:bg-[#1477c4]/35" },
    { name: "HTML", src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/technology/html.svg", glowClass: "border-[#e34c26]/20 shadow-[0_0_15px_rgba(227,76,38,0.15)] group-hover:border-[#e34c26]/90 group-hover:shadow-[0_0_35px_rgba(227,76,38,0.6)]", bgGlow: "bg-[#e34c26]/10 group-hover:bg-[#e34c26]/35" },
    { name: "React", src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/technology/react.svg", glowClass: "border-[#61dafb]/20 shadow-[0_0_15px_rgba(97,218,251,0.15)] group-hover:border-[#61dafb]/90 group-hover:shadow-[0_0_35px_rgba(97,218,251,0.6)]", bgGlow: "bg-[#61dafb]/10 group-hover:bg-[#61dafb]/35" },
    { name: "Angular JS", src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/technology/angular.svg", glowClass: "border-[#df002c]/20 shadow-[0_0_15px_rgba(223,0,44,0.15)] group-hover:border-[#df002c]/90 group-hover:shadow-[0_0_35px_rgba(223,0,44,0.6)]", bgGlow: "bg-[#df002c]/10 group-hover:bg-[#df002c]/35" },
    { name: "C#", src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/technology/csharp.svg", glowClass: "border-[#9b2f95]/20 shadow-[0_0_15px_rgba(155,47,149,0.15)] group-hover:border-[#9b2f95]/90 group-hover:shadow-[0_0_35px_rgba(155,47,149,0.6)]", bgGlow: "bg-[#9b2f95]/10 group-hover:bg-[#9b2f95]/35" },
    { name: "PHP", src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/technology/php.svg", glowClass: "border-[#4f5b93]/20 shadow-[0_0_15px_rgba(79,91,147,0.15)] group-hover:border-[#4f5b93]/90 group-hover:shadow-[0_0_35px_rgba(79,91,147,0.6)]", bgGlow: "bg-[#4f5b93]/10 group-hover:bg-[#4f5b93]/35" },
    { name: "Ruby On Rails", src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/technology/ruby-on-rails.svg", glowClass: "border-[#cb3724]/20 shadow-[0_0_15px_rgba(203,55,36,0.15)] group-hover:border-[#cb3724]/90 group-hover:shadow-[0_0_35px_rgba(203,55,36,0.6)]", bgGlow: "bg-[#cb3724]/10 group-hover:bg-[#cb3724]/35" },
    { name: "Swift", src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/technology/swift.svg", glowClass: "border-[#f05123]/20 shadow-[0_0_15px_rgba(240,81,35,0.15)] group-hover:border-[#f05123]/90 group-hover:shadow-[0_0_35px_rgba(240,81,35,0.6)]", bgGlow: "bg-[#f05123]/10 group-hover:bg-[#f05123]/35" },
    { name: "Go (Golang)", src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/technology/go-golang.svg", glowClass: "border-[#00add8]/20 shadow-[0_0_15px_rgba(0,173,216,0.15)] group-hover:border-[#00add8]/90 group-hover:shadow-[0_0_35px_rgba(0,173,216,0.6)]", bgGlow: "bg-[#00add8]/10 group-hover:bg-[#00add8]/35" },
    { name: "Javascript", src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/technology/javascript.svg", glowClass: "border-[#f7df1e]/20 shadow-[0_0_15px_rgba(247,223,30,0.15)] group-hover:border-[#f7df1e]/90 group-hover:shadow-[0_0_35px_rgba(247,223,30,0.6)]", bgGlow: "bg-[#f7df1e]/10 group-hover:bg-[#f7df1e]/35" },
    { name: "Laravel", src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/technology/laravel.svg", glowClass: "border-[#ff2d20]/20 shadow-[0_0_15px_rgba(255,45,32,0.15)] group-hover:border-[#ff2d20]/90 group-hover:shadow-[0_0_35px_rgba(255,45,32,0.6)]", bgGlow: "bg-[#ff2d20]/10 group-hover:bg-[#ff2d20]/35" },
  ];

  // 🎢 Infinite carousel components loop clone
  const infiniteCarouselItems = [...technologies, ...technologies, ...technologies];

  return (
    <section className="relative w-full bg-[#06020a] text-white py-28 overflow-hidden select-none">
      
      {/* 🌐 Subtle Background Dot Mesh */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 opacity-15" 
        style={{ 
          backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px)`,
          backgroundSize: '28px 28px',
          backgroundPosition: 'center center'
        }} 
      />

      {/* Atmospheric Top Radial Nodes */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-purple-950/15 rounded-full blur-[160px] pointer-events-none z-0" />

      <div className="w-full relative z-10 flex flex-col items-center text-center">
        
        {/* ✨ Main Titles */}
        <motion.h2 
          initial={{ opacity: 0, y: -15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-5 text-white  px-6"
        >
          Web Development Technology Stack
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-gray-400 max-w-2xl text-sm sm:text-base mb-24 font-medium leading-relaxed px-6"
        >
          We are experts with highly innovative and cutting-edge digital technology, built exclusively around your business vision.
        </motion.p>

        {/* 🎢 Smooth Horizontal Infinite Marquee Track */}
        <div className="relative w-full flex overflow-hidden before:absolute before:left-0 before:top-0 before:bottom-0 before:w-32 before:bg-gradient-to-r before:from-[#06020a] before:to-transparent before:z-30 after:absolute after:right-0 after:top-0 after:bottom-0 after:w-32 after:bg-gradient-to-l after:from-[#06020a] after:to-transparent after:z-30">
          
          <motion.div 
            className="flex gap-10 flex-nowrap whitespace-nowrap px-4 py-6"
            animate={{ x: ["0%", "-33.333%"] }}
            transition={{
              ease: "linear",
              duration: 32,
              repeat: Infinity,
            }}
          >
            {infiniteCarouselItems.map((tech, idx) => (
              <motion.div 
                key={idx} 
                whileHover={{ scale: 1.15 }} // 👈 Pure premium manual card pop zoom 
                transition={{ type: "spring", stiffness: 350, damping: 20 }}
                className="group flex flex-col items-center flex-shrink-0 w-[145px] sm:w-[170px] cursor-pointer"
              >
                {/* 🔲 Upper Glass Box (Glows dynamically intensify on hover) */}
                <div 
                  className={`relative w-full aspect-square bg-[#110b1c]/60 border rounded-[32px] flex items-center justify-center transition-all duration-300 backdrop-blur-xl overflow-hidden ${tech.glowClass}`}
                >
                  {/* Subtle Top Specular Lighting */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-transparent pointer-events-none" />

                  {/* Ambient Base Underglow Spotlight */}
                  <div className={`absolute -bottom-10 left-1/2 -translate-x-1/2 w-28 h-28 rounded-full blur-2xl pointer-events-none transition-all duration-300 ${tech.bgGlow}`} />

                  {/* 🖼️ S3 Logo Graphic Assets Integration */}
                  <div className="w-[52%] h-[52%] relative z-10 flex items-center justify-center">
                    <img 
                      src={tech.src} 
                      alt={`${tech.name} framework logo`} 
                      className="w-full h-full object-contain filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)] transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* 🏷️ Frame Title Element */}
                <span className="mt-5 text-[13px] sm:text-[14px] font-bold text-gray-400 group-hover:text-white tracking-wider font-sans transition-colors duration-300 uppercase">
                  {tech.name}
                </span>
              </motion.div>
            ))}
          </motion.div>

        </div>

      </div>
    </section>
  );
}