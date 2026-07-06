"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function PremiumCorporateFooter() {
  const servicesLinks = {
    aiAutomation: {
      title: "AI Automation",
      mainUrl: "/services/ai-automation",
      subLinks: [
        { name: "Artificial Intelligence", url: "/services/ai-automation" },
        { name: "Chatbot Development", url: "/services/ai-automation" },
        { name: "Virtual Reality Systems", url: "/services/ai-automation" },
        { name: "Augmented Reality Development", url: "/services/ai-automation" }
      ]
    },
    webDev: {
      title: "Web Development",
      mainUrl: "/services/web-development",
      subLinks: [
        { name: "Custom Web Applications", url: "/services/web-development" },
        { name: "Ecommerce Solutions", url: "/services/web-development" },
        { name: "Mobile App Development", url: "/services/web-development" },
        { name: "AI Web Integrations", url: "/services/web-development" }
      ]
    },
    smm: {
      title: "SMM",
      mainUrl: "/services/social-media-marketing",
      subLinks: [
        { name: "Digital Marketing", url: "/services/social-media-marketing" },
        { name: "Social Media Marketing", url: "/services/social-media-marketing" },
        { name: "Pay-Per-Click Ads (PPC)", url: "/services/social-media-marketing" },
        { name: "Influencer Marketing", url: "/services/social-media-marketing" }
      ]
    },
    seo: {
      title: "SEO",
      mainUrl: "/services/seo",
      subLinks: [
        { name: "SEO Optimization", url: "/services/seo" },
        { name: "Technical SEO Services", url: "/services/seo" },
        { name: "On-Page & Off-Page SEO", url: "/services/seo" },
        { name: "Keywords Strategy & Research", url: "/services/seo" }
      ]
    },
    graphicDesign: {
      title: "Graphic Designing",
      mainUrl: "/services/graphic-designing",
      subLinks: [
        { name: "UI/UX System Design", url: "/services/graphic-designing" },
        { name: "Branding & Identity Kits", url: "/services/graphic-designing" },
        { name: "Creative Asset Assets", url: "/services/graphic-designing" },
        { name: "Web Hosting Infrastructure", url: "/services/web-hosting" }
      ]
    }
  };

  const navLinks = [
    { name: "Home", url: "/" },
    { name: "About Us", url: "/about" },
    { name: "Blog", url: "/blog" },
    { name: "Contact us", url: "/contact" }
  ];

  const socialLinks = [
    { icon: <FaFacebookF size={14} />, src: "https://www.facebook.com/oktopustech" },
    { icon: <FaInstagram size={14} />, src: "https://www.instagram.com/oktopustech/" },
    { icon: <FaLinkedinIn size={14} />, src: "https://www.linkedin.com/company/oktopus-tech/" }
  ];

  return (
    <footer className="relative z-50 w-full bg-[#06020a] text-white pt-24 pb-8 px-6 md:px-12 border-t border-white/5 overflow-hidden select-none font-syne">
      
      {/* 🌐 Background Grid Layer */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none z-0" 
           style={{ backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)', backgroundSize: '50px 50px' }} />

      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col">
        
        {/* 🏢 Core Top Header Branding Block */}
        <div className="w-full flex flex-col items-center justify-center text-center pb-16 border-b border-white/10 mb-16">
          <div className="text-3xl sm:text-4xl font-black tracking-tighter bg-gradient-to-r from-white via-white to-purple-400 bg-clip-text text-transparent uppercase font-syne">
            oktopus <span className="text-purple-500">tech</span>
          </div>
        </div>

        {/* 🗺️ Main Services Navigation Grid (Font size slightly boosted to text-sm range) */}
        <div className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-6 items-start mb-12 text-left">
          {Object.values(servicesLinks).map((column, idx) => (
            <div key={idx} className="flex flex-col gap-3.5">
              <Link href={column.mainUrl} className="font-bold tracking-wider text-[13px] sm:text-sm text-purple-400/90 font-syne hover:text-white transition-colors duration-200 cursor-pointer block uppercase">
                {column.title}
              </Link>
              <div className="flex flex-col gap-2.5">
                {column.subLinks.map((sub, sIdx) => (
                  <Link key={sIdx} href={sub.url} className="text-[13px] sm:text-sm font-semibold text-gray-400 hover:text-white hover:translate-x-1 transform transition-all duration-200 w-fit capitalize font-syne cursor-pointer">
                    {sub.name}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* ➖ Structural Separator Divider (Gap Reduced from my-6 to my-3) */}
        <div className="w-full h-[1px] bg-white/10 my-3" />

        {/* 🔗 Swapped Left-Right Rows Container (Gap optimized) */}
        <div className="w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-6 py-3 text-left">
          
          {/* Left Block: Contact Details & Social Row (Moved to Left, Font size boosted) */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 min-w-[200px]">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] tracking-widest font-bold uppercase text-gray-500">Drop us a line</span>
              <a href="mailto:info@oktopustech.com" className="text-sm sm:text-base font-bold text-gray-200 hover:text-purple-400 transition-colors font-syne cursor-pointer">
                info@oktopustech.com
              </a>
            </div>
            
            {/* Social Icons Stack alignment */}
            <div className="flex items-center gap-3.5 sm:mt-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2, scale: 1.05 }}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-purple-400 hover:border-purple-500/40 transition-colors duration-200 cursor-pointer pointer-events-auto"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Right Block: Navigation Items Flex List (Moved to Right, Font size boosted) */}
          <div className="flex flex-wrap items-center gap-6 sm:gap-8 md:justify-end">
            {navLinks.map((link, idx) => (
              <Link key={idx} href={link.url} className="text-sm font-bold text-gray-300 hover:text-purple-400 transition-colors uppercase font-syne cursor-pointer">
                {link.name}
              </Link>
            ))}
          </div>

        </div>

        {/* 🌌 Large Background Watermark Layer */}
        <div className="w-[100%] mx-auto pointer-events-none select-none overflow-hidden relative h-[80px] sm:h-[130px] md:h-[160px] lg:h-[200px] flex items-center justify-center my-2">
          <h1 className="text-[10vw] -ml-3 font-black tracking-tighter text-center uppercase leading-none whitespace-nowrap bg-gradient-to-r from-purple-900/40 via-purple-400 to-indigo-900/40 bg-[length:200%_auto] bg-clip-text text-transparent animate-text-shine drop-shadow-[0_0_30px_rgba(168,85,247,0.2)] font-syne">
            oktopus
          </h1>
        </div>

        {/* 📝 Base Legal Copyright Bar */}
        <div className="w-full pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-gray-500 font-syne">
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-gray-300 transition-colors capitalize font-syne cursor-pointer">Terms & Conditions</Link>
            <Link href="#" className="hover:text-gray-300 transition-colors capitalize font-syne cursor-pointer">Privacy Policy</Link>
          </div>
          <p className="capitalize font-syne">© {new Date().getFullYear()} Oktopus Tech. All Rights Reserved.</p>
        </div>

      </div>

      <style jsx global>{`
        @keyframes textShine {
          0% { background-position: 0% center; }
          50% { background-position: 100% center; }
          100% { background-position: 0% center; }
        }
        .animate-text-shine {
          animation: textShine 6s linear infinite;
        }
      `}</style>
    </footer>
  );
}