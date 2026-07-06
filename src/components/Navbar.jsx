"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { RiMenuLine, RiCloseLine } from "react-icons/ri";
import { FiChevronDown } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css"; // Flags aur layout ke liye styling

// Expanded Services & Sub-Services Object (With CMS, React, Next.js, etc.)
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

const Navbar = () => {
  const [change, setchange] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isServicesHovered, setIsServicesHovered] = useState(false);

  // --- Modal & Form States ---
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    countryName: "", // Form submission mein country track karne ke liye
    countryCode: "", // Dial code track karne ke liye
    mainService: "",
    subService: "",
  });

  const subServices = [
    { name: "Web Development", href: "/services/web-development" },
    { name: "Graphic Designing", href: "/services/graphic-designing" },
    {
      name: "Social Media Marketing",
      href: "/services/social-media-marketing",
    },
    { name: "SEO", href: "/services/seo" },
    { name: "AI Automation", href: "/services/ai-automation" },
    { name: "Web Hosting", href: "/services/web-hosting" },
  ];

  const clientLogos = [
    {
      src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/brand/1.svg",
    },
    {
      src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/brand/2.svg",
    },
    {
      src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/brand/3.svg",
    },
    {
      src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/brand/5.svg",
    },
    {
      src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/brand/6.svg",
    },
    {
      src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/brand/7.svg",
    },
    {
      src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/brand/8.svg",
    },
    {
      src: "https://digitalgravityprod.s3.ap-southeast-1.amazonaws.com/assets/svg/brand/10.svg",
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Form Submission Handler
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
    <>
      {/* TRANSLUCENT GRAY FOCUS STATE OVERLAY */}
      <AnimatePresence>
        {isServicesHovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-[#333336]/10 backdrop-blur-md z-30 pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* Navbar Layout Structure */}
      <div
        className={`flex justify-between mt-5 mx-auto h-[10%] p-5 items-center text-white font-bold text-md transition-all duration-300 fixed top-0 left-1/2 -translate-x-1/2 z-40 font-poppins sans-serif ${
          scrolled
            ? "w-[70%] rounded-full shadow-2xl  bg-black/10 backdrop-blur-xl  px-6 "
            : "w-full bg-transparent px-20"
        }`}
      >
        {/* Left Side: Logo Branding with Inter-sliding Animation on Hover */}
        <div className="flex items-center justify-start min-w-[280px]">
          <Link href="/">
            <motion.div
              className="flex items-center cursor-pointer relative h-20"
              initial="rest"
              whileHover="hover"
              animate="rest"
            >
              {/* Logo Image Wrapper */}
              <motion.div
                className="relative z-20 bg-transparent pr-3"
                variants={{
                  rest: {
                    x: 50, // Normal state mein logo thoda right/center ki taraf shift rahega
                    transition: { duration: 0.3, ease: "easeInOut" },
                  },
                  hover: {
                    x: 0, // Hover par logo bilkul extreme left par chala jayega
                    transition: { duration: 0.3, ease: "easeInOut" },
                  },
                }}
              >
                <Image
                  src="/oktopus-logo.png"
                  alt="Company Logo"
                  width={50}
                  height={80}
                  className="object-contain"
                />
              </motion.div>

              {/* Absolute Sliding Text Element */}
              <motion.span
                variants={{
                  rest: {
                    opacity: 0,
                    x: 50, // Logo ke thoda peeche daba rahega
                    transition: { duration: 0.2, ease: "easeInOut" },
                  },
                  hover: {
                    opacity: 1,
                    x: 65, // Logo jab left jayega, toh text right par slide ho kar aa jayega
                    transition: { duration: 0.3, ease: "easeOut" },
                  },
                }}
                className="absolute left-0 z-10 whitespace-nowrap text-xl lg:text-2xl font-bold tracking-wide bg-gradient-to-r from-white to-purple-400 bg-clip-text text-transparent font-syne capitalize pointer-events-none"
              >
                Oktopus Tech
              </motion.span>
            </motion.div>
          </Link>
        </div>
        {/* Center Navigation Links */}
        <div className="hidden md:flex h-full items-center">
          <ul className="flex items-center gap-10 lg:gap-8 md:gap-5 h-full">
            <Link
              href="/"
              className="hover:text-purple-400 transition-colors py-2 capitalize"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="hover:text-purple-400 transition-colors py-2 capitalize"
            >
              About us
            </Link>

            {/* Service Dropdown Block */}
            <div
              className="relative h-full flex items-center py-2"
              onMouseEnter={() => setIsServicesHovered(true)}
              onMouseLeave={() => setIsServicesHovered(false)}
            >
              <button className="flex items-center gap-1 hover:text-purple-400 transition-colors focus:outline-none cursor-pointer capitalize">
                Services{" "}
                <FiChevronDown
                  className={`transition-transform duration-200 ${isServicesHovered ? "rotate-180" : ""}`}
                />
              </button>

              {/* Mega Dropdown Sheet Grid */}
              <AnimatePresence>
                {isServicesHovered && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="fixed left-1/2 -translate-x-1/2 w-[85vw] max-w-[1200px] bg-[#0c0c12]/98 border border-white/10 p-12 px-16 grid grid-cols-12 gap-10 z-[999] min-h-[380px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] rounded-3xl backdrop-blur-2xl top-[70px] font-poppins sans-serif"
                  >
                    <div className="absolute -top-[30px] left-0 right-0 h-[30px] bg-transparent pointer-events-auto" />

                    {/* LEFT COLUMN: Services Node Links */}
                    <div className="col-span-7 grid grid-cols-2 gap-x-12 gap-y-4 self-start">
                      {subServices.map((service, index) => (
                        <Link
                          key={index}
                          href={service.href}
                          className="flex justify-between items-center py-4 border-b border-white/10 group hover:border-purple-500 transition-all duration-300"
                        >
                          <div className="flex items-center gap-3">
                            <span className="w-2.5 h-2.5 rounded-full bg-purple-500 shadow-[0_0_10px_#a855f7]"></span>
                            <span className="text-white/80 group-hover:text-white font-bold text-lg tracking-wide transition-colors capitalize">
                              {service.name}
                            </span>
                          </div>
                          <span className="text-white/40 group-hover:text-purple-400 group-hover:translate-x-1 transition-all duration-300 text-xl font-bold">
                            &gt;
                          </span>
                        </Link>
                      ))}
                    </div>

                    {/* RIGHT COLUMN: Client Matrix Layout */}
                    <div className="col-span-5 border-l border-white/10 pl-10 flex flex-col justify-start">
                      <div className="mb-6">
                        <h3 className="text-2xl font-light text-white/60 leading-tight font-syne capitalize">
                          5-Star Rated,
                        </h3>
                        <h3 className="text-2xl font-bold text-white leading-tight font-syne capitalize">
                          Works with GCC Giants
                        </h3>
                      </div>

                      <div className="grid grid-cols-4 gap-2 border border-white/10 bg-white/5 p-4 rounded-xl">
                        {clientLogos.map((logo, idx) => (
                          <div
                            key={idx}
                            className="h-12 flex items-center justify-center border border-white/5 rounded bg-black/40 p-2 hover:bg-purple-950/20 transition-all duration-300"
                          >
                            {logo.src ? (
                              <img
                                src={logo.src}
                                alt={`Client asset logo ${idx + 1}`}
                                className="max-h-full max-w-full object-contain filter brightness-90 hover:brightness-100 transition-all"
                              />
                            ) : (
                              <span className="text-[9px] text-white/20 font-mono capitalize">
                                Logo {idx + 1}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/blogs"
              className="hover:text-purple-400 transition-colors py-2 capitalize"
            >
              Blogs
            </Link>
            <Link
              href="/contact"
              className="hover:text-purple-400 transition-colors py-2 capitalize"
            >
              Contact Us
            </Link>
          </ul>
        </div>

        {/* Right Side Action Button */}
        <div className="hidden lg:flex items-center justify-end">
          <button
            onClick={() => setIsModalOpen(true)}
            className="p-2 px-5 rounded-full bg-white text-black font-semibold hover:bg-[#866BEC] hover:text-white transition-all whitespace-nowrap cursor-pointer capitalize"
          >
            Start a Project
          </button>
        </div>

        {/* Mobile Toggle Icons */}
        <div
          onClick={() => setchange(!change)}
          className="md:hidden lg:hidden cursor-pointer"
        >
          {change ? <RiCloseLine size={24} /> : <RiMenuLine size={24} />}
        </div>
      </div>

      {/* --- START A PROJECT MODAL --- */}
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
              className="w-[90%] h-[90%] max-w-[1400px] bg-[#0c0c12] border border-white/10 rounded-3xl m-auto shadow-2xl relative overflow-y-auto p-8 lg:p-12 text-white custom-scrollbar font-poppins sans-serif"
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
                  <h2 className="text-4xl font-bold text-green-400 mb-4 font-syne capitalize">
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
                      <h2 className="text-3xl lg:text-4xl font-bold leading-tight mb-4 font-syne capitalize">
                        Let's Create Something Great
                      </h2>
                      <p className="text-white/60 font-light">
                        Fill out details about your architecture, development
                        stack, or marketing strategy. Our tech stack experts
                        will review your scope immediately.
                      </p>
                    </div>
                    <div className="hidden lg:block text-xs text-white/30 font-mono capitalize">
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
                        <label className="block text-sm text-white/60 mb-2 capitalize">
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
                          className="w-full bg-white/5 border border-white/10 p-3 rounded-xl focus:border-purple-500 outline-none text-white transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-sm text-white/60 mb-2 capitalize">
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
                          className="w-full bg-white/5 border border-white/10 p-3 rounded-xl focus:border-purple-500 outline-none text-white transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-sm text-white/60 mb-2 capitalize">
                          Email Address
                        </label>
                        <input
                          required
                          type="email"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="w-full bg-white/5 border border-white/10 p-3 rounded-xl focus:border-purple-500 outline-none text-white transition-all"
                        />
                      </div>

                      {/* Phone Input with Padding & Auto-Detection */}
                      <div>
                        <label className="block text-sm text-white/60 mb-2 capitalize">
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
                          inputClass="!w-full !bg-white/5 !border-white/10 !p-3 !pl-[55px] !h-auto !rounded-xl !text-white focus:!border-purple-500"
                          dropdownClass="!bg-[#0c0c12] !text-white"
                          searchClass="!bg-[#0c0c12] !text-white !border-white/10"
                          buttonClass="!bg-transparent !border-none !pl-2"
                        />
                      </div>

                      {/* Main Service Select */}
                      <div>
                        <label className="block text-sm text-white/60 mb-2 capitalize">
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
                          className="w-full bg-white/5 border border-white/10 p-3 rounded-xl focus:border-purple-500 outline-none text-white transition-all capitalize"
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
                        <label className="block text-sm text-white/60 mb-2 capitalize">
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
                          className="w-full bg-white/5 border border-white/10 p-3 rounded-xl focus:border-purple-500 outline-none text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed capitalize"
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
                      className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold p-4 rounded-xl mt-4 transition-all uppercase tracking-wider cursor-pointer disabled:opacity-50"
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

      {/* Fullscreen Mobile Drawer Menu */}
      <AnimatePresence>
        {change && (
          <motion.div
            className="md:hidden fixed top-0 left-0 bg-black text-white w-[100%] z-[995] h-screen pt-32 px-10 font-poppins sans-serif"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <ul className="flex flex-col items-center gap-6 p-5 text-lg font-bold">
              <Link
                href="/"
                onClick={() => setchange(false)}
                className="capitalize"
              >
                Home
              </Link>
              <Link
                href="/about"
                onClick={() => setchange(false)}
                className="capitalize"
              >
                About us
              </Link>
              <span className="text-purple-400 capitalize">Services</span>
              <div className="flex flex-col items-center gap-3 bg-white/5 w-full py-3 rounded-2xl border border-white/5">
                {subServices.map((service, index) => (
                  <Link
                    key={index}
                    href={service.href}
                    onClick={() => setchange(false)}
                    className="text-sm font-medium text-white/60 hover:text-white capitalize"
                  >
                    {service.name}
                  </Link>
                ))}
              </div>
              <Link
                href="/blogs"
                onClick={() => setchange(false)}
                className="capitalize"
              >
                Blogs
              </Link>
              <Link
                href="/contact"
                onClick={() => setchange(false)}
                className="capitalize"
              >
                Contact Us
              </Link>
              <button
                onClick={() => {
                  setchange(false);
                  setIsModalOpen(true);
                }}
                className="p-2 px-6 rounded-full bg-white text-black font-semibold mt-4 capitalize"
              >
                Start A Project
              </button>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
