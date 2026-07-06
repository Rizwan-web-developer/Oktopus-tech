"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css"; 

const expertiseItems = [
  {
    id: 1,
    title: "Advanced CRM Integrations",
    desc: "We build continuous structural bridges syncing client interactions. From Salesforce and HubSpot to custom database layers, we ensure your sales pipelines move flawlessly without manual data logging.",
    icon: (
      <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    )
  },
  {
    id: 2,
    title: "n8n & Next-Gen Node Engines",
    desc: "Ditch repetitive operational limits. Utilizing decentralized automation environments like n8n, we build visually mapped logic loops that handle thousands of intricate conditional triggers securely.",
    icon: (
      <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75A1.875 1.875 0 0120.25 6.375v1.5a1.875 1.875 0 01-1.875 1.875H5.625A1.875 1.875 0 013.75 7.875v-1.5A1.875 1.875 0 015.625 4.5z" />
      </svg>
    )
  },
  {
    id: 3,
    title: "Make & Zapier Ecosystems",
    desc: "We construct reliable instant cloud flows using multi-app tools like Make and Zapier. Connect external assets seamlessly and move web hooks across systems with zero latency or human error.",
    icon: (
      <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
      </svg>
    )
  },
  {
    id: 4,
    title: "Automated Development Funnels",
    desc: "Speed up your product cycles. We wire up code generation checks, automated continuous deployment (CI/CD) pipelines, cloud server monitoring, and script triggers that keep software active.",
    icon: (
      <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    )
  },
  {
    id: 5,
    title: "Automated Design Pipelines",
    desc: "Transform visual engineering. We establish workflows that automatically update design properties, generate personalized dynamic image templates, and distribute graphic outputs instantly.",
    icon: (
      <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-1.242 2.25 2.25 0 012.4-2.245 4.5 4.5 0 00-2.62-4.136z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-2.25-2.25M21 7.5v4.5m0-4.5H16.5" />
      </svg>
    )
  }
];

export default function AIAutomationExpertise() {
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
    <section className="relative min-h-screen bg-[#05050a] text-white py-24 px-6 md:px-16 overflow-hidden select-none font-sans">
      
      {/* 📥 Direct Google Fonts Injection for Syne */}
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght=700;800&display=swap" rel="stylesheet" />

      {/* Background Micro Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.06] pointer-events-none z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, #ffffff 1px, transparent 1px),
            linear-gradient(to bottom, #ffffff 1px, transparent 1px)
          `,
          backgroundSize: '45px 45px'
        }}
      />

      {/* Subtle Purple Dynamic Background Glow */}
      <div className="absolute top-1/4 right-1/4 w-[550px] h-[550px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none z-0" />

      {/* Main Layout Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start relative z-10">
        
        {/* Left Side: Dynamic Sidebar with Sticky Heading & CTA */}
        <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-24">
          <div className="space-y-5">
            <span className="text-purple-400 font-bold capitalize tracking-widest text-xs block">
              What We Excel At
            </span>
            <h2 
              style={syneStyle} 
              className="text-4xl md:text-5xl font-bold leading-[1.15] tracking-tight text-white font-syne capitalize"
            >
              Our Expertise in Intelligent AI & Workflow Automation
            </h2>
            <p className="text-gray-400 font-light leading-relaxed text-sm md:text-base max-w-md">
              We engineer custom autonomous environments designed to offload complexity. By combining industry-grade tools with customized logic hooks, we turn slow manual steps into fast, error-free operations.
            </p>
          </div>

          {/* Integrated Dynamic CTA Unit */}
          <div className="pt-4 border-t border-white/5 space-y-4">
            <p className="text-sm md:text-base font-light text-purple-300">
              Ready to automate your systems?
            </p>
            <motion.button 
              whileHover={{ scale: 1.02 }} 
              whileTap={{ scale: 0.98 }} 
              onClick={() => { setIsModalOpen(true); setStatus({ loading: false, msg: "" }); }} 
              className="w-fit px-7 py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs capitalize tracking-wider rounded-full shadow-[0_4px_15px_rgba(168,85,247,0.3)] transition-all duration-200 cursor-pointer block"
            >
              Build Your Architecture
            </motion.button>
          </div>
        </div>

        {/* Right Side: Showcase Cards Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          {expertiseItems.map((item) => (
            <div
              key={item.id}
              className="relative p-8 rounded-[2.2rem] bg-[#12121a]/70 border shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-500 hover:-translate-y-1.5 flex flex-col justify-between group"
              style={{ border: '1px solid rgba(255, 255, 255, 0.12)' }}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 
                    style={syneStyle} 
                    className="text-xl font-bold text-white/95 group-hover:text-purple-400 transition-colors duration-300 tracking-tight capitalize font-syne"
                  >
                    {item.title}
                  </h3>
                  <div className="w-11 h-11 rounded-full border border-white/10 bg-white/[0.04] flex items-center justify-center shadow-inner shrink-0">
                    {item.icon}
                  </div>
                </div>

                <div className="flex items-start gap-3 text-sm text-gray-300/90 font-light leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-[8px] shrink-0 shadow-[0_0_8px_#a855f7]" />
                  <span>{item.desc}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* 🔮 BOOKING FORM POPUP MODAL */}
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
                    | OKTOPUS-TECH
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