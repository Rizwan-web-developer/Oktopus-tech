"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ContactHeroSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [budgetValue, setBudgetValue] = useState(100);
  const [countryCode, setCountryCode] = useState("+971");
  
  // Dynamic workflow: 1 = Form Screen, 3 = Direct Success Screen
  const [step, setStep] = useState(1); 
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Form states tracking
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    service: "",
    timeline: "",
    details: "",
  });

  const countries = [
    { code: "+971", flag: "🇦🇪", name: "UAE" },
    { code: "+92", flag: "🇵🇰", name: "Pakistan" },
    { code: "+966", flag: "🇸🇦", name: "KSA" },
    { code: "+1", flag: "🇺🇸", name: "USA" },
    { code: "+44", flag: "🇬🇧", name: "UK" },
    { code: "+91", flag: "🇮🇳", name: "India" },
  ];

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Direct Submission Logic without OTP
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    const finalUserData = {
      ...formData,
      phone: `${countryCode} ${formData.phone}`,
      budget: budgetValue === 100 ? "AED 100K+" : `AED ${budgetValue}K`,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalUserData),
      });

      const data = await res.json();

      if (data.success) {
        setStep(3); // Direct Success Screen
      } else {
        setErrorMessage(data.message || "Something went wrong.");
      }
    } catch (error) {
      setErrorMessage("Failed to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  const closeResetModal = () => {
    setIsOpen(false);
    setStep(1);
    setErrorMessage("");
    setFormData({ name: "", company: "", phone: "", email: "", service: "", timeline: "", details: "" });
  };

  return (
    <section className="relative w-full min-h-screen flex items-center pt-32 pb-20 px-6 md:px-12 overflow-hidden select-none bg-[#06020a]">
      
      {/* 🖼️ Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/astronaut.jpeg"
          alt="Astronaut Background"
          className="w-full h-full object-cover object-bottom-right md:object-center pointer-events-none select-none"
        />
      </div>

      {/* 🌌 Dotted Matrix */}
      <div 
        className="absolute inset-0 pointer-events-none z-10 opacity-10" 
        style={{ 
          backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1px)`,
          backgroundSize: '28px 28px'
        }} 
      />

      <div className="max-w-7xl mx-auto w-full relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-8 flex flex-col items-start text-left">
          <span className="text-purple-400 font-bold uppercase tracking-widest text-xs mb-4 block">Contact Us</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white uppercase tracking-tight leading-[1.05] mb-6 dropped-shadow-md">
            Let's get in touch <br /> and make <br /> things happen.
          </h1>
          <p className="text-gray-300 text-base md:text-lg font-medium leading-relaxed max-w-xl mb-10 bg-black/10 backdrop-blur-[2px] p-2 rounded-lg">
            Click the button below to fill out a quick form, and we'll be in touch soon. Whether you have questions, ideas, or want to see how we can work together, this is the best place to reach out and make something great happen!
          </p>

          <motion.button
            onClick={() => setIsOpen(true)}
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}
            className="group px-8 py-4 rounded-full cursor-pointer bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 text-white font-bold text-sm tracking-wide shadow-[0_0_30px_rgba(168,85,247,0.4)] transition-all duration-300 flex items-center gap-3"
          >
            Get Started
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="transform group-hover:translate-x-1 transition-transform">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </motion.button>
        </div>
      </div>

      {/* 🚀 MODAL POPUP */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-md flex justify-center items-center z-50 p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 15 }}
              className="bg-white text-black w-full max-w-4xl rounded-2xl p-6 md:p-8 relative shadow-2xl transition-all"
            >
              
              {/* Close Button */}
              <button onClick={closeResetModal} className="absolute top-4 right-4 text-gray-400 hover:text-black transition duration-200">
                <svg xmlns="http://www.w3.org/2000/xl" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Error Alert Message */}
              {errorMessage && (
                <div className="mb-4 p-2.5 bg-red-50 border border-red-200 text-red-600 text-xs rounded-lg text-center font-medium">
                  {errorMessage}
                </div>
              )}

              {/* STEP 1: FORM */}
              {step === 1 && (
                <>
                  <div className="mb-5">
                    <div className="flex items-center gap-2 text-purple-600 text-[10px] font-bold uppercase tracking-widest mb-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-600"></span>Let's Get Started
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 leading-tight">
                      This Could Be the Start of Something Incredible!
                    </h2>
                  </div>

                  <form className="space-y-4" onSubmit={handleFormSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input 
                        type="text" name="name" placeholder="Name*" required value={formData.name} onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 text-sm bg-gray-50/50 text-slate-800"
                      />
                      <input 
                        type="text" name="company" placeholder="Name of your company / organisation*" required value={formData.company} onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 text-sm bg-gray-50/50 text-slate-800"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex border border-gray-200 rounded-lg overflow-hidden focus-within:border-purple-500 bg-gray-50/50">
                        <select 
                          value={countryCode} onChange={(e) => setCountryCode(e.target.value)}
                          className="px-2 bg-gray-100 border-r border-gray-200 text-xs font-medium text-gray-600 cursor-pointer focus:outline-none"
                        >
                          {countries.map((c) => (
                            <option key={c.code} value={c.code}>{c.flag} {c.code}</option>
                          ))}
                        </select>
                        <input 
                          type="tel" name="phone" placeholder="Phone No*" required value={formData.phone} onChange={handleInputChange}
                          className="w-full px-3 py-3 focus:outline-none text-sm bg-transparent text-slate-800"
                        />
                      </div>
                      <input 
                        type="email" name="email" placeholder="Email*" required value={formData.email} onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 text-sm bg-gray-50/50 text-slate-800"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <select 
                        name="service" required value={formData.service} onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 text-sm text-gray-500 bg-gray-50/50 cursor-pointer"
                      >
                        <option value="" disabled>Service you are interested in*</option>
                        <option value="branding">Corporate Identity / Branding</option>
                        <option value="website">Website Design / CMS / CRM</option>
                        <option value="mobile">Mobile App / AR / VR</option>
                        <option value="marketing">Digital Marketing / SEO</option>
                      </select>

                      <select 
                        name="timeline" required value={formData.timeline} onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 text-sm text-gray-500 bg-gray-50/50 cursor-pointer"
                      >
                        <option value="" disabled>Project Timeline*</option>
                        <option value="immediate">Immediate</option>
                        <option value="1-3">1-3 Months</option>
                        <option value="3-6">3-6 Months</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
                      <div className="space-y-2">
                        <div className="flex justify-between text-[10px] font-bold text-gray-700 uppercase tracking-wider">
                          <span>AED 5K</span>
                          <span className="text-purple-600 bg-purple-50 px-2 py-0.5 rounded border border-purple-100 font-bold">
                            {budgetValue === 100 ? 'AED 100K+' : `AED ${budgetValue}K`}
                          </span>
                        </div>
                        <input 
                          type="range" min="5" max="100" step="5" value={budgetValue}
                          onChange={(e) => setBudgetValue(Number(e.target.value))}
                          className="w-full accent-purple-600 h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer border border-gray-200"
                        />
                        <p className="text-[10px] text-gray-400 leading-tight">A transparent budget will help us ensure expectations are met.</p>
                      </div>

                      <textarea 
                        name="details" placeholder="Tell us about your project" rows={2} value={formData.details} onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 text-sm bg-gray-50/50 text-slate-800 resize-none"
                      />
                    </div>

                    <div className="pt-1">
                      <button 
                        type="submit" disabled={loading}
                        className="w-full md:w-auto px-10 py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-full text-xs tracking-wide uppercase shadow-md transition disabled:opacity-50"
                      >
                        {loading ? "Sending..." : "Submit"}
                      </button>
                    </div>
                  </form>
                </>
              )}

              {/* STEP 3: SUCCESS OVERLAY */}
              {step === 3 && (
                <div className="py-10 text-center max-w-md mx-auto flex flex-col items-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 text-green-600">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mb-2">Successfully Submitted!</h3>
                  <p className="text-sm text-gray-500 mb-6">
                    Thank you! Your inquiry details have been saved successfully and sent to our team. An confirmation email has been dispatched to your inbox.
                  </p>
                  <button 
                    onClick={closeResetModal}
                    className="px-8 py-2.5 bg-slate-900 hover:bg-black text-white font-bold rounded-full text-xs tracking-wide uppercase transition"
                  >
                    Close Screen
                  </button>
                </div>
              )}

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}