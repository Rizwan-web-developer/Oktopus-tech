"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  RiCloseLine,
  RiSearchEyeLine,
  RiGlobalLine,
  RiMapPinUserLine,
  RiShieldFlashLine,
  RiCpuLine,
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

const seoServices = [
  {
    title: "International SEO service",
    desc: "We optimize your website for multiple languages and expand your global reach with our international SEO services to ensure high visibility in international search results.",
    tag: "Global expansion",
    icon: <RiGlobalLine size={20} />,
  },
  {
    title: "SEO for startups",
    desc: "We help you get noticed with our bold SEO strategies. Our startup SEO solutions help new businesses establish a strong online presence and drive targeted organic traffic.",
    tag: "Hyper growth",
    icon: <RiSearchEyeLine size={20} />,
  },
  {
    title: "Local SEO services",
    desc: "Dominate local search results with our local SEO services. We optimise your business for GMP, local keywords, and geo-targeted searches to capture close-proximity conversions.",
    tag: "Geo-targeted",
    icon: <RiMapPinUserLine size={20} />,
  },
  {
    title: "Seasonal SEO services",
    desc: "Maximise sales during peak seasons with our seasonal SEO strategies. We optimize your website for holiday trends, events, and time-sensitive product promotions.",
    tag: "Trend optimization",
    icon: <RiSearchEyeLine size={20} />,
  },
  {
    title: "Long-term SEO maintenance",
    desc: "Ensure sustained search engine rankings with ongoing SEO maintenance. We provide regular structural updates, continuous content optimisation, and performance tracking.",
    tag: "Sustained authority",
    icon: <RiCpuLine size={20} />,
  },
  {
    title: "Negative SEO mitigation service",
    desc: "Protect your website from harmful SEO attacks. Our negative SEO mitigation service actively detects and removes spammy backlinks, fake reviews, and algorithm ranking threats.",
    tag: "Brand protection",
    icon: <RiShieldFlashLine size={20} />,
  },
  {
    title: "Programmatic SEO service",
    desc: "Scale your SEO efforts with data-driven automation. Our programmatic SEO services help generate and optimise large-scale informational landing pages dynamically.",
    tag: "Automated scale",
    icon: <RiCpuLine size={20} />,
  },
  {
    title: "Technical SEO service",
    desc: "Improve your website’s core vitals performance with expert technical SEO. We fix crawling/indexing issues, optimize site speed, enhance mobile-friendliness, and ensure compliance.",
    tag: "Core vitals & indexing",
    icon: <RiSearchEyeLine size={20} />,
  },
];

export default function SeoExpertiseSection() {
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

  const syneStyle = { fontFamily: "'Syne', sans-serif" };

  const handleSubmit = async (e) => {
    e.preventDefault();
    loading(true);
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
    <section className="bg-black text-white py-24 px-6 relative overflow-hidden select-none border-t border-white/5 font-sans">
      {/* 📥 Fonts Linkage Context */}
      <link
        href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&display=swap"
        rel="stylesheet"
      />

      {/* Structural Accent Blur Layers */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-600/[0.02] blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/[0.01] blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Upper Focus Grid Row */}
        <div className="grid lg:grid-cols-12 gap-12 items-start border-b border-white/10 pb-16 mb-16">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-purple-400 capitalize bg-purple-500/10 px-3.5 py-1.5 rounded-full border border-purple-500/20 mb-5">
              Enterprise visibility
            </div>
            <h2
              style={syneStyle}
              className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.15] capitalize font-syne"
            >
              Why choose Oktopus-Tech for your SEO strategy?
            </h2>
          </div>

          <div className="lg:col-span-7 grid md:grid-cols-2 gap-8 text-gray-400 text-sm md:text-base font-light leading-relaxed">
            <p>
              Our dedicated enterprise SEO team of experts has helped brands and
              global enterprises achieve top rankings and sustainable organic
              growth since 2018. We modify setups according to your unique
              business parameters, ensuring maximum computational search engine
              dominance.
            </p>
            <p>
              Capitalise on advanced tooling arrays, core data-driven analytics
              insights, and clean performance indexing reports. Whether you are
              an established multi-national corporation or a rapidly growing
              startup ecosystem, our optimization methodologies scale fluidly
              with your technical footprint.
            </p>
          </div>
        </div>

        {/* Dynamic Inner Section Heading */}
        <div className="mb-10">
          <span className="text-xs font-bold tracking-widest text-neutral-500 capitalize block mb-2">
            Complete capabilities
          </span>
          <h3
            style={syneStyle}
            className="text-2xl md:text-3xl font-bold tracking-tight text-white capitalize font-syne"
          >
            Related search optimization ecosystems
          </h3>
        </div>

        {/* Multi-Grid Capabilities Loop Track */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {seoServices.map((service, idx) => (
            <div
              key={idx}
              className="group bg-neutral-950 border border-white/5 hover:border-purple-500/20 p-6 rounded-2xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-9 h-9 rounded-xl bg-purple-500/5 border border-purple-500/10 flex items-center justify-center text-purple-400 group-hover:bg-purple-500 group-hover:text-black transition-all duration-300">
                    {service.icon}
                  </div>
                  <span className="text-[10px] font-bold tracking-wider text-neutral-600 group-hover:text-purple-400 transition-colors capitalize">
                    {service.tag}
                  </span>
                </div>
                <h4 className="text-base font-semibold tracking-tight text-white group-hover:text-purple-300 transition-colors mb-2 capitalize">
                  {service.title}
                </h4>
                <p className="text-xs text-gray-400 font-light leading-relaxed">
                  {service.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* System Interactive Call To Action Trigger */}
        <div className="mt-20 max-w-4xl mx-auto rounded-[24px] bg-neutral-950 border border-white/10 p-8 md:p-10 text-center shadow-xl">
          <p className="capitalize tracking-[0.3em] text-xs font-bold text-purple-400 mb-2">
            Audit & dominate
          </p>
          <h3
            style={syneStyle}
            className="text-2xl md:text-3xl font-bold mb-3 capitalize font-syne"
          >
            Ready to scale your organic architecture?
          </h3>
          <p className="max-w-xl mx-auto text-sm md:text-base text-gray-400 leading-6 mb-6 font-light">
            Partner with our core data extraction engineers to maximize keyword
            positioning indexing rates and drive sustainable, compounding
            visibility loops.
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-white text-black text-xs capitalize tracking-wider px-6 py-3 rounded-full hover:bg-neutral-200 font-bold transition shadow-md cursor-pointer"
          >
            Launch free technical audit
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
                    Audit requested successfully!
                  </h2>
                  <p className="text-white/70 text-sm md:text-base font-light">
                    Our data engineers will begin structural evaluations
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
                      <h2
                        style={syneStyle}
                        className="text-3xl lg:text-4xl font-bold leading-tight mb-4 capitalize font-syne"
                      >
                        Let's create something great
                      </h2>
                      <p className="text-white/60 font-light text-sm md:text-base">
                        Fill out details about your architecture, development
                        stack, or marketing strategy. Our tech stack experts
                        will review your scope immediately.
                      </p>
                    </div>
                    <div className="hidden lg:block text-xs text-white/30 font-mono capitalize">
                      Secure integrated form v1.1
                    </div>
                  </div>

                  <form
                    onSubmit={handleSubmit}
                    className="lg:col-span-8 flex flex-col justify-between gap-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-bold text-white/60 mb-2 capitalize">
                          First name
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
                          Last name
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
                          Email address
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
                          Phone number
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
                          Specify service type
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
                      {loading
                        ? "Processing Strategy..."
                        : "Submit Proposal Scope"}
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
