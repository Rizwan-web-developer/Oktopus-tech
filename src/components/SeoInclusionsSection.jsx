"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  RiCloseLine,
  RiTerminalLine,
  RiFocus2Line,
  RiSettings3Line,
  RiArticleLine,
  RiGlobalLine,
  RiRadarLine,
  RiLinkM,
  RiShieldCheckLine,
} from "react-icons/ri";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import Image from "next/image";

const servicesData = {
  development: [
    "Custom Web Development (React / Next.js)",
    "Full Stack Web Applications (MERN / Next.js)",
    "Mobile App Development (React Native / Flutter)",
    "WordPress CMS Development",
    "Shopify Store Development",
    "Wix / Squarespace Customization",
    "E-commerce Marketplace Development",
    "Web App Development",
    "Game Development",
  ],
  graphic_designing: [
    "Logo & Brand Identity Design",
    "UI/UX Design (Web & Mobile)",
    "Social Media Graphics & Creatives",
    "Marketing Material (Brochures, Flyers)",
    "3D Modeling & Rendering",
    "Motion Graphics & Video Editing",
  ],
  social_media_marketing: [
    "Facebook & Instagram Ads Management",
    "LinkedIn B2B Lead Generation",
    "TikTok & Reels Growth Marketing",
    "Content Strategy & Copywriting",
    "Influencer Marketing Campaigns",
    "Social Media Page Management",
  ],
  seo: [
    "Technical SEO Audit & Fixes",
    "On-Page SEO Optimization",
    "Off-Page SEO & Link Building",
    "Local SEO (Google My Business)",
    "E-commerce SEO",
    "Keyword Research & Content Strategy",
  ],
  ai_automation: [
    "Custom AI Chatbots (OpenAI / Claude API)",
    "Workflow Automation (Make.com / Zapier)",
    "CRM & Lead Automation",
    "Custom AI Agents for Businesses",
    "Data Scraping & AI Analysis",
  ],
  web_hosting: [
    "Premium Shared Hosting",
    "Managed VPS Hosting",
    "AWS / Google Cloud Infrastructure Setup",
    "Managed WordPress Cloud Hosting",
    "SSL Certificate & Domain Migration",
  ],
};

const inclusionStack = [
  {
    title: "Enterprise SEO Strategy Development",
    desc: "Comprehensive, data-backed strategies meticulously designed to align with your high-level business benchmarks and corporate goals.",
    icon: <RiFocus2Line size={20} />,
  },
  {
    title: "Technical SEO Audits & Optimization",
    desc: "Eliminate crawl anomalies, refactor site speed parameters, and reinforce layout structures for clean search engine indexing.",
    icon: <RiSettings3Line size={20} />,
  },
  {
    title: "Content Strategy & Optimization",
    desc: "Create authoritative, keyword-dense editorial roadmaps that retain intent vectors and command top engine placements.",
    icon: <RiArticleLine size={20} />,
  },
  {
    title: "Global SEO & Localization",
    desc: "Deploy cross-border architecture optimized for multiple international locales and linguistic variables smoothly.",
    icon: <RiGlobalLine size={20} />,
  },
  {
    title: "Competitor Analysis",
    desc: "Map layout vectors and market intent gaps systematically to aggressively capture traffic positions from legacy players.",
    icon: <RiRadarLine size={20} />,
  },
  {
    title: "Link Building & Authority Development",
    desc: "Synthesize high-integrity contextual backlink structures to boost clean domain distribution and ranking resilience.",
    icon: <RiLinkM size={20} />,
  },
  {
    title: "Ongoing SEO Maintenance",
    desc: "Persistent algorithmic health tracking, index audit monitoring, and real-time tweaks for long-term compounding success.",
    icon: <RiShieldCheckLine size={20} />,
  },
];

