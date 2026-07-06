"use client";

import React from "react";
import { RiRocket2Line, RiEyeLine, RiUserStarLine } from "react-icons/ri";

const diffPoints = [
  {
    icon: <RiRocket2Line size={24} />,
    title: "Lead Generation Experts",
    desc: "We don't just chase vanity metrics. As lead generation masters, we systematically hunt for conversion-growing avenues that map directly to your revenue pipeline."
  },
  {
    icon: <RiEyeLine size={24} />,
    title: "Radical Transparency",
    desc: "From full cost breakdowns to data-driven strategy adjustments, we operate with 100% transparency. We build your target blueprints together, keeping you in the loop at every key milestone."
  },
  {
    icon: <RiUserStarLine size={24} />,
    title: "Client-Empowered Execution",
    desc: "While our engineering and marketing teams drive compounding traffic, you have the opportunity to learn the baseline fundamentals to confidently take the reins once our initial deployment is complete."
  }
];

export default function SmmDifferentiatorSection() {
  return (
    <section className="bg-black text-white py-20 px-6 relative overflow-hidden select-none">
      {/* Subtle Backdrop Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-purple-600/[0.02] blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Main Grid Split Layout */}
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Heading & Core Focus */}
          <div className="lg:col-span-5 lg:sticky lg:top-12">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-purple-400 uppercase bg-purple-500/10 px-3.5 py-1.5 rounded-full border border-purple-500/20 mb-5">
              The Oktopus Edge
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.15] mb-6">
              A Decidedly Different Social Agency.
            </h2>
            <p className="text-gray-400 text-sm md:text-base font-light leading-relaxed mb-8">
              We don't just check boxes and schedule posts. Oktopus-Tech functions as your strategic growth partner—collaborating side-by-side to reverse-engineer high-performing social ad funnels.
            </p>
            
            <div className="border-t border-white/10 pt-6">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-purple-300 mb-2">
                Keep Your Brand Active
              </h4>
              <p className="text-xs text-gray-500 font-light leading-relaxed">
                Engaging layouts, precise audience testing, and continuous optimization to keep your ecosystem top of mind.
              </p>
            </div>
          </div>

          {/* Right Column: Custom Interactive Features List */}
          <div className="lg:col-span-7 space-y-6">
            {diffPoints.map((point, index) => (
              <div 
                key={index}
                className="group relative bg-neutral-950 border border-white/5 hover:border-purple-500/20 p-8 rounded-2xl transition-all duration-300"
              >
                <div className="flex flex-col sm:flex-row items-start gap-5">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/5 border border-purple-500/10 flex items-center justify-center text-purple-400 group-hover:bg-purple-500 group-hover:text-black transition-all duration-300 flex-shrink-0">
                    {point.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-white group-hover:text-purple-300 transition-colors mb-3">
                      {point.title}
                    </h3>
                    <p className="text-xs md:text-sm text-gray-400 font-light leading-relaxed">
                      {point.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}

           

          </div>

        </div>

      </div>
    </section>
  );
}