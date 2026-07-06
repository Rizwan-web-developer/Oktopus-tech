import React from 'react';
import { prisma } from "@/lib/prisma"; // 🔄 MongoDB hata kar naya Prisma SQL connector lagaya
import InnovativeBlogSection from '@/components/InnovativeBlogSection';
import BlogCard from '@/components/BlogCard';

export const metadata = {
  title: "Insights, Tech Trends & Digital Strategy Blog – Oktopus",
  description: "Stay ahead with the latest insights from a leading digital agency. Explore expert articles on web development, AI automation, SEO tactics, and modern branding strategies today!",
};

// Next.js ko fresh data lane ke liye force karna (No caching)
export const revalidate = 0;

const page = async () => {
  let blogs = [];

  try {
    // 🗄️ SQL Query: Saare blogs fetch karega (Latest Wale Sab Se Pehle)
    blogs = await prisma.blog.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  } catch (error) {
    console.error("Frontend Blogs Fetch Error:", error);
    // 🛑 database URL blank hone par error catch ho jayega aur screen crash nahi hogi
  }

  // SQL data ko latest aur older mein divide karna
  const latestBlog = blogs[0]; 
  const olderBlogs = blogs.slice(1); 

  return (
    <main className="w-full min-h-screen bg-[#050209] text-white -mt-15 relative overflow-hidden select-none">
      {/* Background radial soft light grid to fill negative spaces */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-purple-900/[0.03] blur-[160px] rounded-full pointer-events-none" />

      {/* 🌐 Strict 90% Width Auto-Centered Matrix Layout */}
      <div className="w-[90%] max-w-[1500px] mx-auto flex flex-col gap-20">
        
        {/* --- 🌟 LATEST FEATURED POST FRAME (Packed & Dense Layout) --- */}
        {latestBlog ? (
          <div className="w-full relative">
            {/* Inner Component Wrapper */}
            <div className="w-full bg-neutral-950/40 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.8)] backdrop-blur-md">
              <InnovativeBlogSection blog={latestBlog} />
            </div>
          </div>
        ) : (
          // ℹ️ Database config na hone par fallback message jo aapke layout ko kharab nahi karega
          <div className="w-full text-center py-20 border border-white/5 bg-neutral-950/20 rounded-2xl">
            <p className="text-neutral-400 font-mono text-sm tracking-wider">
              [ SYSTEM_STATUS: DATABASE_CONNECTION_PENDING ]
            </p>
          </div>
        )}
        
        {/* --- 📋 RECENT POSTS TRACK --- */}
        {olderBlogs.length > 0 && (
          <div className="w-full flex flex-col gap-10">
            <div className="flex items-center justify-between border-b border-white/5 pb-4">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_10px_#a855f7]" />
                <h3 className="text-xs font-mono uppercase tracking-[0.3em] text-neutral-400">
                  Archived Logs Database
                </h3>
              </div>
              <span className="text-xs font-mono text-neutral-600">TOTAL_RECORDS: {olderBlogs.length}</span>
            </div>
            
            {/* 3-Column Micro-Card Directory */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {olderBlogs.map((blog, index) => (
                <div 
                  key={blog.id} // 🔄 MongoDB ke blog._id ki jagah ab SQL ki numerical blog.id use hogi
                  className="bg-neutral-950/20 border border-white/5 hover:border-purple-500/20 rounded-2xl p-2 transition-all duration-300 group hover:-translate-y-1"
                >
                  <BlogCard blog={blog} index={index + 1} />
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </main>
  );
};

export default page;