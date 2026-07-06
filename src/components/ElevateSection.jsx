"use client";

import React, { useState, useEffect, useRef } from 'react';

// Counter Component jo screen par aate hi zero se smooth count karega
const CounterItem = ({ target, label }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const hasAnimated = useRef(false);

  const syneStyle = { fontFamily: "'Syne', sans-serif" };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let start = 0;
          const duration = 2000; // 2 seconds animation time
          const totalSteps = 50;
          const stepTime = duration / totalSteps;
          const increment = target / totalSteps;

          const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, stepTime);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) observer.observe(elementRef.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={elementRef} className="relative flex items-center justify-between py-6 border-b border-white/20 group font-sans">
      {/* Number Ticker */}
      <div 
        style={syneStyle} 
        className="text-5xl md:text-6xl font-bold tracking-tight text-white pr-12 min-w-[160px] font-syne"
      >
        {count}+
      </div>
      
      {/* Label/Text on the Right */}
      <div className="text-right text-sm md:text-base font-medium tracking-wide text-purple-400 group-hover:text-pink-400 transition-colors duration-300 capitalize">
        {label}
      </div>
    </div>
  );
};

const ElevateSection = () => {
  const syneStyle = { fontFamily: "'Syne', sans-serif" };

  return (
    <section className="relative min-h-screen bg-[#05050a] text-white py-20 px-6 md:px-16 overflow-hidden select-none font-sans">
      
      {/* 📥 Direct Google Fonts Injection for Syne */}
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&display=swap" rel="stylesheet" />

      {/* 1. Background Grid & Space Image Wrapper */}
      <div 
        className="absolute inset-0 opacity-[0.06] pointer-events-none z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, #ffffff 1px, transparent 1px),
            linear-gradient(to bottom, #ffffff 1px, transparent 1px)
          `,
          backgroundSize: '45px 45px'
        }}
      />
      
      {/* Yahan apni space/astronaut background image lagayein */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 z-0 mix-blend-screen pointer-events-none"
        style={{ 
          backgroundImage: `url('/your-background-image.jpg')`, // Public folder ka path dalein
        }}
      />

      {/* Purple Glow Overlap */}
      <div className="absolute right-0 top-1/4 w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-[140px] pointer-events-none z-0" />

      {/* 2. Main Layout Content Grid */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 min-h-[calc(100vh-10rem)]">
        
        {/* Left Columns: Text Descriptions */}
        <div className="lg:col-span-7 space-y-8">
          <h1 
            style={syneStyle} 
            className="text-4xl md:text-5xl font-bold leading-[1.15] tracking-tight text-white max-w-2xl capitalize font-syne"
          >
            Elevate Your Digital Presence with Premier Marketing Agency
          </h1>
          
          <div className="space-y-6 max-w-xl text-gray-300/90 text-sm md:text-base leading-relaxed font-light font-sans">
            <p>
              From front-end developers to back-end engineers, our talent is the heartbeat of our success. 
              We thrive on executing complex web projects while embracing out-of-the-box business models.
            </p>
            <p className="text-gray-400">
              Our web team boasts expertise in a range of languages and frameworks, including PHP, Java, 
              Python, JavaScript, C#, C++, Ruby, CodeIgniter, and Laravel. From real estate, healthcare, 
              restaurants, and delivery services, to auto repair, SaaS, entertainment, education, and fashion. 
              We gravitate to collaborating with any industry.
            </p>
          </div>
        </div>

        {/* Right Columns: Animated Counter Tickers */}
        <div className="lg:col-span-5 w-full space-y-2 lg:pl-12">
          <CounterItem target={265} label="Happy Clients" />
          <CounterItem target={325} label="Projects Completed" />
          <CounterItem target={20} label="Years of Experience" />
        </div>

      </div>
    </section>
  );
};

export default ElevateSection;