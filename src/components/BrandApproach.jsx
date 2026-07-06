"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css"; 

const approachSteps = [
  {
    id: "01",
    title: "Strategy & Positioning",
    desc: "Through collaborative workshops, we align stakeholders on objectives and challenges to define your unique selling points and positioning."
  },
  {
    id: "02",
    title: "Competitor & Market Research",
    desc: "We craft detailed audience personas, analyse market positioning, and develop mood boards to guide your brand’s aesthetic direction."
  },
  {
    id: "03",
    title: "Personality & Messaging",
    desc: "Establish messaging hierarchy, refine USPs, and define your brand archetype for a cohesive tone of voice that resonates."
  },
  {
    id: "04",
    title: "Concept Ideation",
    desc: "Develop a strong visual identity exploring logos, typography, and palettes, testing multiple routes to strike the perfect balance."
  },
  {
    id: "05",
    title: "Brand Activation",
    desc: "Bring your brand to life with animated logos, social media kits, bespoke illustrations, and merchandise for a seamless rollout."
  },
  {
    id: "06",
    title: "Brand Guidelines",
    desc: "Comprehensive guidelines covering layout, colours, and typography in a user-friendly format to ensure your brand scales effortlessly."
  }
];

export default function BrandApproach() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",       
    countryName: "", 
    meetingDate: "",
    meetingTime: "",
  });
  const [status, setStatus] = useState({ loading: false, msg: "" });

  const syneStyle = { fontFamily: "'Syne', sans-serif" };

  // 🔒 Background Scroll Lock Handler
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [isModalOpen]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePhoneChange = (value, country) => {
    setFormData({ 
      ...formData, 
      phone: `+${value}`, 
      countryName: country.name 
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, msg: "" });

    try {
      const res = await fetch("/api/schedule-call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus({ loading: false, msg: "🎉 Success! Check your inbox." });
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          countryName: "",
          meetingDate: "",
          meetingTime: "",
        });
        setTimeout(() => setIsModalOpen(false), 2000);
      } else {
        setStatus({ loading: false, msg: data.message || "Something went wrong." });
      }
    } catch (error) {
      console.error(error);
      setStatus({ loading: false, msg: "Server Error. Try again later." });
    }
  };

  return (
    <section className="bg-[#050508] text-white py-16 px-6 md:px-12 select-none font-sans overflow-hidden relative">
      
      {/* 📥 Direct Google Fonts Injection for Syne */}
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&display=swap" rel="stylesheet" />

      <div className="max-w-6xl mx-auto">
        
        {/* Header Section with Integrated Button */}
        <div className="mb-12 border-b border-white/10 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-bold tracking-widest text-purple-500 capitalize block mb-2">
              Our Process
            </span>
            <h2 
              style={syneStyle} 
              className="text-2xl md:text-3xl font-bold capitalize tracking-tight text-white font-syne"
            >
              Brand Designing Approach
            </h2>
            <p className="text-sm md:text-base text-gray-400 max-w-md font-light leading-relaxed mt-2">
              While each project is uniquely tailored, here’s an overview of our typical process—from research to activation.
            </p>
          </div>
          
          {/* 🛠️ Start A Project Button Added Right into Layout */}
          <motion.button 
            whileHover={{ scale: 1.02 }} 
            whileTap={{ scale: 0.98 }} 
            onClick={() => { setIsModalOpen(true); setStatus({ loading: false, msg: "" }); }} 
            className="w-fit px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs capitalize tracking-wider rounded-full shadow-[0_4px_15px_rgba(168,85,247,0.2)] transition-all duration-200 cursor-pointer h-fit"
          >
            Start A Project
          </motion.button>
        </div>

        {/* Dense Compact Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {approachSteps.map((step) => (
            <motion.div
              key={step.id}
              whileHover={{ y: -4, borderColor: "rgba(168, 85, 247, 0.4)" }}
              transition={{ duration: 0.3 }}
              className="p-5 rounded-2xl bg-[#0d0d12] border border-white/5 flex flex-col justify-between group transition-colors duration-300 hover:bg-[#121218]"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-bold text-purple-500/50 group-hover:text-purple-400 transition-colors">
                    {step.id}
                  </span>
                  <div className="w-1.5 h-1.5 rounded-full bg-white/10 group-hover:bg-purple-500 transition-colors shadow-[0_0_8px_#a855f7]" />
                </div>
                
                <h3 
                  style={syneStyle} 
                  className="text-base font-bold text-white/90 mb-2 tracking-tight group-hover:text-white transition-colors capitalize font-syne"
                >
                  {step.title}
                </h3>
                
                <p className="text-xs sm:text-sm text-gray-400 font-light leading-relaxed line-clamp-3 group-hover:text-gray-300 transition-colors">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* 🔮 FULLY FUNCTIONAL MODAL POPUP BACKDROP & CONTAINER */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
            <div className="absolute inset-0" onClick={() => setIsModalOpen(false)} />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-[100%] sm:max-w-lg mt-20 h-auto max-h-[92vh] bg-[#0c0812] border border-purple-500/20 rounded-2xl p-6 md:p-8 shadow-[0_0_40px_rgba(168,85,247,0.15)] z-10 overflow-y-auto font-sans"
            >
              <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors text-lg focus:outline-none">✕</button>

              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-5">
                <div className="flex items-center gap-2">
                  <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center font-bold text-white text-sm shadow-md">OT</div>
                  <span 
                    style={syneStyle} 
                    className="font-bold text-sm tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 font-syne"
                  >
                    OKTOPUS-TECH
                  </span>
                </div>
                <div className="flex gap-3 text-gray-500 text-xs font-mono">
                  <span className="capitalize">🚀 Live Support</span>
                </div>
              </div>

              <h3 
                style={syneStyle} 
                className="text-xl font-bold text-white mb-1 tracking-tight capitalize font-syne"
              >
                Start Your Project
              </h3>
              <p className="text-sm text-gray-400 mb-6 font-light">Fill the form to lock your discovery slot with our top tech nerds.</p>

              <form onSubmit={handleSubmit} className="space-y-4 text-sm text-white font-sans">
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" required name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 focus:border-purple-500 focus:outline-none transition-colors font-light" />
                  <input type="text" required name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 focus:border-purple-500 focus:outline-none transition-colors font-light" />
                </div>

                <input type="email" required name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 focus:border-purple-500 focus:outline-none transition-colors font-light" />

                <div className="phone-input-container">
                  <PhoneInput
                    country={"pk"} 
                    enableSearch={true}
                    value={formData.phone}
                    onChange={handlePhoneChange}
                    inputProps={{ required: true, name: "phone" }}
                    containerClass="!w-full"
                    inputClass="!w-full !h-11 !bg-white/5 !text-white !border-white/10 !rounded-xl !pl-14 focus:!border-purple-500 focus:!outline-none font-light"
                    buttonClass="!bg-transparent !border-white/10 !rounded-l-xl !w-12 hover:!bg-white/5"
                    dropdownClass="!bg-[#120d1a] !text-white !border-white/10 !rounded-xl"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] capitalize font-bold text-gray-400 tracking-wider mb-1.5">Meeting Date</label>
                    <input type="date" required name="meetingDate" value={formData.meetingDate} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 focus:border-purple-500 focus:outline-none text-white [color-scheme:dark] font-light" />
                  </div>
                  <div>
                    <label className="block text-[10px] capitalize font-bold text-gray-400 tracking-wider mb-1.5">Meeting Time</label>
                    <input type="time" required name="meetingTime" value={formData.meetingTime} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 focus:border-purple-500 focus:outline-none text-white [color-scheme:dark] font-light" />
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={status.loading} 
                  className="w-full py-3 mt-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold rounded-xl transition-all duration-200 shadow-lg shadow-purple-900/20 disabled:opacity-50 capitalize"
                >
                  {status.loading ? "Processing..." : "Confirm Booking"}
                </button>

                {status.msg && (
                  <p className={`text-center text-sm font-bold mt-2 ${status.msg.includes("Success") ? "text-emerald-400" : "text-rose-400"}`}>
                    {status.msg}
                  </p>
                )}
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}