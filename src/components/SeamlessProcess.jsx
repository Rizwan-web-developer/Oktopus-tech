"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';

const processSteps = [
  {
    id: 1,
    title: 'Custom Website Design and Development',
    icon: (
      <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    items: ["Showcasing the company's ability to create adaptable solutions that align with a brand’s identity, ensuring uniqueness and personalisation."]
  },
  {
    id: 2,
    title: 'Professional Web Development Services',
    icon: (
      <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    ),
    items: ["Emphasising expertise in developing responsive, user-friendly, and SEO-optimised websites to enhance performance and visibility."]
  },
  {
    id: 3,
    title: 'End-to-End Web Development Services',
    icon: (
      <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    items: ['Highlighting a full-cycle approach, managing everything from initial concept to final launch, ensuring a seamless process.']
  },
  {
    id: 4,
    title: 'Dedicated Web Development Team:',
    icon: (
      <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.64 8.38m6.06 6a14.97 14.97 0 01-12.13 6.16A14.97 14.97 0 018.38 8.4m6.06 6l-6-6m0 0V3.75m0 4.65H3.75" />
      </svg>
    ),
    items: ['Underlining the presence of skilled developers, designers, and strategists who collaborate to deliver high-quality web solutions']
  }
];

const SeamlessProcess = () => {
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
    <section className="relative min-h-screen bg-[#05050a] text-white py-24 px-6 md:px-16 overflow-hidden select-none font-sans">
      
      {/* 📥 Direct Google Fonts Injection for Syne */}
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&display=swap" rel="stylesheet" />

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
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[160px] pointer-events-none z-0" />

      {/* Main Container Layout */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start relative z-10">
        
        {/* Left Hand Content: Persistent Heading + Button */}
        <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-24">
          <div className="space-y-6">
            <h2 
              style={syneStyle} 
              className="text-4xl md:text-5xl font-bold leading-[1.15] text-white capitalize font-syne"
            >
              Why Hire Oktopus-Tech to Get Digital?
            </h2>
            <p className="text-gray-400 font-light leading-relaxed text-sm md:text-base max-w-md font-sans">
              We have a dedicated team of web developers to cater to your business needs. Our web development company provides values like
            </p>
          </div>

          {/* Start A Project Button */}
          <motion.button 
            whileHover={{ scale: 1.02 }} 
            whileTap={{ scale: 0.98 }} 
            onClick={() => { setIsModalOpen(true); setStatus({ loading: false, msg: "" }); }} 
            className="w-fit px-7 py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold text-xs capitalize tracking-wider rounded-full shadow-[0_4px_15px_rgba(168,85,247,0.3)] transition-all duration-200 cursor-pointer block font-sans"
          >
            Start A Project
          </motion.button>
        </div>

        {/* Right Hand Content: Process Blocks Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          {processSteps.map((step) => (
            <div
              key={step.id}
              className="relative p-8 rounded-[2.2rem] bg-[#12121a]/70 border shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-500 hover:-translate-y-1.5 flex flex-col justify-between group"
              style={{
                border: '1px solid rgba(255, 255, 255, 0.12)'
              }}
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <h3 
                    style={syneStyle}
                    className="text-2xl font-bold text-white/95 group-hover:text-purple-400 transition-colors duration-300 capitalize font-syne"
                  >
                    {step.title}
                  </h3>
                  <div className="w-11 h-11 rounded-full border border-white/10 bg-white/[0.04] flex items-center justify-center shadow-inner">
                    {step.icon}
                  </div>
                </div>

                <ul className="space-y-4 font-sans">
                  {step.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-[0.93rem] text-gray-300/90 font-light">
                      <span className="w-2 h-2 rounded-full bg-purple-500 mt-[7px] shrink-0 shadow-[0_0_8px_#a855f7]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* 🔮 FULLY INTEGRATED POPUP MODAL FORM */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto font-sans">
            <div className="absolute inset-0" onClick={() => setIsModalOpen(false)} />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-[100%] sm:max-w-lg mt-20 h-auto max-h-[92vh] bg-[#0c0812] border border-purple-500/20 rounded-2xl p-6 md:p-8 shadow-[0_0_40px_rgba(168,85,247,0.15)] z-10 overflow-y-auto"
            >
              <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors text-lg focus:outline-none">✕</button>

              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-5">
                <div className="flex items-center gap-2">
                  <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center font-bold text-white text-sm shadow-md">OT</div>
                  <span className="font-bold text-sm tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 ">Oktopus-Tech</span>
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
              <p className="text-xs text-gray-400 mb-6">Fill the form to lock your discovery slot with our top tech nerds.</p>

              <form onSubmit={handleSubmit} className="space-y-4 text-sm text-white">
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" required name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 focus:border-purple-500 focus:outline-none transition-colors" />
                  <input type="text" required name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 focus:border-purple-500 focus:outline-none transition-colors" />
                </div>

                <input type="email" required name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 focus:border-purple-500 focus:outline-none transition-colors" />

                <div className="phone-input-container">
                  <PhoneInput
                    country={"pk"} 
                    enableSearch={true}
                    value={formData.phone}
                    onChange={handlePhoneChange}
                    inputProps={{ required: true, name: "phone" }}
                    containerClass="!w-full"
                    inputClass="!w-full !h-11 !bg-white/5 !text-white !border-white/10 !rounded-xl !pl-14 focus:!border-purple-500 focus:!outline-none"
                    buttonClass="!bg-transparent !border-white/10 !rounded-l-xl !w-12 hover:!bg-white/5"
                    dropdownClass="!bg-[#120d1a] !text-white !border-white/10 !rounded-xl"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] capitalize font-bold text-gray-400 tracking-wider mb-1.5">Meeting Date</label>
                    <input type="date" required name="meetingDate" value={formData.meetingDate} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 focus:border-purple-500 focus:outline-none text-white [color-scheme:dark]" />
                  </div>
                  <div>
                    <label className="block text-[10px] capitalize font-bold text-gray-400 tracking-wider mb-1.5">Meeting Time</label>
                    <input type="time" required name="meetingTime" value={formData.meetingTime} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 focus:border-purple-500 focus:outline-none text-white [color-scheme:dark]" />
                  </div>
                </div>

                <button type="submit" disabled={status.loading} className="w-full py-3 mt-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-purple-900/20 disabled:opacity-50 capitalize">
                  {status.loading ? "Processing..." : "Confirm Booking"}
                </button>

                {status.msg && (
                  <p className={`text-center text-xs font-semibold mt-2 ${status.msg.includes("Success") ? "text-emerald-400" : "text-rose-400"}`}>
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
};

export default SeamlessProcess;