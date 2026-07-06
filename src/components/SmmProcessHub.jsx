"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RiNotification3Line, RiCompassDiscoverLine, RiBarChartBoxLine, RiAwardLine } from "react-icons/ri";

const processSteps = [
  { title: "Social Media Audit", desc: "Analyse a brand’s existing social presence to identify strengths, weaknesses, and areas for improvement." },
  { title: "Define Your Target Audience", desc: "Narrow down the ideal customers based on interests, demographics, and online behaviour." },
  { title: "Research Your Audience", desc: "Understand audience behaviour, preferences, and demographics to create targeted content." },
  { title: "Goal Setting", desc: "Define clear insights and measurable objectives to track progress and ensure real business results." },
  { title: "Define KPIs", desc: "Identify key performance indicators to measure success, such as engagement, reach, and conversion rates." },
  { title: "Choose Your Platforms", desc: "Select the best social media platforms based on your target audience and business goals." },
  { title: "Onboarding Questionnaire", desc: "Gather essential client information to tailor strategies that align with their brand goals." },
  { title: "Social Media Proposal", desc: "Customised strategies and realistic deliverables to align with client expectations perfectly." },
  { title: "Choose a Posting Strategy", desc: "Develop a content calendar and frequency plan to maintain a consistent posting schedule." },
  { title: "Create Content", desc: "Create impact by industry trend visuals, videos, and copy that capture your brand’s authentic voice." },
  { title: "Schedule Social Media Posts", desc: "Use automation tools to maintain consistency and optimise post timing for maximum engagement." },
  { title: "Social Media Marketing", desc: "Best practices to boost brand awareness, engagement, and conversions across social platforms." },
  { title: "Build an Audience", desc: "Implement organic and paid strategies to grow a loyal and highly engaged social media following." }
];

const fundamentalSteps = [
  { title: "Create a Business Plan", desc: "Outline your company goals, services, pricing, and strategies for sustainable growth." },
  { title: "Choose a Niche", desc: "Specialize in a specific industry or audience to differentiate your services and establish authority." },
  { title: "Establish Your Company", desc: "Set up a professional brand, structure, and operational processes to scale efficiently." },
  { title: "Acquiring Clients", desc: "Use strategic outreach, networking, and strong case studies to attract and retain high-value businesses." }
];

export default function SmmProcessHub() {
  const [activeTab, setActiveTab] = useState("process");

  return (
    <section className="bg-[#050508] text-white py-24 px-6 relative overflow-hidden select-none">
      {/* Visual Background Accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/[0.03] blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/[0.02] blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-10 mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-purple-400 uppercase bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
              Strategic Blueprint
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.15]">
              Engineered Social Growth Systems
            </h2>
            <p className="text-gray-400 text-sm font-light mt-4 leading-relaxed">
              Before launching any efforts, we deeply decode your brand parameters. Our agile roadmap transitions smoothly from architectural data mining to compounding brand authority.
            </p>
          </div>

          {/* Switcher Controls */}
          <div className="flex bg-neutral-900 p-1.5 rounded-xl border border-white/5 self-start md:self-end">
            <button
              onClick={() => setActiveTab("process")}
              className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                activeTab === "process" ? "bg-white text-black shadow-md" : "text-gray-400 hover:text-white"
              }`}
            >
              Our Process
            </button>
            <button
              onClick={() => setActiveTab("fundamentals")}
              className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                activeTab === "fundamentals" ? "bg-white text-black shadow-md" : "text-gray-400 hover:text-white"
              }`}
            >
              Agency Fundamentals
            </button>
          </div>
        </div>

        {/* Dynamic Display Track */}
        <AnimatePresence mode="wait">
          {activeTab === "process" ? (
            <motion.div
              key="process-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {processSteps.map((step, idx) => (
                <div 
                  key={idx} 
                  className="group relative bg-gradient-to-b from-neutral-950 to-neutral-900/60 border border-white/5 hover:border-purple-500/30 p-6 rounded-2xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-xs font-mono font-bold text-neutral-600 group-hover:text-purple-500/70 transition-colors">
                        STAGE // {(idx + 1).toString().padStart(2, "0")}
                      </span>
                      <RiCompassDiscoverLine size={18} className="text-neutral-700 group-hover:text-purple-400 transition-colors" />
                    </div>
                    <h4 className="text-lg font-semibold tracking-tight text-white group-hover:text-purple-300 transition-colors mb-2">
                      {step.title}
                    </h4>
                    <p className="text-xs text-gray-400 font-light leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                  <div className="absolute bottom-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-purple-500/0 to-transparent group-hover:via-purple-500/40 transition-all duration-500" />
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="fundamentals-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto"
            >
              {fundamentalSteps.map((step, idx) => (
                <div 
                  key={idx} 
                  className="group relative bg-neutral-950 border border-white/5 hover:border-indigo-500/30 p-8 rounded-2xl transition-all duration-300 flex items-start gap-5"
                >
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/5 border border-indigo-500/10 flex items-center justify-center text-indigo-400 flex-shrink-0 group-hover:bg-indigo-500 group-hover:text-black transition-all duration-300">
                    <RiBarChartBoxLine size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-neutral-600 block mb-1">CORE FOUNDATION</span>
                    <h4 className="text-xl font-semibold tracking-tight text-white group-hover:text-indigo-300 transition-colors mb-2">
                      {step.title}
                    </h4>
                    <p className="text-xs text-gray-400 font-light leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global Structural Notice Footer */}
        <div className="mt-16 flex items-center justify-center gap-3 bg-neutral-950/40 border border-white/5 max-w-xl mx-auto p-4 rounded-xl text-center">
          <RiAwardLine className="text-purple-400 flex-shrink-0" size={16} />
          <p className="text-[11px] text-gray-400 font-mono tracking-wider uppercase">
            Systematic Framework Audited and Calibrated for 2026 Social Algorithms
          </p>
        </div>

      </div>
    </section>
  );
}