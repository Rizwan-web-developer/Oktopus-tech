"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RiCloseLine } from "react-icons/ri";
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
    tier: "Basic Package",
    price: "£800 – £4,000",
    bestFor: "Startups, freelancers, small businesses",
    features: [
      "Logo design",
      "Basic colour palette & typography",
      "Simple brand guidelines (1–5 pages)",
    ],
  },
  {
    tier: "Mid-Range Branding",
    price: "£4,000 – £16,000",
    bestFor: "Growing SMEs, e-commerce brands",
    features: [
      "Custom logo + variations",
      "Extended colour/font system",
      "Business cards, letterheads",
      "Basic brand strategy",
      "Style guide (10–20 pages)",
    ],
  },
  {
    tier: "Premium / Full-Scale",
    price: "£16,000 – £80,000",
    bestFor: "Established companies, global brands",
    features: [
      "In-depth brand strategy & research",
      "Complete visual identity (logos, icons, patterns)",
      "Motion design (animations)",
      "Packaging, merch, environmental branding",
      "Detailed brand guidelines (30+ pages)",
    ],
  },
];

export default function BrandingCostSection() {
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
    mainService: "graphic_designing",
    subService: "Logo & Brand Identity Design",
  });

  const syneStyle = { fontFamily: "'Syne', sans-serif" };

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
    <section className="bg-black text-white py-16 select-none font-sans">
      {/* 📥 Fonts Linkage Context */}
      <link
        href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&display=swap"
        rel="stylesheet"
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header Unit */}
        <div className="text-center mb-12">
          <p className="capitalize tracking-[0.35em] text-xs font-bold text-gray-400">
            Cost Analysis
          </p>
          <h2
            style={syneStyle}
            className="text-3xl md:text-5xl font-bold mt-4 mb-4 capitalize font-syne"
          >
            Brand Identity Design Cost Breakdown
          </h2>
          <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto font-light leading-relaxed">
            Transparent investment tiers curated systematically based on
            industry standards, project scope complexity, and deliverables.
          </p>
        </div>

        {/* Responsive Table UI Layout */}
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-neutral-950/40 mb-12">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.02]">
                <th className="p-5 text-xs font-bold capitalize tracking-wider text-purple-400">
                  Service Tier
                </th>
                <th className="p-5 text-xs font-bold capitalize tracking-wider text-purple-400">
                  Price Range
                </th>
                <th className="p-5 text-xs font-bold capitalize tracking-wider text-purple-400">
                  Included Services
                </th>
                <th className="p-5 text-xs font-bold capitalize tracking-wider text-purple-400">
                  Best For
                </th>
              </tr>
            </thead>
            <tbody>
              {pricingTiers.map((tier, idx) => (
                <tr
                  key={idx}
                  className="border-b border-white/5 last:border-none hover:bg-white/[0.01] transition-colors"
                >
                  <td className="p-5 font-semibold text-sm md:text-base align-top">
                    {tier.tier}
                  </td>
                  <td className="p-5 text-sm md:text-base font-mono text-purple-300 align-top whitespace-nowrap">
                    {tier.price}
                  </td>
                  <td className="p-5 text-sm font-light text-gray-400 align-top">
                    <ul className="space-y-1.5 list-none">
                      {tier.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-1.5">
                          <span className="text-purple-500/70 mt-[1px]">•</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td className="p-5 text-sm text-gray-400 font-light align-top max-w-xs">
                    {tier.bestFor}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Explanatory Key Factors Box Layout */}
        <div className="grid md:grid-cols-2 gap-6 bg-neutral-950/60 p-6 rounded-2xl border border-white/10 text-sm font-light text-gray-400 leading-relaxed">
          <div>
            <h4 className="font-bold text-white capitalize tracking-wider mb-3 text-xs">
              Key cost factors:
            </h4>
            <ul className="space-y-2">
              <li>
                <strong className="text-gray-300">Agency reputation:</strong>{" "}
                Elite creative studios maintain premium corporate values.
              </li>
              <li>
                <strong className="text-gray-300">Project scope:</strong> Scale
                depends systematically on overall multi-platform branding
                components.
              </li>
              <li>
                <strong className="text-gray-300">
                  Industry architecture:
                </strong>{" "}
                High-tier technical and corporate sectors demand distinct visual
                depth.
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white capitalize tracking-wider mb-3 text-xs">
              Important technical notes:
            </h4>
            <ul className="space-y-2">
              <li>
                • General metrics are adaptive approximations calibrated to
                individual scopes.
              </li>
              <li>
                • Standard regulatory values or local taxation rules may apply
                based on region.
              </li>
            </ul>
          </div>
        </div>

        {/* Dynamic Consultation Activation Section */}
        <div className="mt-16 max-w-4xl mx-auto rounded-[24px] bg-neutral-950 border border-white/10 p-8 text-center shadow-xl">
          <p className="capitalize tracking-[0.3em] text-xs font-bold text-purple-400 mb-2">
            Request Proposal
          </p>
          <h3
            style={syneStyle}
            className="text-2xl font-bold mb-3 capitalize font-syne"
          >
            Tailor Your Visual Architecture
          </h3>
          <p className="max-w-xl mx-auto text-sm md:text-base font-light text-gray-400 leading-relaxed mb-6">
            Get an optimized, highly functional scope proposal custom built for
            your business parameters.
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-white text-black text-xs capitalize tracking-wider px-6 py-3 rounded-full hover:bg-neutral-200 font-bold transition shadow-md cursor-pointer"
          >
            Calculate Project Scope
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
                  <h2
                    style={syneStyle}
                    className="text-4xl font-bold text-green-400 mb-4 capitalize font-syne"
                  >
                    Project Submitted Successfully!
                  </h2>
                  <p className="text-white/70 text-sm md:text-base font-light">
                    Our team will get back to you with a detailed strategy soon.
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
                      <h2
                        style={syneStyle}
                        className="text-3xl lg:text-4xl font-bold leading-tight mb-4 capitalize font-syne"
                      >
                        Let's Create Something Great
                      </h2>
                      <p className="text-white/60 font-light text-sm md:text-base">
                        Fill out details about your architecture, development
                        stack, or marketing strategy. Our tech experts will
                        review your scope immediately.
                      </p>
                    </div>
                    <div className="hidden lg:block text-xs text-white/30 font-mono capitalize">
                      Secure Integrated Form v1.1
                    </div>
                  </div>

                  <form
                    onSubmit={handleSubmit}
                    className="lg:col-span-8 flex flex-col justify-between gap-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-bold text-white/60 mb-2 capitalize">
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
                          className="w-full bg-white/5 border border-white/10 p-3 rounded-xl focus:border-purple-500 outline-none text-white transition-all text-sm font-light"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-white/60 mb-2 capitalize">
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
                          className="w-full bg-white/5 border border-white/10 p-3 rounded-xl focus:border-purple-500 outline-none text-white transition-all text-sm font-light"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-white/60 mb-2 capitalize">
                          Email Address
                        </label>
                        <input
                          required
                          type="email"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="w-full bg-white/5 border border-white/10 p-3 rounded-xl focus:border-purple-500 outline-none text-white transition-all text-sm font-light"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-white/60 mb-2 capitalize">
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
                          inputClass="!w-full !h-11 !bg-white/5 !border-white/10 !p-3 !pl-[55px] !rounded-xl !text-white focus:!border-purple-500 text-sm font-light"
                          dropdownClass="!bg-[#0c0c12] !text-white"
                          searchClass="!bg-[#0c0c12] !text-white !border-white/10"
                          buttonClass="!bg-transparent !border-none !pl-2"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-white/60 mb-2 capitalize">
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
                          className="w-full bg-white/5 border border-white/10 p-3 rounded-xl focus:border-purple-500 outline-none text-white transition-all text-sm font-light"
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
                        <label className="block text-xs font-bold text-white/60 mb-2 capitalize">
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
                          className="w-full bg-white/5 border border-white/10 p-3 rounded-xl focus:border-purple-500 outline-none text-white transition-all text-sm font-light disabled:opacity-40 disabled:cursor-not-allowed"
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
                      className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold p-4 rounded-xl mt-4 transition-all capitalize tracking-wider cursor-pointer disabled:opacity-50 text-sm"
                    >
                      {loading ? "Processing Scope..." : "Submit Your Project"}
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
