"use client";

import React, { useState } from "react";
// Automatic Country Detection ki Library Imports
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";

export default function AppDevelopmentPage() {
  const [step, setStep] = useState(1); // Step 1: Form, Step 2: OTP, Step 3: Success Card
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [otpCode, setOtpCode] = useState("");
  
  // 🚀 Form State: Ismein service pehle se "App Development" locked hai
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "", 
    budget: "AED 5K", 
    details: "",
    service: "App Development" // 👈 Database mein yeh tag save hoga
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 📩 Step 1: OTP Send Karne Ka Function
  const handleRequestOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/otp/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: formData.email }),
      });

      const data = await res.json();
      if (data.success) {
        setStep(2); 
      } else {
        setMessage(data.message || "OTP send karne mein masla aaya.");
      }
    } catch (err) {
      setMessage("Server se connect nahi ho pa raha.");
    } finally {
      setLoading(false);
    }
  };

  // 🚀 Step 2: OTP Verify Aur Data Save Karne Ka Function
  const handleVerifyAndSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          otp: otpCode,
          userData: formData 
        }),
      });

      const data = await res.json();
      if (data.success) {
        setStep(3); 
      } else {
        setMessage(data.message || "Galat OTP code hai.");
      }
    } catch (err) {
      setMessage("Verification fail ho gayi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-black text-white flex flex-col lg:flex-row items-center justify-between px-6 md:px-16 lg:px-24 pt-24 pb-6 overflow-hidden">
      
      {/* 🌌 BACKGROUND IMAGE LAYER */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/developmentbg.jpeg"  
          alt="App Development Background" 
          className="w-full h-full object-cover object-center opacity-40 select-none pointer-events-none"
        />
      </div>

      {/* LEFT COLUMN: Unique App Development Content */}
      <div className="w-full lg:w-[50%] z-10 text-center lg:text-left mb-6 lg:mb-0">
        <span className="text-xs uppercase tracking-widest text-purple-400 font-bold block mb-2">
          Mobile App Development Dubai
        </span>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-white via-white to-purple-400 bg-clip-text text-transparent">
          No.1 Custom Mobile App <br /> Development Company
        </h1>
        <p className="text-gray-400 text-base md:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
          Digital Gravity is not only the best but also a custom mobile app development company in Dubai, UAE, offering high-quality, creative, scalable app solutions for iOS, Android, and cross-platform applications. We have a team of 30+ best custom app developers delivering high-standard mobile app development services that empower your business.
        </p>
      </div>

      {/* RIGHT COLUMN: Interactive Form Box */}
      <div className="w-full lg:w-[40%] z-10">
        <div className="bg-zinc-950/80 backdrop-blur-xl border border-zinc-800 p-6 rounded-3xl shadow-2xl">
          
          {/* STEP 1: Main Query Input Form */}
          {step === 1 && (
            <form onSubmit={handleRequestOtp} className="flex flex-col gap-3.5">
              <h3 className="text-lg font-bold tracking-wide text-white">Have any questions?</h3>
              
              <div>
                <label className="block text-[11px] text-zinc-400 font-medium mb-1">Name *</label>
                <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full bg-zinc-900/90 border border-zinc-800 p-2.5 rounded-xl text-white text-sm focus:border-purple-500 focus:outline-none" />
              </div>

              <div>
                <label className="block text-[11px] text-zinc-400 font-medium mb-1">Email *</label>
                <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full bg-zinc-900/90 border border-zinc-800 p-2.5 rounded-xl text-white text-sm focus:border-purple-500 focus:outline-none" />
              </div>

              {/* International Phone Input */}
              <div>
                <label className="block text-[11px] text-zinc-400 font-medium mb-1">Phone Number *</label>
                <PhoneInput
                  defaultCountry="ae"
                  value={formData.phone}
                  onChange={(phone) => setFormData({ ...formData, phone })}
                  inputClassName="!w-full !bg-zinc-900/90 !border-zinc-800 !text-white !text-sm !h-10 !rounded-r-xl focus:!border-purple-500"
                  countrySelectorStyleProps={{
                    buttonClassName: "!bg-zinc-900/90 !border-zinc-800 !h-10 !rounded-l-xl !px-3",
                    dropdownClassName: "!bg-zinc-950 !border-zinc-800 !text-white",
                  }}
                />
              </div>

              {/* Slider Budget Controller */}
              <div>
                <div className="flex justify-between text-[11px] text-zinc-400 font-medium mb-1">
                  <span>Estimated Budget:</span>
                  <span className="text-purple-400 font-bold">{formData.budget}</span>
                </div>
                <input 
                  type="range" 
                  min="5" max="100" step="5"
                  value={formData.budget.replace('AED ', '').replace('K', '')}
                  onChange={(e) => setFormData({...formData, budget: `AED ${e.target.value}K`})}
                  className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-purple-500" 
                />
              </div>

              <div>
                <label className="block text-[11px] text-zinc-400 font-medium mb-1">Tell us about your project</label>
                <textarea rows="2" name="details" value={formData.details} onChange={handleChange} className="w-full bg-zinc-900/90 border border-zinc-800 p-2.5 rounded-xl text-white text-sm focus:border-purple-500 focus:outline-none resize-none" placeholder="Project details..."></textarea>
              </div>

              <button disabled={loading} type="submit" className="w-full p-3.5 mt-1 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl transition-all shadow-[0_0_15px_rgba(147,51,234,0.3)] text-sm">
                {loading ? "Sending Code..." : "Submit"}
              </button>
            </form>
          )}

          {/* STEP 2: Secure OTP Code Entry */}
          {step === 2 && (
            <form onSubmit={handleVerifyAndSubmit} className="text-center py-4 flex flex-col gap-4">
              <h3 className="text-xl font-bold text-white">Enter Security Pin</h3>
              <p className="text-xs text-zinc-400">We have sent a 6-digit verification code to <br/><span className="text-purple-400 font-semibold">{formData.email}</span></p>
              
              <input 
                required 
                maxLength={6}
                type="text" 
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                placeholder="000000" 
                className="w-44 mx-auto bg-zinc-900 border-2 border-dashed border-zinc-700 text-center text-xl font-bold tracking-[6px] p-2.5 rounded-xl text-purple-400 focus:border-purple-500 focus:outline-none"
              />

              <button disabled={loading} type="submit" className="w-full p-3.5 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl transition-all text-sm">
                {loading ? "Verifying..." : "Verify & Complete"}
              </button>
            </form>
          )}

          {/* STEP 3: Successful Verification Notification */}
          {step === 3 && (
            <div className="text-center py-8 flex flex-col items-center justify-center gap-3">
              <div className="w-12 h-12 bg-purple-950 border border-purple-500 rounded-full flex items-center justify-center text-purple-400 text-xl shadow-[0_0_15px_rgba(147,51,234,0.4)]">✓</div>
              <h3 className="text-xl font-bold text-white mt-1">Request Processed!</h3>
              <p className="text-xs text-zinc-400 max-w-xs">Thank you! Our Mobile App Development team will review your requirements and reach out shortly.</p>
            </div>
          )}

          {/* Error/Status Notifications */}
          {message && <p className="text-center mt-3 text-xs font-medium text-purple-400 bg-purple-950/30 p-2 rounded-lg border border-purple-900/40">{message}</p>}
        </div>
      </div>
    </div>
  );
}