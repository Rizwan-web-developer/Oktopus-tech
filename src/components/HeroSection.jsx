"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { RiCloseLine } from "react-icons/ri";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

const HeroSection = () => {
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
    meetingDate: "",
    meetingTime: "",
  });

  // --- SCROLL LOCK LOGIC ---
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isModalOpen]);

  // Form Submission Handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post("/api/schedule-call", formData);
      if (response.status === 200) {
        setSuccess(true);
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          countryName: "",
          countryCode: "",
          meetingDate: "",
          meetingTime: "",
        });
        setTimeout(() => {
          setSuccess(false);
          setIsModalOpen(false);
        }, 3000);
      }
    } catch (error) {
      console.error("Call scheduling failed:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="relative h-screen w-full overflow-hidden flex flex-col justify-center pt-30 items-center text-white font-poppins sans-serif">
        {/* Background Video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/bg.mp4" type="video/mp4" />
        </video>

        {/* FULL SCREEN BLACK SHADE */}
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute bottom-0 left-0 w-full h-[15%] bg-gradient-to-t from-black via-black/80 to-transparent backdrop-blur-lg"></div>

        {/* Content Area */}
        <div className="relative z-10 px-10 pb-5 flex flex-col items-center text-center">
          <div className="flex gap-5 mb-6">
            <button className="text-white bg-white/10 rounded-full px-4 py-2 font-bold backdrop-blur-md border border-white/20 text-sm font-poppins sans-serif capitalize">
              You Visualise
            </button>
            <button className="text-white bg-white/10 rounded-full px-4 py-2 font-bold backdrop-blur-md border border-white/20 text-sm font-poppins sans-serif capitalize">
              We Globalise
            </button>
          </div>

          {/* Syne Font Applied and Capitalized */}
          <h2 className="mb-5 lg:text-8xl text-4xl font-bold font-syne capitalize tracking-tight">
            Premier Digital <br /> Marketing Company
          </h2>

          <p className="text-center lg:w-[50%] text-sm md:text-base font-light text-gray-200 font-poppins sans-serif first-letter:capitalize">
            Forget safe, predictable branding. We’re a rebel crew of strategists
            and creatives, virtually providing digital marketing services in
            (London, USA, and Asia) turning brands into cultural firestarters.
          </p>

          {/* TOP RIGHT CTA */}
          <div className="mt-5 flex items-center gap-6 z-20">
            {/* Schedule a call Button */}
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center hover:bg-black hover:text-white hover:border-white hover:border-2 cursor-pointer gap-3 bg-white text-black rounded-full px-5 py-2.5 font-medium shadow-md text-sm font-poppins sans-serif capitalize"
            >
              <span>Schedule a call</span>
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGryTBbOMGIit8RN1fFgWw0bEZuLwv4Suy76u5ax_9mA&s"
                alt="avatar"
                className="w-8 h-8 rounded-full object-cover"
              />
            </button>

            <a
              href="#work"
              className="text-white underline underline-offset-4 text-sm font-poppins sans-serif capitalize"
            >
              See our work
            </a>
          </div>
        </div>
      </div>

      {/* --- SCHEDULE A CALL MODAL --- */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-lg pt-20 !z-[999999] flex items-center justify-center p-4 font-poppins sans-serif"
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
                  <h2 className="text-4xl font-bold text-purple-400 mb-4 font-syne capitalize">
                    Meeting Requested Successfully!
                  </h2>
                  <p className="text-white/70 text-lg font-poppins sans-serif">
                    Check your email for invitation details and calendar links.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
                  {/* Left Section */}
                  <div className="lg:col-span-4 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10 pb-6 lg:pb-0 lg:pr-8">
                    <div>
                      <h2 className="text-3xl lg:text-4xl font-bold leading-tight mb-4 text-purple-400 font-syne capitalize">
                        Book a Discovery Call
                      </h2>
                      <p className="text-white/60 font-light mb-4 text-sm leading-relaxed font-poppins sans-serif">
                        Pick a comfortable date and time zone slot. We'll go
                        over your project requirements and architecture scope
                        together.
                      </p>
                      <div className="bg-white/5 p-4 rounded-xl border border-white/5 text-sm text-white/80 font-poppins sans-serif">
                        ⏱️ <strong className="capitalize">Duration:</strong> 30 Mins Call
                      </div>
                    </div>
                    <div className="hidden lg:block text-xs text-white/30 font-mono tracking-wider">
                      MEETING SCHEDULER v1.0
                    </div>
                  </div>

                  {/* Right Form Container */}
                  <form
                    onSubmit={handleSubmit}
                    className="lg:col-span-8 flex flex-col justify-between gap-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs md:text-sm text-white/60 mb-2 font-poppins sans-serif capitalize">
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
                          className="w-full bg-white/5 border border-white/10 p-3 rounded-xl focus:border-purple-500 outline-none text-white transition-all text-sm font-poppins sans-serif"
                        />
                      </div>

                      <div>
                        <label className="block text-xs md:text-sm text-white/60 mb-2 font-poppins sans-serif capitalize">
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
                          className="w-full bg-white/5 border border-white/10 p-3 rounded-xl focus:border-purple-500 outline-none text-white transition-all text-sm font-poppins sans-serif"
                        />
                      </div>

                      <div>
                        <label className="block text-xs md:text-sm text-white/60 mb-2 font-poppins sans-serif capitalize">
                          Email Address
                        </label>
                        <input
                          required
                          type="email"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="w-full bg-white/5 border border-white/10 p-3 rounded-xl focus:border-purple-500 outline-none text-white transition-all text-sm font-poppins sans-serif"
                        />
                      </div>

                      {/* Phone Input */}
                      <div>
                        <label className="block text-xs md:text-sm text-white/60 mb-2 font-poppins sans-serif capitalize">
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
                          containerClass="!w-full font-poppins sans-serif"
                          inputClass="!w-full !bg-white/5 !border-white/10 !p-3 !pl-[55px] !h-auto !rounded-xl !text-white focus:!border-purple-500 text-sm"
                          dropdownClass="!bg-[#0c0c12] !text-white text-sm"
                        />
                      </div>

                      {/* Preferred Date */}
                      <div>
                        <label className="block text-xs md:text-sm text-white/60 mb-2 font-poppins sans-serif capitalize">
                          Choose Date
                        </label>
                        <input
                          required
                          type="date"
                          min={new Date().toISOString().split("T")[0]}
                          value={formData.meetingDate}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              meetingDate: e.target.value,
                            })
                          }
                          className="w-full bg-white/5 border border-white/10 p-3 rounded-xl focus:border-purple-500 outline-none text-white transition-all text-sm font-poppins sans-serif invert-calendar-icon"
                        />
                      </div>

                      {/* Preferred Time */}
                      <div>
                        <label className="block text-xs md:text-sm text-white/60 mb-2 font-poppins sans-serif capitalize">
                          Choose Available Time Slot
                        </label>
                        <input
                          required
                          type="time"
                          value={formData.meetingTime}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              meetingTime: e.target.value,
                            })
                          }
                          className="w-full bg-white/5 border border-white/10 p-3 rounded-xl focus:border-purple-500 outline-none text-white transition-all text-sm font-poppins sans-serif invert-calendar-icon"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold p-4 rounded-xl mt-4 transition-all uppercase tracking-wider cursor-pointer disabled:opacity-50 text-sm font-poppins sans-serif"
                    >
                      {loading ? "Booking Slot..." : "Confirm Schedule Call"}
                    </button>
                  </form>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default HeroSection;