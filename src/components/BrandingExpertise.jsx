"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css"; 

const expertiseItems = [
  {
    id: 1,
    title: "Logo Design",
    desc: "Your logo is the face of your brand. We design unique, memorable logos that reflect your business’s personality and values, ensuring instant recognition.",
    icon: (
      <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-1.242 2.25 2.25 0 012.4-2.245 4.5 4.5 0 00-2.62-4.136z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.47 16.122a3 3 0 015.78 1.128 2.25 2.25 0 002.4 2.245 4.5 4.5 0 01-8.4-1.242 2.25 2.25 0 00-2.4-2.245 4.5 4.5 0 012.62-4.136z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 13.5a3.75 3.75 0 100-7.5 3.75 3.75 0 000 7.5z" />
      </svg>
    )
  },
  {
    id: 2,
    title: "Brand Style Guides",
    desc: "Consistency builds trust. Our brand style guides define logo usage, colours, typography, and imagery so your brand looks polished across all platforms.",
    icon: (
      <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 01-6 2.292m0-14.25v14.25" />
      </svg>
    )
  },
  {
    id: 3,
    title: "Business Cards & Stationery",
    desc: "Leave a lasting impression. We design elegant business cards, letterheads, and branded stationery that reinforce professionalism and credibility.",
    icon: (
      <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
      </svg>
    )
  },
  {
    id: 4,
    title: "Fonts & Typography",
    desc: "Typography speaks volumes. We select custom fonts and typography styles that align with your brand’s voice, enhancing readability and visual appeal.",
    icon: (
      <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 21l5.25-11.25L21 21m-9-3h7.5M3 5.625c0-.621.504-1.125 1.125-1.125h12.75c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125H12v9.75c0 .621-.504 1.125-1.125 1.125h-1.5A1.125 1.125 0 018.25 18V8.25H4.125A1.125 1.125 0 013 7.125v-1.5z" />
      </svg>
    )
  },
  {
    id: 5,
    title: "Presentation Design",
    desc: "Make an impact with every pitch. We create sleek, on-brand presentations that communicate your message effectively and impress stakeholders.",
    icon: (
      <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m-9.5-6h10.5" />
      </svg>
    )
  }
];

export default function BrandingExpertise() {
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
              Our Expertise in Logo & Branding Design Services
            </h2>
            <p className="text-gray-400 font-light leading-relaxed text-sm md:text-base max-w-md">
              As a top branding agency in the UK and Pakistan, we specialise in fashioning powerful visual identities that make your brand striking. Our brand identity services cover every element needed to create a cohesive and professional brand presence.
            </p>
          </div>

          {/* Integrated Dynamic CTA Unit */}
          <div className="pt-4 border-t border-white/5 space-y-4">
            <p className="text-sm md:text-base font-light text-purple-300">
              Ready to break through?
            </p>
            <motion.button 
              whileHover={{ scale: 1.02 }} 
              whileTap={{ scale: 0.98 }} 
              onClick={() => { setIsModalOpen(true); setStatus({ loading: false, msg: "" }); }} 
              className="w-fit px-7 py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs capitalize tracking-wider rounded-full shadow-[0_4px_15px_rgba(168,85,247,0.3)] transition-all duration-200 cursor-pointer block"
            >
              Start Your Project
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