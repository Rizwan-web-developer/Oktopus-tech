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

const services = [
  {
    number: "01",
    title: "Corporate Website Development",
    description:
      "Build a strong online presence with a professional, scalable, and SEO-friendly corporate website that enhances credibility and business growth.",
    tags: ["Corporate", "SEO Friendly", "Scalable"],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=700&auto=format&fit=crop",
  },
  {
    number: "02",
    title: "Websites for Startups",
    description:
      "Get a cost-effective, high-performing website tailored for startups, designed to attract investors, customers, and early adopters.",
    tags: ["Startup", "Fast", "Modern"],
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=700&auto=format&fit=crop",
  },
  {
    number: "03",
    title: "Landing & Promo Sites",
    description:
      "Boost conversions with sleek, high-impact landing and promotional pages optimised for marketing campaigns, product launches, and lead generation.",
    tags: ["Landing Page", "Marketing", "Lead Generation"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=700&auto=format&fit=crop",
  },
  {
    number: "04",
    title: "E-Commerce Development",
    description:
      "Create a powerful online store with seamless shopping experiences, secure payment gateways, and advanced features to drive sales.",
    tags: ["E-Commerce", "Payments", "Shopping"],
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=700&auto=format&fit=crop",
  },
  {
    number: "05",
    title: "Website Redesign Service",
    description:
      "Revamp your existing website with a fresh, modern design, improved functionality, and enhanced user experience to stay ahead of the competition.",
    tags: ["Redesign", "UI/UX", "Performance"],
    image:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=700&auto=format&fit=crop",
  },
];

export default function ExpertiseSection() {
  // --- Modal & Form States ---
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
    <section className="bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="uppercase tracking-[0.35em] text-sm text-gray-400">
            Our Expertise
          </p>
          <h2 className="text-4xl md:text-6xl font-semibold mt-4">
            Web Development Services
          </h2>
        </div>

        {/* Services List Grid */}
        <div className="space-y-12">
          {services.map((service) => (
            <div
              key={service.number}
              className="grid lg:grid-cols-2 gap-12 items-center border-b border-white/10 pb-12"
            >
              {/* Left Image */}
              <div className="relative rounded-3xl overflow-hidden aspect-[16/10]">
                <Image
                  src={service.image}
                  alt={service.title}
                  width={700}
                  height={450}
                  className="w-full h-full object-cover"
                  unoptimized
                />
              </div>

              {/* Right Content */}
              <div>
                <span className="text-gray-500 text-sm">{service.number}</span>
                <h3 className="text-3xl font-semibold mt-3 mb-5">
                  {service.title}
                </h3>
                <p className="text-gray-400 leading-8">{service.description}</p>
                <div className="flex flex-wrap gap-3 mt-8">
                  {services.map(
                    (item) =>
                      item.number === service.number &&
                      service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-5 py-2 rounded-full border border-white/15 bg-white/5 text-sm hover:bg-white hover:text-black transition cursor-pointer"
                        >
                          {tag}
                        </span>
                      )),
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA (Chota size, Compact Text, Dark Theme) */}
        <div className="mt-16 max-w-4xl mx-auto rounded-[24px] bg-neutral-950 border border-white/10 p-8 md:p-10 text-center shadow-xl">
          <p className="uppercase tracking-[0.3em] text-xs text-purple-400 mb-2">
            Ready?
          </p>
          <h3 className="text-2xl md:text-3xl font-semibold mb-3">
            Ready to Transform Your Online Presence?
          </h3>
          <p className="max-w-xl mx-auto text-sm text-gray-400 leading-6 mb-6">
            Let our web development agency create a website that sets you apart.
            Get a free consultation today.
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-white text-black text-sm px-6 py-3 rounded-full hover:bg-neutral-200 font-semibold transition shadow-md"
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
              {/* Close Button */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 text-white/60 hover:text-white cursor-pointer z-50 bg-white/5 p-2 rounded-full border border-white/10"
              >
                <RiCloseLine size={28} />
              </button>

              {success ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <h2 className="text-4xl font-bold text-green-400 mb-4">
                    Project Submitted Successfully!
                  </h2>
                  <p className="text-white/70 text-lg">
                    Our team will get back to you with a detailed strategy soon.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
                  {/* Left branding section */}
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

                  {/* Right Dynamic Form Container */}
                  <form
                    onSubmit={handleSubmit}
                    className="lg:col-span-8 flex flex-col justify-between gap-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Inputs */}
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

                      {/* Phone Input (FIXED) */}
                      <div>
                        <label className="block text-xs text-white/60 mb-2">
                          Phone Number
                        </label>
                        <PhoneInput
                          country={"ae"}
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

                      {/* Main Service Select */}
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

                      {/* Conditional Sub-Service Dropdown */}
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

                    {/* Action Button */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold p-4 rounded-xl mt-4 transition-all uppercase tracking-wider cursor-pointer disabled:opacity-50 text-sm"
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
