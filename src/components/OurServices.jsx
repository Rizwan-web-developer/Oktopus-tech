"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css"; // Styles for country code selector

const servicesData = [
  {
    id: 1,
    title: 'Annual Maintenance Service',
    description: 'We offer cost-efficient annual maintenance for your website to keep it updated with the latest norms.',
    details: 'Oktopus-Tech thrives as a website maintenance company. We provide fully managed solutions to ensure that your products are delivered error-free within a time frame. We work with businesses to give our clients the confidence they need to produce great digital products.'
  },
  {
    id: 2,
    title: 'Website Maintenance',
    description: 'At our website maintenance service, we take of your website from every technical aspect.',
    details: 'Our dedicated technical team monitors performance, secures backend vulnerabilities, updates core modules, and optimizes speed to ensure your web presence is flawless 24/7.'
  },
  {
    id: 3,
    title: 'Hosting and Administration',
    description: 'Our Hosting and Administration services will keep your site healthy, functional, and performing optimally.',
    details: 'From server provisioning to regular backups and active uptime monitoring, we scale your infrastructure seamlessly as your traffic grows.'
  },
  {
    id: 4,
    title: 'Cyber security',
    description: 'We are a trusted and trained cybersecurity provider for enterprise organizations and governments in the UAE.',
    details: 'We offer advanced penetration testing, threat detection, and robust compliance strategies to safeguard sensitive organizational assets against modern cyber threats.'
  },
  {
    id: 5,
    title: 'QA Testing',
    description: 'With a talented team of SQAs onboard we can help you with the most dependable QA testing services in UAE.',
    details: 'From manual test cases to automated regression suites, our software quality assurance pipeline guarantees robust, zero-bug delivery.'
  }
];

