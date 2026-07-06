"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function ClientTestimonials() {
  const [containerHeight, setContainerHeight] = useState(0);
  const trackRef = useRef(null);

  const testimonialsLeft = [
    {
      id: 1,
      title: "Website Experience",
      text: "Thank you for the excellent development on the website. The website is highly responsive, and everyone who visited loves the design. Shariq paid close attention to our requirements."
    },
    {
      id: 2,
      title: "The Success of EMDAD's Website",
      text: "Just writing to express our appreciation to Oktopus-Tech and their team for efforts that contributed to the success of the EMDAD website at its launch. A special thanks to Aashir."
    },
    {
      id: 3,
      title: "Sleek and Smooth Experience",
      text: "Everything went so smoothly, we loved the website, and everyone was completely amazed by it. The few hiccups that happened due to miscommunication were managed brilliantly."
    }
  ];

  const testimonialsRight = [
    {
      id: 4,
      title: "Smooth Sailing",
      text: "A big thanks to Wasi, the project manager at Deep Water Marine's website. After the first draft, we were asked for feedback and suggested some changes. They clearly understand what we ask for."
    },
    {
      id: 5,
      title: "Terra Nexus Experience",
      text: "I just wanted to thank you for the time and effort spent on the Terra Nexus website. The website received so much positive feedback from everyone who used it, from design to functionality."
    },
    {
      id: 6,
      title: "Great Execution",
      text: "The delivery timeline was spot on and their communication structure kept us updated daily. Super happy with how the layout and components behave on mobile displays."
    }
  ];

  const loopLeft = [...testimonialsLeft, ...testimonialsLeft, ...testimonialsLeft];
  const loopRight = [...testimonialsRight, ...testimonialsRight, ...testimonialsRight];

  useEffect(() => {
    if (trackRef.current) {
      setContainerHeight(trackRef.current.scrollHeight / 3);
    }
  }, []);

  return (
    <section className="relative w-full bg-[#0c0c12] py-20 px-6 md:px-12 overflow-hidden select-none">
      
      {/* 🌟 Ambient Prism Glows - Adjusted for Dark Background */}
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-purple-900/20 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute bottom-1/4 right-10 w-[350px] h-[350px] bg-indigo-900/20 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute top-1/3 right-1/3 w-[300px] h-[300px] bg-pink-900/10 rounded-full blur-[100px] pointer-events-none z-0" />

      {/* Dark Mesh Texture */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 opacity-20" 
        style={{ 
          backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }} 
      />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
        
        {/* LEFT COLUMN: Texts changed to Light/White */}
        <div className="md:col-span-4 text-left pr-4 lg:-ml-10">
          <span className="text-purple-400 font-bold capitalize tracking-widest text-xs mb-3 block font-sans">
            Client Testimonials
          </span>
          <h2 className="text-4xl md:text-4xl font-bold capitalize tracking-tight text-white leading-tight font-syne">
            See Our <br /> Testimonials
          </h2>
          <p className="text-sm text-slate-400 font-medium mt-4 leading-relaxed max-w-xs font-sans">
            An outstanding experience that speaks volumes about their commitment to excellence.
          </p>
        </div>

        {/* RIGHT COLUMN: Mask modified for flawless dark layout integration */}
        <div className="md:col-span-8 h-[550px] grid grid-cols-1 sm:grid-cols-2 gap-6 relative overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]">
          
          {/* TRACK 1: Moving UPWARD */}
          <div className="overflow-hidden h-full w-full py-2">
            <motion.div
              ref={trackRef}
              className="flex flex-col gap-6"
              animate={containerHeight > 0 ? { y: [0, -containerHeight] } : {}}
              transition={{
                ease: "linear",
                duration: 28,
                repeat: Infinity,
                }}
              whileHover={{ animationPlayState: "paused" }}
            >
              {loopLeft.map((item, index) => (
                <div
                  key={`left-${item.id}-${index}`}
                  className="w-full min-h-[195px] rounded-[24px] bg-white/[0.03] border border-white/10 p-6 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] backdrop-blur-[16px] flex flex-col justify-between relative group transition-all duration-300 hover:bg-white/[0.07] hover:border-purple-500/40 hover:shadow-[0_20px_40px_-15px_rgba(168,85,247,0.15)]"
                >
                  <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-gradient-to-b from-purple-500 to-indigo-500 opacity-40 group-hover:opacity-100 transition-opacity rounded-l-[24px]" />
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-md font-bold text-white tracking-tight line-clamp-1 capitalize font-syne">{item.title}</h3>
                      <span className="text-purple-400/40 font-serif text-3xl leading-none block select-none">“</span>
                    </div>
                    <p className="text-xs text-slate-300 font-medium leading-relaxed font-sans">{item.text}</p>
                  </div>
                  <div className="pt-3 mt-4 border-t border-white/10 flex items-center justify-between font-sans">
                    <div className="w-6 h-1 bg-purple-500/30 rounded-full group-hover:bg-purple-500/60 transition-colors" />
                    <span className="text-[9px] capitalize tracking-widest text-slate-400 font-bold">Verified Review</span>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* TRACK 2: Moving DOWNWARD */}
          <div className="overflow-hidden h-full w-full hidden sm:block py-2">
            <motion.div
              className="flex flex-col gap-6"
              animate={containerHeight > 0 ? { y: [-containerHeight, 0] } : {}}
              transition={{
                ease: "linear",
                duration: 28,
                repeat: Infinity,
              }}
              whileHover={{ animationPlayState: "paused" }}
            >
              {loopRight.map((item, index) => (
                <div
                  key={`right-${item.id}-${index}`}
                  className="w-full min-h-[195px] rounded-[24px] bg-white/[0.03] border border-white/10 p-6 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] backdrop-blur-[16px] flex flex-col justify-between relative group transition-all duration-300 hover:bg-white/[0.07] hover:border-purple-500/40 hover:shadow-[0_20px_40px_-15px_rgba(168,85,247,0.15)]"
                >
                  <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-gradient-to-b from-indigo-500 to-purple-500 opacity-40 group-hover:opacity-100 transition-opacity rounded-l-[24px]" />
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-md font-bold text-white tracking-tight line-clamp-1 capitalize font-syne">{item.title}</h3>
                      <span className="text-purple-400/40 font-serif text-3xl leading-none block select-none">“</span>
                    </div>
                    <p className="text-xs text-slate-300 font-medium leading-relaxed font-sans">{item.text}</p>
                  </div>
                  <div className="pt-3 mt-4 border-t border-white/10 flex items-center justify-between font-sans">
                    <div className="w-6 h-1 bg-purple-500/30 rounded-full group-hover:bg-purple-500/60 transition-colors" />
                    <span className="text-[9px] capitalize tracking-widest text-slate-400 font-bold">Verified Review</span>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}