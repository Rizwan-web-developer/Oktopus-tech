import React from 'react';
import connectDB from '@/lib/db';
import Blog from '@/models/Blog';
import { notFound } from 'next/navigation';

async function getSingleBlog(slug) {
  await connectDB();
  const blog = await Blog.findOne({ slug }).lean();
  if (!blog) return null;
  return JSON.parse(JSON.stringify(blog));
}

// Next.js 15+ ke liye 'params' ko await karna zaroori hai
export default async function BlogDetailPage({ params }) {
  // Yahan params ko await kiya taake slug mil sake
  const { slug } = await params; 
  
  const blog = await getSingleBlog(slug);

  if (!blog) {
    notFound(); // Agar blog nahi mila to yeh 404 page dikhayega
  }

  return (
    <div className="bg-[#06020a] min-h-screen text-white pt-32 pb-20 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-6 text-white uppercase tracking-tight leading-tight">
          {blog.title}
        </h1>
        
        <div className="flex items-center gap-3 text-sm text-gray-400 font-medium mb-8 border-b border-white/10 pb-6">
          <span className="text-purple-400">By Admin</span>
          <span className="w-1.5 h-1.5 rounded-full bg-purple-500/60" />
          <span>{new Date(blog.createdAt).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
        </div>

        {blog.image && (
          <div className="w-full aspect-[16/9] overflow-hidden rounded-[24px] border border-white/10 mb-10 shadow-2xl bg-[#0f081c]">
            <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
          </div>
        )}

        <div className="text-gray-300 text-lg leading-relaxed whitespace-pre-line">
          {blog.content}
        </div>
      </div>
    </div>
  );
}