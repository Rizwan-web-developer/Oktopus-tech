"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function AppDevFaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  // 🛠️ Right Side Block: 10 Premium Mobile App Development Questions & Answers
  const faqData = [
    {
      title: "Which platforms do you build apps for?",
      content: "We build native applications for both iOS (Swift) and Android (Kotlin), as well as highly efficient cross-platform apps using Flutter and React Native. This ensures absolute coverage across the entire smartphone ecosystem."
    },
    {
      title: "What is the core difference between Native and Cross-Platform apps?",
      content: "Native apps are built specifically for one OS, delivering maximum speed and hardware utilization. Cross-platform apps use a single codebase to power both iOS and Android apps simultaneously, saving significant time and budget."
    },
    {
      title: "Will you assist with uploading the apps to the Apple App Store and Google Play Store?",
      content: "Yes, completely. We manage the entire deployment workflow, ensuring your applications strictly comply with Apple's App Store Review Guidelines and Google Play's Developer Policies for a seamless approval phase."
    },
    {
      title: "How do you ensure mobile application security and user data protection?",
      content: "We implement rigorous security matrices, including secure keychain storage, advanced AES data encryption protocols, SSL pinning for API endpoints, and biometric authentication (FaceID/TouchID) integrations."
    },
    {
      title: "Do your apps support offline functionality?",
      content: "Yes, we integrate localized databases like SQLite or Hive. This allows the app to store structural data directly on the device, enabling users to access key features seamlessly even without an active internet connection."
    },
    {
      title: "How do you handle background push notifications and real-time updates?",
      content: "We integrate Firebase Cloud Messaging (FCM) and Apple Push Notification service (APNs). This setup ensures instant push notifications, real-time sync systems, and geo-fenced alert responses work correctly."
    },
    {
      title: "Can you integrate payment gateways like Apple Pay and Google Pay?",
      content: "Absolutely. We seamlessly embed native mobile checkout frameworks including Apple Pay, Google Pay, Stripe, and specialized Middle Eastern gateway SDKs like HyperPay for simple, high-converting checkout flows."
    },
    {
      title: "How do you manage app scaling when the user base grows dramatically?",
      content: "We design highly optimized backend infrastructures on cloud nodes like AWS, deploying scalable REST or GraphQL APIs with auto-scaling capabilities. This guarantees the app stays fast even with millions of active users."
    },
    {
      title: "Do you offer post-launch maintenance for new iOS and Android version releases?",
      content: "Yes, we offer ongoing maintenance retainers. This includes fixing compatibility bugs, upgrading SDK versions for new iOS/Android updates, and monitoring performance analytics to prevent crashes."
    },
    {
      title: "How can we track and preview the mobile app during the development cycle?",
      content: "We provide interactive test builds via TestFlight for iOS and Firebase App Distribution for Android. You can download, interact with, and test the app on your own physical smartphone as we build it."
    }
  ];

  return (
    <section className="relative w-full bg-[#06020a] text-white py-28 px-6 md:px-12 overflow-visible select-none">
      
      {/* 🌐 Digital Tech Dotted Grid Background Matrix */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 opacity-40" 
        style={{ 
          backgroundImage: `
            radial-gradient(rgba(255, 255, 255, 0.15) 1px, transparent 1px), 
            linear-gradient(to right, rgba(255, 255, 255, 0.02) 1px, transparent 1px), 
            linear-gradient(to bottom, rgba(255, 255, 255, 0.02) 1px, transparent 1px)
          `,
          backgroundSize: '24px 24px, 48px 48px, 48px 48px',
          backgroundPosition: 'center center'
        }} 
      />

      {/* 🌌 Smooth Dark Purple Radial Glow */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col lg:flex-row items-start justify-between gap-16 lg:gap-8">
        
        {/* 📌 LEFT SIDE BLOCK: Mobile App Development Title Frame */}
        <div className="lg:sticky lg:top-32 w-full lg:w-[45%] flex flex-col text-left ml-[10px] self-start">
          <span className="text-purple-400 font-bold uppercase tracking-widest text-xs mb-3 block">
            FAQ Framework
          </span>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight leading-[1.15] text-white uppercase max-w-md drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]">
            Mobile App <br />
            Development & <br />
            Engineering
          </h2>
        </div>

        {/* 🛠️ RIGHT SIDE BLOCK: 10 Interactive Expandable Questions */}
        <div className="w-full lg:w-[50%] flex flex-col items-start gap-4 mr-[10px]">
          {faqData.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div 
                key={idx} 
                className="w-full border-b border-white/10 pb-5 mb-2 transition-all duration-300"
              >
                {/* Accordion Header Button */}
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between text-left focus:outline-none py-3 group cursor-pointer"
                >
                  <span className={`text-lg sm:text-xl font-extrabold tracking-wide transition-colors duration-300 ${isOpen ? 'text-purple-400' : 'text-white/90 group-hover:text-purple-300'}`}>
                    {idx + 1}. {item.title}
                  </span>
                  
                  {/* Plus/Minus Indicator */}
                  <div className="relative w-6 h-6 flex items-center justify-center flex-shrink-0 ml-4">
                    <span className="absolute w-4 h-[2px] bg-white rounded" />
                    <motion.span 
                      className="absolute h-4 w-[2px] bg-white rounded"
                      animate={{ rotate: isOpen ? 90 : 0 }}
                      transition={{ duration: 0.25 }}
                    />
                  </div>
                </button>

                {/* Animated Accordion Content Box */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pt-2 pb-4 pr-4 pl-1">
                        <p className="text-sm sm:text-[15px] text-gray-400 leading-relaxed font-medium">
                          {item.content}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}