"use client";

import { motion } from "framer-motion";
import Link from 'next/link'; // Link import kiya

// Isme hum 'blog' prop receive karenge jo database se aayega
export default function InnovativeBlogSection({ blog }) {
  // Agar database khali hai aur koi blog nahi mila, to safe rehne ke liye placeholder dikha do
  if (!blog) {
    return (
      <section className="bg-[#06020a] pt-54 pb-20 text-center text-white">
        <p>No featured blog post available.</p>
      </section>
    );
  }

  return (
    <section className="relative w-full bg-[#06020a] pt-54 pb-20 px-6 md:px-12 overflow-hidden select-none">
      
      {/* 🌌 Background Minimal Dotted Matrix Grid Mesh */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 opacity-20" 
        style={{ 
          backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1px)`,
          backgroundSize: '28px 28px'
        }} 
      />

      <div className="max-w-6xl mx-auto w-full relative z-10 flex flex-col md:flex-row items-center gap-12 lg:gap-16">
        
        {/* 🖼️ Left Side: Dynamic Image */}
        <div className="w-full md:w-[55%] rounded-[24px] overflow-hidden border border-white/10 shadow-2xl bg-[#0f081c] aspect-[16/10] relative group cursor-pointer">
          <motion.img
            src={blog.image || "/mobile.jpeg"} // Agar DB mein image na ho to fallback image
            alt={blog.title}
            className="w-full h-full object-cover origin-center"
            initial={{ scale: 1 }}
            whileHover={{ scale: 1.06 }} 
            transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }} 
          />
        </div>

        {/* 📝 Right Side: Content Frame & Typography Details */}
        <div className="w-full md:w-[45%] flex flex-col items-start text-left">
          
          {/* Latest/Featured Badge */}
          <span className="px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 font-medium text-xs tracking-wide mb-6 uppercase animate-pulse">
            Latest Post
          </span>

          {/* Dynamic Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white uppercase tracking-tight leading-[1.1] mb-5 line-clamp-4">
            {blog.title}
          </h2>

          {/* Meta Information Layout Block (Dynamic Date) */}
          <div className="flex items-center gap-3 text-sm text-gray-400 font-medium mb-8">
            <span className="text-white/80">By Admin</span>
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500/60" />
            <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
          </div>

          {/* Content Description (Chota sa hissa content ka) */}
          <p className="text-gray-400 mb-6 line-clamp-3 text-sm sm:text-base">
            {blog.content}
          </p>

          {/* Dynamic Link for Button */}
          <Link href={`/blogs/${blog.slug}`}>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-sm tracking-wide shadow-[0_0_30px_rgba(147,51,234,0.3)] hover:shadow-[0_0_40px_rgba(147,51,234,0.5)] transition-all duration-300"
            >
              Read More
            </motion.button>
          </Link>

        </div>

      </div>
    </section>
  );
}