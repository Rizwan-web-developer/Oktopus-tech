"use client";

import Link from 'next/link';

export default function BlogCard({ blog, index }) {
  // Agar blog ka data na mile to component crash na ho
  if (!blog) return null;

  return (
    <div className="flex flex-col bg-[#0d071a]/40 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden group hover:border-purple-500/40 hover:shadow-[0_15px_40px_rgba(168,85,247,0.08)] transition-all duration-300 relative justify-between min-h-[420px]">
      
      {/* Latest Badge if index is 0 */}
      {index === 0 && (
        <span className="absolute top-3 right-3 z-20 bg-purple-500 text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest shadow-[0_0_12px_rgba(168,85,247,0.5)] animate-pulse">
          Latest
        </span>
      )}
      
      <div>
        {/* Image Frame Container */}
        <div className="relative w-full aspect-[16/10] overflow-hidden bg-purple-950/20">
          {blog?.image && (
            <img 
              src={blog.image} 
              alt={blog.title} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out pointer-events-none" 
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#06020a]/80 via-transparent to-transparent opacity-60" />
        </div>

        {/* Content Area */}
        <div className="p-6">
          <span className="text-[10px] font-bold text-purple-400 tracking-widest uppercase mb-2 block">
            {blog?.tag || "Insight"}
          </span>
          <h2 className="text-base sm:text-lg font-bold text-white leading-snug line-clamp-2 tracking-tight mb-3 group-hover:text-purple-300 transition-colors duration-200">
            {blog?.title}
          </h2>
          {/* Main page short summary hook */}
          <p className="text-gray-400 text-xs font-medium line-clamp-3 leading-relaxed mb-4">
            {blog?.summary || blog?.content}
          </p>
        </div>
      </div>
      
      {/* Footer CTA & Specs */}
      <div className="px-6 pb-6 pt-2 mt-auto">
        <div className="space-y-4">
          <Link 
            href={`/blogs/${blog?.slug}`} 
            className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-purple-400 hover:text-white transition-colors duration-300 group/btn w-fit relative after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-[1px] after:bg-white hover:after:w-full after:transition-all after:duration-300"
          >
            Read Full Article 
            <span className="inline-block transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-300">↗</span>
          </Link>

          <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-gray-500">
            <span>By Admin</span>
            <span>
              {blog?.createdAt 
                ? new Date(blog.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                : "Active log"
              }
            </span>
          </div>
        </div>
      </div>

    </div>
  );
}