const OurServices = () => {
  const [activePopup, setActivePopup] = useState(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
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

  const doubledServices = [...servicesData, ...servicesData];

  // 🔒 SCREEN LOCK LOGIC: Jab koi bhi popup ya booking modal khule to body scroll lock ho jaye
  useEffect(() => {
    if (activePopup || isBookingModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [activePopup, isBookingModalOpen]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePhoneChange = (value, country) => {
    setFormData({ ...formData, phone: `+${value}`, countryName: country.name });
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
        setTimeout(() => setIsBookingModalOpen(false), 2000);
      } else {
        setStatus({ loading: false, msg: data.message || "Something went wrong." });
      }
    } catch (error) {
      console.error(error);
      setStatus({ loading: false, msg: "Server Error. Try again later." });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#05050a] text-white py-20 px-6 overflow-hidden select-none font-sans">
      
      {/* Background Grid Pattern & Purple Glow */}
      <div 
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, #ffffff 1px, transparent 1px),
            linear-gradient(to bottom, #ffffff 1px, transparent 1px)
          `,
          backgroundSize: '45px 45px'
        }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-purple-700/10 rounded-full blur-[180px] pointer-events-none" />

      {/* 🎯 Section Header Row with Heading & Justified Start A Project Button */}
      <div className="max-w-7xl mx-auto mb-16 relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Our Services</h2>
        
        {/* Premium CTA Button facing the Heading */}
        <button
          onClick={() => { setIsBookingModalOpen(true); setStatus({ loading: false, msg: "" }); }}
          className="w-fit px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold text-xs rounded-full shadow-[0_4px_15px_rgba(168,85,247,0.3)] transition-all duration-200 cursor-pointer focus:outline-none"
        >
          Start A Project
        </button>
      </div>

      {/* Slow-Moving Infinite Carousel */}
      <div className="relative w-full overflow-hidden z-10 masking-effect">
        <div 
          className="flex gap-8 pt-10 w-max hover:[animation-play-state:paused]"
          style={{ animation: 'scroll 40s linear infinite' }}
        >
          {doubledServices.map((service, index) => (
            <div
              key={`${service.id}-${index}`}
              className="relative w-[340px] md:w-[390px] h-[300px] flex flex-col justify-between p-9 rounded-[2.5rem] bg-[#14141b]/60 backdrop-blur-md shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] transition-all duration-500 ease-out hover:-translate-y-2 group"
              style={{ border: '1px solid rgba(255, 255, 255, 0.15)' }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/25 via-pink-600/5 to-transparent opacity-0 group-[&:has(button:hover)]:opacity-100 transition-opacity duration-500 pointer-events-none z-0" />
              
              <div className="relative z-10">
                <h3 className="text-[1.4rem] font-bold mb-4 text-white/95 tracking-wide">{service.title}</h3>
                <p className="text-[0.95rem] leading-relaxed text-gray-300 font-light opacity-85 line-clamp-5">{service.description}</p>
              </div>
              
              <div className="flex justify-end relative z-10">
                <button
                  onClick={() => setActivePopup(service)}
                  className="w-11 h-11 rounded-full bg-white text-black flex items-center justify-center transition-all duration-300 cursor-pointer shadow-md group/btn active:scale-95"
                >
                  <span className="text-2xl font-normal leading-none transform translate-y-[-1px] group-hover/btn:scale-110 transition-transform duration-200">+</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Information Pop-up Modal */}
      {activePopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md" onClick={() => setActivePopup(null)}>
          <div className="relative w-full max-w-2xl p-8 md:p-12 rounded-[2.5rem] border border-white/10 bg-[#0c0c14] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.9)] text-left animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setActivePopup(null)} className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-2xl text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer">&times;</button>
            <h3 className="text-3xl font-bold mb-6 text-white">{activePopup.title}</h3>
            <p className="text-base leading-relaxed text-gray-300 whitespace-pre-line">{activePopup.details}</p>
          </div>
        </div>
      )}

      {/* 🔮 START A PROJECT POPUP MODAL (Strict 90% Width & Responsive Setup) */}
      <AnimatePresence>
        {isBookingModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
            <div className="absolute inset-0" onClick={() => setIsBookingModalOpen(false)} />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-[90%] sm:max-w-lg h-auto max-h-[92vh] bg-[#0c0812] border border-purple-500/20 rounded-2xl p-6 md:p-8 shadow-[0_0_40px_rgba(168,85,247,0.15)] z-10 overflow-y-auto text-left"
            >
              <button onClick={() => setIsBookingModalOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors text-lg focus:outline-none">✕</button>

              {/* Branding Logos */}
              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-5">
                <div className="flex items-center gap-2">
                  <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center font-bold text-white text-sm shadow-md">OT</div>
                  <span className="font-bold text-sm tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">OKTOPUS-TECH</span>
                </div>
                <div className="flex gap-3 text-gray-500 text-xs font-mono">
                  <span>🚀 LIVE SUPPORT</span>
                </div>
              </div>

              <h3 className="text-xl font-extrabold text-white mb-1 tracking-tight">Start Your Project</h3>
              <p className="text-xs text-gray-400 mb-6">Fill the form to lock your discovery slot with our top tech nerds.</p>

              <form onSubmit={handleSubmit} className="space-y-4 text-sm text-white">
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" required name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 focus:border-purple-500 focus:outline-none transition-colors" />
                  <input type="text" required name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 focus:border-purple-500 focus:outline-none transition-colors" />
                </div>

                <input type="email" required name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 focus:border-purple-500 focus:outline-none transition-colors" />

                {/* Auto Country Code Phone Input */}
                <div className="phone-input-container">
                  <PhoneInput
                    country={"ae"}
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
                    <label className="block text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-1.5">Meeting Date</label>
                    <input type="date" required name="meetingDate" value={formData.meetingDate} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 focus:border-purple-500 focus:outline-none text-white [color-scheme:dark]" />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-1.5">Meeting Time</label>
                    <input type="time" required name="meetingTime" value={formData.meetingTime} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 focus:border-purple-500 focus:outline-none text-white [color-scheme:dark]" />
                  </div>
                </div>

                <button type="submit" disabled={status.loading} className="w-full py-3 mt-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg disabled:opacity-50">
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

      {/* Global CSS Core */}
      <style jsx global>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .masking-effect {
          mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fadeIn 0.2s ease-out forwards;
        }
      `}</style>

    </div>
  );
};

export default OurServices;