export default function SeoInclusionsSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    countryName: "",
    countryCode: "",
    mainService: "seo",
    subService: "Technical SEO Audit & Fixes",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch("/api/project-submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setSuccess(true);
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          countryName: "",
          countryCode: "",
          mainService: "",
          subService: "",
        });
        setTimeout(() => {
          setSuccess(false);
          setIsModalOpen(false);
        }, 3000);
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-[#030305] text-white py-24 px-6 relative overflow-hidden select-none border-t border-white/5">
      {/* Background Micro Grid */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left Column: Terminal Header Meta */}
          <div className="lg:col-span-5 lg:sticky lg:top-12">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-purple-400 uppercase bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/10 mb-6">
              <RiTerminalLine className="animate-pulse" /> Core Capabilities
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.15] mb-6">
              What Our Enterprise <br />
              SEO Services Include.
            </h2>
            <p className="text-gray-400 text-sm md:text-base font-light leading-relaxed mb-8">
              We break down the complexities of multi-tier enterprise search
              architectures into clear, modular operational components. Our
              framework covers every technical vector required to scale organic
              traffic networks.
            </p>

            {/* Micro Specs Card */}
            <div className="hidden lg:block bg-neutral-950 border border-white/5 rounded-xl p-5 font-mono text-[11px] text-gray-500 space-y-1">
              <p className="text-purple-400/80">// SYSTEMS PROTOCOL ENGAGED</p>
              <p>BUILD: PRODUCTION_READY_2026</p>
              <p>STATUS: ALIGNED WITH ALGORITHMIC INTEGRITY</p>
            </div>
          </div>

          {/* Right Column: Terminal Line Style Core Deck */}
          <div className="lg:col-span-7 relative border-l border-white/10 pl-6 md:pl-10 space-y-12">
            {inclusionStack.map((item, index) => (
              <div key={index} className="relative group">
                {/* Timeline Connector Dot Node */}
                <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-2 h-2 rounded-full bg-neutral-800 group-hover:bg-purple-500 group-hover:shadow-[0_0_8px_#a855f7] border border-black transition-all duration-300 z-20" />

                <div className="flex items-start gap-4">
                  <div className="text-purple-400/40 group-hover:text-purple-400 transition-colors pt-1">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-medium tracking-tight text-white/90 group-hover:text-purple-300 transition-colors mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs md:text-sm text-gray-400 font-light leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Dynamic CTA Embedded Directly Into Stream */}
            <div className="pt-6 relative">
              <div className="absolute -left-[31px] md:-left-[47px] top-7 w-2 h-2 rounded-full bg-purple-500 border border-black z-20" />
              <div className="bg-neutral-950 border border-white/5 rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-lg">
                <div className="text-left">
                  <h4 className="text-base font-semibold text-white mb-1">
                    Deploy Full Structural Integrity
                  </h4>
                  <p className="text-xs text-gray-500 font-light">
                    Initiate deep crawling parameter analysis for your business
                    stack.
                  </p>
                </div>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-white text-black text-xs uppercase tracking-wider px-5 py-3 rounded-xl font-bold hover:bg-neutral-200 transition cursor-pointer whitespace-nowrap"
                >
                  Request Full Protocol
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- POPUP PROJECT MODAL FORM --- */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-lg z-[999999] flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-[90%] h-[90%] max-w-[1400px] bg-[#0c0c12] border border-white/10 rounded-3xl m-auto shadow-2xl relative overflow-y-auto p-8 lg:p-12 text-white custom-scrollbar"
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 text-white/60 hover:text-white cursor-pointer z-50 bg-white/5 p-2 rounded-full border border-white/10"
              >
                <RiCloseLine size={28} />
              </button>

              {success ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <h2 className="text-4xl font-bold text-green-400 mb-4">
                    Request Initiated Successfully!
                  </h2>
                  <p className="text-white/70 text-lg">
                    Our search stack architects are configuring your structural
                    dashboard.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
                  <div className="lg:col-span-4 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10 pb-6 lg:pb-0 lg:pr-8">
                    <div>
                      <Image
                        src="/oktopus-logo.png"
                        alt="Company Logo"
                        width={70}
                        height={100}
                        className="object-contain mb-6"
                      />
                      <h2 className="text-3xl lg:text-4xl font-bold leading-tight mb-4">
                        Let's Create Something Great
                      </h2>
                      <p className="text-white/60 font-light text-sm">
                        Fill out details about your architecture, development
                        stack, or marketing strategy. Our tech stack experts
                        will review your scope immediately.
                      </p>
                    </div>
                    <div className="hidden lg:block text-xs text-white/30 font-mono">
                      SECURE INTEGRATED FORM v1.1
                    </div>
                  </div>

                  <form
                    onSubmit={handleSubmit}
                    className="lg:col-span-8 flex flex-col justify-between gap-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs text-white/60 mb-2">
                          First Name
                        </label>
                        <input
                          required
                          type="text"
                          value={formData.firstName}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              firstName: e.target.value,
                            })
                          }
                          className="w-full bg-white/5 border border-white/10 p-3 rounded-xl focus:border-purple-500 outline-none text-white transition-all text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs text-white/60 mb-2">
                          Last Name
                        </label>
                        <input
                          required
                          type="text"
                          value={formData.lastName}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              lastName: e.target.value,
                            })
                          }
                          className="w-full bg-white/5 border border-white/10 p-3 rounded-xl focus:border-purple-500 outline-none text-white transition-all text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs text-white/60 mb-2">
                          Email Address
                        </label>
                        <input
                          required
                          type="email"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="w-full bg-white/5 border border-white/10 p-3 rounded-xl focus:border-purple-500 outline-none text-white transition-all text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs text-white/60 mb-2">
                          Phone Number
                        </label>
                        <PhoneInput
                          country={"pk"}
                          enableSearch={true}
                          autoFormat={true}
                          value={formData.phone}
                          onChange={(phone, countryData) =>
                            setFormData({
                              ...formData,
                              phone: phone,
                              countryName: countryData.name,
                              countryCode: `+${countryData.dialCode}`,
                            })
                          }
                          containerClass="!w-full"
                          inputClass="!w-full !bg-white/5 !border-white/10 !p-3 !pl-[55px] !h-auto !rounded-xl !text-white focus:!border-purple-500 text-sm"
                          dropdownClass="!bg-[#0c0c12] !text-white"
                          searchClass="!bg-[#0c0c12] !text-white !border-white/10"
                          buttonClass="!bg-transparent !border-none !pl-2"
                        />
                      </div>

                      <div>
                        <label className="block text-xs text-white/60 mb-2">
                          What service do you need?
                        </label>
                        <select
                          required
                          value={formData.mainService}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              mainService: e.target.value,
                              subService: "",
                            })
                          }
                          className="w-full bg-white/5 border border-white/10 p-3 rounded-xl focus:border-purple-500 outline-none text-white transition-all text-sm"
                        >
                          <option value="development" className="bg-[#0c0c12]">
                            Development
                          </option>
                          <option
                            value="graphic_designing"
                            className="bg-[#0c0c12]"
                          >
                            Graphic Designing
                          </option>
                          <option
                            value="social_media_marketing"
                            className="bg-[#0c0c12]"
                          >
                            Social Media Marketing
                          </option>
                          <option value="seo" className="bg-[#0c0c12]">
                            SEO
                          </option>
                          <option
                            value="ai_automation"
                            className="bg-[#0c0c12]"
                          >
                            AI Automation
                          </option>
                          <option value="web_hosting" className="bg-[#0c0c12]">
                            Web Hosting
                          </option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs text-white/60 mb-2">
                          Specify Service Type
                        </label>
                        <select
                          required
                          disabled={!formData.mainService}
                          value={formData.subService}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              subService: e.target.value,
                            })
                          }
                          className="w-full bg-white/5 border border-white/10 p-3 rounded-xl focus:border-purple-500 outline-none text-white transition-all text-sm disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          <option value="" disabled className="bg-[#0c0c12]">
                            Select Scope
                          </option>
                          {formData.mainService &&
                            servicesData[formData.mainService].map((sub, i) => (
                              <option
                                key={i}
                                value={sub}
                                className="bg-[#0c0c12]"
                              >
                                {sub}
                              </option>
                            ))}
                        </select>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold p-4 rounded-xl mt-4 transition-all uppercase tracking-wider cursor-pointer disabled:opacity-50 text-sm"
                    >
                      {loading
                        ? "Configuring Engine..."
                        : "Deploy Strategy Roadmap"}
                    </button>
                  </form>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
