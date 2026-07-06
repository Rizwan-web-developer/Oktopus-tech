"use client";

import React, { useState } from "react";
import Image from "next/image";
import { RiCloseLine } from "react-icons/ri";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";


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

const reasonsToChoose = [
  {
    number: "01",
    title: "Seamless Infrastructure & Scalability",
    description:
      "Manual errors slow down your progress. We replace broken, repetitive procedures with dynamic cloud infrastructure and AI pipelines that auto-scale based on real-time server traffic and corporate operational demands.",
    tags: ["Auto-Scaling", "Zero Downtime", "Cloud Architecture"],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=700&auto=format&fit=crop",
  },
  {
    number: "02",
    title: "Visual Logic & Advanced Integration",
    description:
      "Whether it is wiring up tools like n8n and Make or building secure database structures with HubSpot and Salesforce, we make sure your systems and visual assets talk to each other without losing data packets.",
    tags: ["n8n Ecosystem", "Make & Zapier", "CRM Webhooks"],
    image:
      "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=700&auto=format&fit=crop",
  },
  {
    number: "03",
    title: "Automated Tech & Design Pipelines",
    description:
      "We don't just stop at data syncs. Our automation environments speed up internal design work, trigger continuous deployment scripts (CI/CD) for app builds, and update cloud web instances completely unassisted.",
    tags: ["Dev Funnels", "Dynamic Assets", "CI/CD Deployment"],
    image:
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=700&auto=format&fit=crop",
  },
  {
    number: "04",
    title: "Ironclad Cloud Security",
    description:
      "Every single automated workflow and hosted server runs with severe security filtering. From standard free SSL management and DDoS mitigation setups to protected script endpoints, your operation stays safe 24/7.",
    tags: ["DDoS Shield", "SSL Encryption", "Safe Endpoint Loops"],
    image:
      "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?q=80&w=700&auto=format&fit=crop",
  },
];

export default function WhyChooseUsAutomationHosting() {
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
    mainService: "",
    subService: "",
  });

  const syneStyle = { fontFamily: "'Syne', sans-serif" };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post("/api/project-submit", formData);
      if (response.status === 200) {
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
      console.error("Submission failed:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-black text-white py-16 select-none font-sans">
      {/* 📥 Direct Google Fonts Injection for Syne */}
      <link
        href="https://fonts.googleapis.com/css2?family=Syne:wght=700;800&display=swap"
        rel="stylesheet"
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <p className="capitalize tracking-[0.35em] text-xs font-bold text-gray-400">
            Why Choose Us
          </p>
          <h2
            style={syneStyle}
            className="text-3xl md:text-5xl font-bold mt-4 mb-6 capitalize font-syne"
          >
            Why Trust Us With Your Cloud Infrastructure & AI Automation?
          </h2>
          <p className="text-gray-400 text-sm md:text-base leading-7 font-light">
            Sloppy hosting and disconnected workflows cost businesses thousands
            in lost leads. We design high-performance data pipelines and
            rock-solid cloud architecture to keep you ahead.
          </p>

          {/* Core Bullet Points Grid */}
          <div className="grid sm:grid-cols-3 gap-4 mt-8 text-left max-w-2xl mx-auto border-t border-b border-white/5 py-6">
            <div className="flex gap-2 text-sm md:text-base font-light text-gray-300">
              <span className="shrink-0 text-purple-400">✅</span> Autonomous
              24/7 Operations
            </div>
            <div className="flex gap-2 text-sm md:text-base font-light text-gray-300">
              <span className="shrink-0 text-purple-400">✅</span> 99.9% Server
              Uptime Guard
            </div>
            <div className="flex gap-2 text-sm md:text-base font-light text-gray-300">
              <span className="shrink-0 text-purple-400">✅</span> Node Engines
              with No Limits
            </div>
          </div>
        </div>

        {/* Reasons List Grid */}
        <div className="space-y-16">
          {reasonsToChoose.map((reason) => (
            <div
              key={reason.number}
              className="grid lg:grid-cols-2 gap-12 items-center border-b border-white/10 pb-12"
            >
              {/* Left Image Component */}
              <div className="relative rounded-3xl overflow-hidden aspect-[16/10]">
                <Image
                  src={reason.image}
                  alt={reason.title}
                  width={700}
                  height={450}
                  className="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 transition-all duration-500"
                  unoptimized
                />
              </div>

              {/* Right Data Layout */}
              <div>
                <span className="text-purple-500 font-mono font-bold text-sm tracking-widest">
                  {reason.number}
                </span>
                <h3
                  style={syneStyle}
                  className="text-2xl md:text-3xl font-bold mt-3 mb-5 tracking-tight capitalize font-syne"
                >
                  {reason.title}
                </h3>
                <p className="text-gray-400 leading-8 font-light text-sm md:text-base">
                  {reason.description}
                </p>

                {/* Embedded tags parser */}
                <div className="flex flex-wrap gap-3 mt-8">
                  {reason.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-5 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs text-gray-300 hover:bg-white hover:text-black transition duration-300 cursor-pointer"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Compact Dynamic Bottom CTA Section */}
        <div className="mt-20 max-w-4xl mx-auto rounded-[24px] bg-neutral-950 border border-white/10 p-8 md:p-10 text-center shadow-xl">
          <p className="capitalize tracking-[0.3em] text-xs font-bold text-purple-400 mb-2">
            Ready?
          </p>
          <h3
            style={syneStyle}
            className="text-2xl md:text-3xl font-bold mb-3 capitalize font-syne"
          >
            Ready to build your system architecture?
          </h3>
          <p className="max-w-xl mx-auto text-sm md:text-base font-light text-gray-400 leading-6 mb-6">
            Let us secure your servers and automate your design, development,
            and CRM workflows under one dashboard.
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-white text-black text-xs capitalize tracking-wider px-6 py-3 rounded-full hover:bg-neutral-200 font-bold transition shadow-md cursor-pointer"
          >
            Start Your Project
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
              {/* Close Action Handler */}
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
                  {/* Left Column Graphic Branding Card */}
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
                        With collaborative workshops, we review details about
                        your architecture, development stack, or marketing
                        strategy to ensure scalable deployment.
                      </p>
                    </div>
                    <div className="hidden lg:block text-xs text-white/30 font-mono capitalize">
                      Secure Integrated Form v1.1
                    </div>
                  </div>

                  {/* Right Form Component with State Controls */}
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

                      {/* Phone Input */}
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
                          <option value="" disabled className="bg-[#0c0c12]">
                            Select Your Service
                          </option>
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
