"use client";

import React, { useState } from "react";
import Image from "next/image";
import { RiCloseLine } from "react-icons/ri";
import { motion, AnimatePresence } from "framer-motion";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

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

const smmReasons = [
  {
    number: "01",
    title: "Social media strategy",
    description:
      "We develop a data-driven strategy to transform your brand, ensuring your brand aligns with your business goals perfectly across all major digital channels.",
    tags: ["Data-driven", "Brand alignment", "Growth strategy"],
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=700&auto=format&fit=crop",
  },
  {
    number: "02",
    title: "Human-first social",
    description:
      "We prioritise authentic connections, fostering meaningful interactions with your audience to build trust and long-term brand loyalty.",
    tags: ["Authentic connections", "Community building", "Brand trust"],
    image:
      "https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?q=80&w=700&auto=format&fit=crop",
  },
  {
    number: "03",
    title: "Social media advertising",
    description:
      "Align every ad with a targeted audience, split testing, and informed adjustments to ensure optimal conversions and compounding engagements.",
    tags: ["Targeted ads", "A/B testing", "High ROI"],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=700&auto=format&fit=crop",
  },
  {
    number: "04",
    title: "Social media management",
    description:
      "From content scheduling to community engagement, we handle your social presence, ensuring consistency, professional oversight, and organic growth.",
    tags: ["Content scheduling", "Community management", "Consistent presence"],
    image:
      "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=700&auto=format&fit=crop",
  },
  {
    number: "05",
    title: "Content creation",
    description:
      "Stand out with engaging content graphics, videos, and professional copy that resonates with your audience and strengthens your brand in the industry you want to impact.",
    tags: ["Engaging graphics", "Video production", "Copywriting"],
    image:
      "https://images.unsplash.com/photo-1493612276216-ee3925520721?q=80&w=700&auto=format&fit=crop",
  },
];

export default function SmmExpertiseSection() {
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
    mainService: "social_media_marketing",
    subService: "Content Strategy & Copywriting",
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
    <section className="bg-black text-white py-16 select-none font-sans">
      {/* 📥 Fonts Linkage Context */}
      <link
        href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&display=swap"
        rel="stylesheet"
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <p className="capitalize tracking-[0.35em] text-xs font-bold text-gray-400">
            Why Oktopus-Tech
          </p>
          <h2
            style={syneStyle}
            className="text-3xl md:text-5xl font-bold mt-4 mb-5 tracking-tight capitalize font-syne"
          >
            Why hire us for your social media management?
          </h2>
          <p className="text-gray-400 text-sm md:text-base leading-7 font-light">
            Outsourcing your social media to a trusted specialist social media
            agency that's been doing it for over a decade is a smart choice. We
            navigate trends, algorithm changes, and audience parameters
            systematically.
          </p>
        </div>

        {/* Vertical Items Loop Track */}
        <div className="space-y-16">
          {smmReasons.map((reason) => (
            <div
              key={reason.number}
              className="grid lg:grid-cols-2 gap-12 items-center border-b border-white/10 pb-12"
            >
              {/* Left Side Visual Content */}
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

              {/* Right Side Text Data */}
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
                <p className="text-gray-400 leading-8 text-sm md:text-base font-light">
                  {reason.description}
                </p>
                <div className="flex flex-wrap gap-3 mt-8">
                  {reason.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-5 py-2 rounded-full border border-white/15 bg-white/5 text-xs text-gray-300 hover:bg-white hover:text-black transition cursor-pointer duration-300 capitalize"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic CTA Component */}
        <div className="mt-20 max-w-4xl mx-auto rounded-[24px] bg-neutral-950 border border-white/10 p-8 md:p-10 text-center shadow-xl">
          <p className="capitalize tracking-[0.3em] text-xs font-bold text-purple-400 mb-2">
            Scale socially
          </p>
          <h3
            style={syneStyle}
            className="text-2xl md:text-3xl font-bold mb-3 capitalize font-syne"
          >
            Ready to amplify your digital authority?
          </h3>
          <p className="max-w-xl mx-auto text-sm md:text-base text-gray-400 leading-6 mb-6 font-light">
            Let our experienced team manage, create, and optimize your complete
            social architecture for maximum growth.
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-white text-black text-xs capitalize tracking-wider px-6 py-3 rounded-full hover:bg-neutral-200 font-bold transition shadow-md cursor-pointer"
          >
            Launch your SMM strategy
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
                    Project submitted successfully!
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
