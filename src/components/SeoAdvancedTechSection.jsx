"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  RiCloseLine,
  RiMicLine,
  RiFlashlightLine,
  RiPagesLine,
  RiCodeBoxLine,
  RiMapPin5Line,
  RiTerminalWindowLine,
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

const advancedTech = [
  {
    id: "voice",
    title: "Voice Search Optimisation",
    short: "Conversational Intent Mining",
    desc: "We dig deeper into the precise phonetics and natural syntax of how modern users search online. Our voice search optimization frameworks structure your code layers to answer spoken queries instantly, keeping you at the forefront of AI-driven and audio search vectors.",
    icon: <RiMicLine size={20} />,
  },
  {
    id: "amp",
    title: "AMP Integration",
    short: "Lightning-Fast Mobile Delivery",
    desc: "Speed is king in the modern mobile indexing landscape. Accelerated Mobile Pages (AMP) integration strips out architectural latency, building instantly rendering versions of your heavy content pages to drastically minimize bounce rates and surge through mobile algorithms.",
    icon: <RiFlashlightLine size={20} />,
  },
  {
    id: "snippet",
    title: "Rich Snippet Optimisation",
    short: "SERP CTR Maximization",
    desc: "Rich snippets are those visual summaries that position you above standard results. Our custom optimization methods ensure your content qualifies for these premium coveted spaces, heavily skyrocketing your CTR and capturing highly qualified user traffic.",
    icon: <RiPagesLine size={20} />,
  },
  {
    id: "schema",
    title: "Schema Markup Implementation",
    short: "Structured Semantic Maps",
    desc: "Schema markup acts like an advanced architectural roadmap directly for crawler systems. By mapping your content's native relational graph, we clarify definitions for crawlers, reinforcing your rich snippet eligibility and indexing weight.",
    icon: <RiCodeBoxLine size={20} />,
  },
  {
    id: "local",
    title: "Local Business Schema",
    short: "Proximity Conversion Dominance",
    desc: "Draw in clients looking for active companies directly in your vicinity. Local business micro-data schema helps features like your exact physical coordinates, touchpoints, and active customer reviews render directly inside search engine carousels.",
    icon: <RiMapPin5Line size={20} />,
  },
];

export default function SeoAdvancedTechSection() {
  const [activeTechId, setActiveTechId] = useState("voice");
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

  const activeData =
    advancedTech.find((t) => t.id === activeTechId) || advancedTech[0];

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
    <section className="bg-[#040407] text-white py-24 px-6 relative overflow-hidden select-none border-t border-white/5">
      {/* Background Decorative Matrix Light */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[700px] h-[400px] bg-purple-600/[0.02] blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Upper Corporate Heading Block */}
        <div className="grid lg:grid-cols-12 gap-8 items-start mb-16">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-purple-400 uppercase bg-purple-500/10 px-3.5 py-1.5 rounded-full border border-purple-500/20 mb-4">
              <RiTerminalWindowLine className="animate-pulse" /> Advanced
              Engineering
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.15]">
              Why Enterprise SEO Matters To Your Market Share.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:pt-6">
            <p className="text-gray-400 text-sm md:text-base font-light leading-relaxed">
              With millions of expanding URLs, hyper-complex directory
              structures, and internationalized localized consumers, simple
              optimizations collapse. Oktopus-Tech deploys advanced professional
              engineering stacks that convert massive background crawl
              impressions into high-yielding conversion funnels.
            </p>
          </div>
        </div>

        {/* --- Hat Kar Application Control Dashboard Layout --- */}
        <div className="grid lg:grid-cols-12 gap-8 bg-neutral-950/40 border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-md">
          {/* Left Feature Switchers Panel */}
          <div className="lg:col-span-5 space-y-3">
            <p className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase px-3 mb-2">
              CONTROL CORE PARAMETERS // 2026
            </p>
            {advancedTech.map((tech) => {
              const isSelected = tech.id === activeTechId;
              return (
                <button
                  key={tech.id}
                  onClick={() => setActiveTechId(tech.id)}
                  className={`w-full text-left p-4 rounded-xl transition-all flex items-center justify-between gap-4 border cursor-pointer group ${
                    isSelected
                      ? "bg-white text-black border-white shadow-xl"
                      : "bg-neutral-950 border-white/5 hover:border-purple-500/30 text-gray-400 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`transition-colors ${isSelected ? "text-purple-600" : "text-purple-400 group-hover:text-purple-300"}`}
                    >
                      {tech.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold tracking-tight">
                        {tech.title}
                      </h4>
                      <p
                        className={`text-[11px] font-light ${isSelected ? "text-gray-600" : "text-gray-500"}`}
                      >
                        {tech.short}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`text-[10px] font-mono hidden sm:inline ${isSelected ? "text-neutral-400" : "text-neutral-700"}`}
                  >
                    // REQ_0{advancedTech.indexOf(tech) + 1}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Detailed Screen Frame */}
          <div className="lg:col-span-7 bg-neutral-950/90 border border-white/5 rounded-2xl p-6 md:p-10 flex flex-col justify-between relative overflow-hidden min-h-[320px]">
            {/* Corner Decorative Terminal Elements */}
            <div className="absolute top-4 right-4 text-[9px] font-mono text-neutral-700 tracking-wider hidden sm:block">
              STATUS // MONITOR_STABLE
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeData.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div>
                  <span className="text-xs font-mono text-purple-400 tracking-widest uppercase block mb-1">
                    SELECTED OPTIMIZATION VECTOR
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
                    {activeData.title}
                  </h3>
                </div>

                <p className="text-sm md:text-base text-gray-400 font-light leading-relaxed">
                  {activeData.desc}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Micro Trigger Block inside Screen Frame */}
            <div className="border-t border-white/10 pt-6 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-neutral-500 font-mono">
                INTEGRATE PROTOCOL ON YOUR SERVER CLUSTER
              </p>
              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-purple-600 hover:bg-purple-700 text-white text-xs uppercase tracking-wider px-5 py-2.5 rounded-lg font-bold transition cursor-pointer self-stretch sm:self-auto text-center"
              >
                Inject Architecture
              </button>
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
                    Pipeline Synchronized!
                  </h2>
                  <p className="text-white/70 text-lg">
                    Our search optimization division will configure your
                    environment script arrays shortly.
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
                        ? "Engaging Advanced Stacks..."
                        : "Deploy Custom Architecture Scope"}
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
