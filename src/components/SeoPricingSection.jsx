"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  RiCloseLine,
  RiMoneyDollarCircleLine,
  RiShieldFlashLine,
} from "react-icons/ri";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import Image from "next/image";

// Form Dropdowns Dependency Data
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

const pricingTiers = [
  {
    service: "Basic SEO Services",
    price: "$1,000 - $25,000",
    desc: "Includes keyword research, on-page optimization, and basic performance reporting structures.",
  },
  {
    service: "Mid-Level SEO Services",
    price: "$5,000 - $10,000",
    desc: "Includes advanced on-page SEO, intense technical SEO audits, core content strategy, and clean link building loops.",
  },
  {
    service: "Comprehensive SEO Services",
    price: "$10,000 - $20,000",
    desc: "Full-service SEO matrix including advanced analytical tracking layers, deep international SEO, and custom enterprise tier setups.",
  },
  {
    service: "Enterprise SEO Audits",
    price: "$1,200 - $2,000",
    desc: "In-depth computation analysis of the enterprise website's ranking metrics along with an actionable deployment manual.",
  },
  {
    service: "Content Creation & Strategy",
    price: "$2,000 - $10,000",
    desc: "Production of highly authoritative, keyword-dense asset bundles designed to rank across targeted engine channels.",
  },
  {
    service: "Technical SEO",
    price: "$5,000 - $25,000",
    desc: "Intense refactoring focus on enterprise web layouts, crawling scripts, performance speed metrics, and cross-device scaling parameters.",
  },
  {
    service: "Link Building",
    price: "$2,000 - $15,000",
    desc: "Aggressive extraction protocols to acquire elite, contextual backlog records from highly trusted domain authorities.",
  },
  {
    service: "Local SEO",
    price: "$1,000 - $10,000",
    desc: "Hyper-localized visibility architecture optimization targeting local maps, GBP configurations, and regional intent parameters.",
  },
  {
    service: "E-commerce SEO",
    price: "$5,000 - $30,000",
    desc: "Highly specialized programmatic optimization layers covering massive product directory funnels and transactional filters.",
  },
  {
    service: "International SEO",
    price: "$10,000 - $50,000",
    desc: "Multi-locale localization strategy mapping global search algorithms across multiple languages and distinct country regions.",
  },
  {
    service: "SEO Consulting",
    price: "$200 - $500/hr",
    desc: "Direct execution sessions and custom structural architecture planning with our lead data engineering consultants.",
  },
];

export default function SeoPricingSection() {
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
    <section className="bg-black text-white py-24 px-6 relative overflow-hidden select-none border-t border-white/5">
      {/* Background Soft Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-purple-600/[0.02] blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Block Section */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-purple-400 uppercase bg-purple-500/10 px-3.5 py-1.5 rounded-full border border-purple-500/20 mb-4">
            <RiMoneyDollarCircleLine size={14} /> Fiscal Transparency
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mt-2 mb-5">
            Enterprise SEO Services Cost
          </h2>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed font-light">
            We understand that cost configuration is a crucial factor for modern
            enterprise decision-makers. Our budget blueprints are completely
            transparent, predictable, and modularized to perfectly align with
            your target scalability metrics.
          </p>
        </div>

        {/* Custom High-End Matrix Pricing Interface */}
        <div className="border border-white/10 rounded-2xl overflow-hidden bg-neutral-950/60 backdrop-blur-sm shadow-2xl">
          {/* Header Row Desktop */}
          <div className="hidden md:grid grid-cols-12 gap-4 bg-neutral-950 p-5 text-xs font-mono tracking-wider uppercase text-neutral-400 border-b border-white/10">
            <div className="col-span-4">Service Track</div>
            <div className="col-span-3">Investment Range</div>
            <div className="col-span-5">Framework Scope Description</div>
          </div>

          {/* Dynamic Records List Loops */}
          <div className="divide-y divide-white/5">
            {pricingTiers.map((tier, index) => (
              <div
                key={index}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 p-5 md:items-center hover:bg-white/[0.02] transition-colors duration-200"
              >
                {/* Track Column */}
                <div className="col-span-4 flex flex-col md:flex-row md:items-center gap-2">
                  <span className="md:hidden text-[10px] font-mono uppercase tracking-widest text-purple-400 mb-1">
                    Service Track
                  </span>
                  <h4 className="text-base font-semibold tracking-tight text-white">
                    {tier.service}
                  </h4>
                </div>

                {/* Investment Range Column */}
                <div className="col-span-3 flex flex-col md:flex-row md:items-center">
                  <span className="md:hidden text-[10px] font-mono uppercase tracking-widest text-purple-400 mb-1">
                    Investment Range
                  </span>
                  <span className="text-sm font-mono font-bold text-purple-400 bg-purple-500/5 border border-purple-500/10 px-3 py-1 rounded-lg w-fit md:w-auto">
                    {tier.price}
                  </span>
                </div>

                {/* Framework Scope Description Column */}
                <div className="col-span-5 flex flex-col">
                  <span className="md:hidden text-[10px] font-mono uppercase tracking-widest text-purple-400 mb-1">
                    Framework Scope
                  </span>
                  <p className="text-xs text-gray-400 font-light leading-relaxed">
                    {tier.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Enterprise Bottom Callout Box Block */}
        <div className="mt-12 bg-neutral-950 border border-purple-500/10 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 max-w-5xl mx-auto">
          <div className="flex items-center gap-4 text-left">
            <div className="w-10 h-10 rounded-xl bg-purple-500/5 border border-purple-500/10 flex items-center justify-center text-purple-400 flex-shrink-0">
              <RiShieldFlashLine size={20} />
            </div>
            <div>
              <h5 className="text-sm font-semibold text-white">
                Need a Tailored Custom Quote?
              </h5>
              <p className="text-xs text-gray-500 font-light">
                Configure custom technical parameters or variable hours tailored
                to your stack architecture requirements.
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="w-full md:w-auto bg-white text-black text-xs uppercase tracking-wider px-6 py-3 rounded-xl font-bold hover:bg-neutral-200 transition cursor-pointer whitespace-nowrap"
          >
            Request Variable Scope Matrix
          </button>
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
                    Our fiscal coordinators will draft your custom quote index
                    immediately.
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
                        ? "Syncing Budget Parameters..."
                        : "Submit Cost Blueprint Request"}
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
