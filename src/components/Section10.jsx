"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function BlogLoopSection() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Slider width track karne ke liye refs
  const sliderRef = useRef(null);
  const innerSliderRef = useRef(null);
  const [constraints, setConstraints] = useState({ left: 0, right: 0 });

  // 1. Direct database se live blogs fetch karna
  useEffect(() => {
    const fetchLiveBlogs = async () => {
      try {
        const res = await fetch("/api/blogs");
        const data = await res.json();
        if (res.ok) {
          setBlogs(data);
        }
      } catch (error) {
        console.error("Error loading slider blogs:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchLiveBlogs();
  }, []);

  // 2. Drag constraints calculate karne ke liye jab data load ho jaye
  useEffect(() => {
    if (sliderRef.current && innerSliderRef.current) {
      const sliderWidth = sliderRef.current.offsetWidth;
      const innerWidth = innerSliderRef.current.scrollWidth;
      // Jitna content barha hoga, utna left par drag karne ki ijazat hogi
      setConstraints({ left: sliderWidth - innerWidth - 48, right: 0 });
    }
  }, [blogs]);

  if (loading) {
    return (
      <div className="w-full bg-[#06020a] py-20 text-center text-sm text-gray-500 tracking-wide">
        Scanning network database...
      </div>
    );
  }

  if (!blogs || blogs.length === 0) {
    return (
      <div className="w-full bg-[#06020a] py-20 text-center text-sm text-gray-500 tracking-wide">
        No active logs found. Insert data via /admin.
      </div>
    );
  }

  return (
    <section className="relative z-10 w-full bg-[#06020a] text-white py-24 overflow-hidden border-t border-white/5">
      {/* Background Grids & Ambient Lights */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[450px] bg-purple-600/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="w-full relative z-10">
        {/* Section Header */}
        <div className="flex flex-col mb-16 px-6 md:px-12 text-left w-full max-w-7xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-purple-300 bg-purple-500/10 px-3.5 py-1.5 rounded-full border border-purple-500/20 mb-4 w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-[#a855f7] shadow-[0_0_8px_#a855f7]" />
            Interactive Feed
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            Latest Network Broadcasts
          </h2>
          <p className="text-gray-500 text-xs mt-2 font-medium">
            ← Drag left or right to explore database entries →
          </p>
        </div>

        {/* Outer Slider Wrapper (Viewport Boundary) */}
        <div
          ref={sliderRef}
          className="w-full overflow-hidden px-6 md:px-12 cursor-grab active:cursor-grabbing select-none"
        >
          {/* Inner Motion Track (Sarf 5 real blogs, no copy multiplication) */}
          <motion.div
            ref={innerSliderRef}
            drag="x"
            dragConstraints={constraints}
            dragElastic={0.1}
            className="flex gap-8 w-max ml-25"
          >
            {blogs.map((blog) => (
              <div
                key={blog._id}
                className="w-[340px] sm:w-[380px] flex-shrink-0  flex flex-col bg-[#0d071a]/40 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden group hover:border-purple-500/40 hover:shadow-[0_15px_40px_rgba(168,85,247,0.08)] transition-all duration-300"
              >
                {/* Image Frame Container */}
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-purple-950/20">
                  {blog.image && (
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out pointer-events-none"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06020a] via-transparent to-transparent opacity-60" />
                </div>

                {/* Content Area */}
                <div className="flex flex-col p-6 flex-grow justify-between min-h-[220px]">
                  <div>
                    <span className="text-[10px] font-bold text-purple-400 tracking-widest uppercase mb-2 block">
                      {blog.tag || "Insight"}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-white leading-snug line-clamp-2 tracking-tight mb-4">
                      {blog.title}
                    </h3>
                  </div>

                  {/* Dynamic CTA Button & Layout Footer */}
                  <div className="space-y-4 pt-2">
                    {/* Minimalist CTA Link (No Button Background, Underline on Hover) */}
                    <Link
                      href={`/blogs/${blog.slug}`}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-400 hover:text-white transition-colors duration-300 group/btn w-fit relative after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-[1px] after:bg-white hover:after:w-full after:transition-all after:duration-300"
                    >
                      Read Full Article
                      <span className="inline-block transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-300">
                        ↗
                      </span>
                    </Link>

                    <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-gray-500">
                      <span>By Admin</span>
                      <span>
                        {blog.createdAt
                          ? new Date(blog.createdAt).toLocaleDateString(
                              "en-US",
                              {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              },
                            )
                          : "Active log"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
