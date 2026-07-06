"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css"; 

const hostingExpertiseItems = [
  {
    id: 1,
    title: "Managed Cloud Architecture",
    desc: "We engineer high-availability server setups using AWS, DigitalOcean, and Google Cloud infrastructure, finely tuned for seamless load-balancing and zero down-time spikes.",
    icon: (
      <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-.778.099-1.533.284-2.253" />
      </svg>
    )
  },
  {
    id: 2,
    title: "Ironclad Security & Firewalls",
    desc: "Protect your corporate endpoints with built-in layers of DDoS protection, custom enterprise firewalls, automated malware scanners, and free Wildcard SSL credential encryption.",
    icon: (
      <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    )
  },
  {
    id: 3,
    title: "Isolated VPS Environments",
    desc: "No resource-sharing bottlenecks. We provision completely isolated Virtual Private Servers (VPS) boasting NVMe SSD storage processing and dedicated operational RAM loops.",
    icon: (
      <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3m-19.5 0a3 3 0 013-3v3m16.5 0V8.25m-16.5 0a3 3 0 013-3h13.5a3 3 0 013 3m-16.5 0h16.5" />
      </svg>
    )
  },
  {
    id: 4,
    title: "CI/CD & DevOps Automation",
    desc: "Perfect synchronization for modern products. We link deployment workflows so your staging environments update dynamically over GitHub hooks without manual script reboots.",
    icon: (
      <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 9.75L16.5 12l-2.25 2.25m-4.5 0L7.5 12l2.25-2.25M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z" />
      </svg>
    )
  },
  {
    id: 5,
    title: "Real-time Backups & Failovers",
    desc: "Rest easy knowing your database is bulletproof. We wire automated persistent state monitoring loops alongside daily snapshot routines to retrieve data states instantly.",
    icon: (
      <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
      </svg>
    )
  }
];

export default function WebHostingExpertise() {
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
              Infrastructure Setup
            </span>
            <h2 
              style={syneStyle} 
              className="text-4xl md:text-5xl font-bold leading-[1.15] tracking-tight text-white font-syne capitalize"
            >
              Enterprise Web Hosting & Secure Cloud Ecosystems
            </h2>
            <p className="text-gray-400 font-light leading-relaxed text-sm md:text-base max-w-md">
              At Oktopus-Tech, we don't just put files on a server; we build secure, dedicated hosting layers that never crash. From continuous automated snapshots to optimized load speeds, our architectures run completely unhindered.
            </p>
          </div>

          {/* Integrated Dynamic CTA Unit */}
          <div className="pt-4 border-t border-white/5 space-y-4">
            <p className="text-sm md:text-base font-light text-purple-300">
              Ready to secure your application?
            </p>
            <motion.button 
              whileHover={{ scale: 1.02 }} 
              whileTap={{ scale: 0.98 }} 
              onClick={() => { setIsModalOpen(true); setStatus({ loading: false, msg: "" }); }} 
              className="w-fit px-7 py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs capitalize tracking-wider rounded-full shadow-[0_4px_15px_rgba(168,85,247,0.3)] transition-all duration-200 cursor-pointer block"
            >
              Configure Your Server
            </motion.button>
          </div>
        </div>

        {/* Right Side: Showcase Cards Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          {hostingExpertiseItems.map((item) => (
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
                Launch Your Cloud Infrastructure
              </h3>
              <p className="text-sm text-gray-400 mb-6 font-light">Fill the form to lock your server configuration slot with our tech engineers.</p>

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
                    <label className="block text-[10px] capitalize font-bold text-gray-400 tracking-wider mb-1.5">Setup Date</label>
                    <input type="date" required name="meetingDate" value={formData.meetingDate} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 focus:border-purple-500 focus:outline-none text-white [color-scheme:dark] font-light" />
                  </div>
                  <div>
                    <label className="block text-[10px] capitalize font-bold text-gray-400 tracking-wider mb-1.5">Setup Time</label>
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