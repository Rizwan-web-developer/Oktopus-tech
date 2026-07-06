"use client";

import React from "react";

const capabilities = [
  {
    title: "Custom Web Development",
    desc: "Bespoke solutions designed to meet your specific business requirements, bringing together talent and technology.",
  },
  {
    title: "E-Commerce Development",
    desc: "Scalable online stores engineered to drive sales, optimize checkout funnels, and enhance user experiences.",
  },
  {
    title: "CMS Development",
    desc: "Easy-to-manage websites built on powerful, user-friendly platforms like WordPress, Shopify, and modern headless solutions.",
  },
  {
    title: "Responsive Web Design",
    desc: "Sleek, fluid interfaces that look and function flawlessly across mobiles, tablets, and high-res desktops.",
  },
  {
    title: "Maintenance & Support",
    desc: "Ongoing proactive optimization and security monitoring to ensure your digital asset remains up-to-date and secure.",
  },
];

const pillars = [
  {
    num: "// 01",
    title: "Innovative Architectures",
    desc: "We conceptualise scalable web architectures, selecting the precise frameworks to accommodate your website’s future growth.",
  },
  {
    num: "// 02",
    title: "Streamlined Databases",
    desc: "Database designs that anticipate massive data loads, handling intense user activity without compromising performance.",
  },
  {
    num: "// 03",
    title: "Agile Development",
    desc: "Adopting easily updatable component-based workflows so your system can scale seamlessly without breaking existing structures.",
  },
  {
    num: "// 04",
    title: "Performance Assessment",
    desc: "Continuous automated bottlenecks assessment and adjustments to keep your digital system agile and hyper-responsive.",
  },
];

export default function GrowthSection() {
  const syneStyle = { fontFamily: "'Syne', sans-serif" };

  return (
    <section className="bg-black text-white py-20 px-6 font-sans select-none">
      
      {/* 📥 Direct Google Fonts Injection for Syne */}
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&display=swap" rel="stylesheet" />

      <div className="max-w-7xl mx-auto">
        
        {/* === SECTION 1: DEV PARTNERSHIP === */}
        <div className="grid lg:grid-cols-12 gap-12 items-start border-b border-white/10 pb-16">
          <div className="lg:col-span-5 sticky top-6">
            <span className="text-xs capitalize tracking-[0.3em] text-purple-500 font-medium">
              Your Development Partner
            </span>
            <h2 
              style={syneStyle} 
              className="text-4xl md:text-5xl font-bold mt-4 mb-6 leading-tight capitalize font-syne"
            >
              What Do We Do As Your Dedicated Web Team?
            </h2>
            <p className="text-gray-400 leading-7 max-w-md text-sm md:text-base font-light">
              We bring together elite talent and modern technology to overcome business challenges. 
              While we specialize in deployment, we navigate the entire digital lifecycle as your core engineering partner.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-6">
            {capabilities.map((item, index) => (
              <div 
                key={index} 
                className="group border border-white/5 bg-neutral-950/40 hover:bg-neutral-950 p-6 rounded-2xl transition-all duration-300 hover:border-purple-500/30"
              >
                <h3 
                  style={syneStyle} 
                  className="text-xl font-bold mb-2 group-hover:text-purple-400 transition-colors capitalize font-syne"
                >
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm leading-6 font-light">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* === SECTION 2: ARCHITECTURE & GROWTH === */}
        <div className="mt-20">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs capitalize tracking-[0.3em] text-purple-500 font-medium">
              Scalable Frameworks
            </span>
            <h2 
              style={syneStyle} 
              className="text-3xl md:text-5xl font-bold mt-4 mb-4 capitalize font-syne"
            >
              Powering Growth with Custom Solutions
            </h2>
            <p className="text-gray-400 text-sm md:text-base font-light">
              We engineer future-ready digital infrastructure by incorporating enhanced system layers, 
              turning your standard web presence into a hyper-growth asset.
            </p>
          </div>

          {/* Pillars Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, idx) => (
              <div 
                key={idx} 
                className="bg-gradient-to-b from-neutral-950 to-black border border-white/10 p-6 rounded-2xl flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300"
              >
                <div>
                  <span className="text-xs font-mono text-purple-500/80 block mb-6">
                    {pillar.num}
                  </span>
                  <h4 
                    style={syneStyle} 
                    className="text-lg font-bold mb-3 capitalize font-syne"
                  >
                    {pillar.title}
                  </h4>
                  <p className="text-gray-400 text-xs leading-5 font-light">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}