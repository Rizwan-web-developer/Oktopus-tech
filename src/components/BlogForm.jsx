"use client";
import { useState } from "react";

export default function BlogForm() {
  const [formData, setFormData] = useState({ title: "", image: "", summary: "", content: "" });
  const [status, setStatus] = useState({ loading: false, message: "", type: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, message: "Uploading to server...", type: "info" });

    try {
      const res = await fetch("/api/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus({ loading: false, message: "🚀 Masterpiece Published Successfully!", type: "success" });
        setFormData({ title: "", image: "", summary: "", content: "" });
      } else {
        setStatus({ loading: false, message: "❌ Failed to publish post.", type: "error" });
      }
    } catch (error) {
      setStatus({ loading: false, message: "❌ Connection Error.", type: "error" });
    }
  };

  return (
    // Is outer div ko h-screen aur w-screen ke mutabiq full frame kar diya hai
    <div className="w-full max-w-7xl mx-auto min-h-[85vh] lg:h-[85vh] p-1 bg-[#0f081c] rounded-[32px] shadow-2xl border border-white/5 selection:bg-purple-500 flex flex-col">
      <div className="bg-[#130b24] p-6 md:p-8 rounded-[30px] border border-white/10 flex flex-col justify-between h-full flex-grow">
        
        {/* Header Section */}
        <div className="mb-6 flex justify-between items-center border-b border-white/5 pb-4">
          <div>
            <h2 className="text-2xl font-black text-white uppercase tracking-tighter italic">Create Blog</h2>
            <p className="text-gray-400 text-xs font-medium">Draft your next viral agency blog post.</p>
          </div>
          {status.message && (
            <div className={`px-4 py-2 rounded-xl text-xs font-bold ${status.type === 'success' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
              {status.message}
            </div>
          )}
        </div>

        {/* Dashboard Grid Layout (Screen Responsive) */}
        <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-6 flex-grow items-stretch">
          
          {/* Left Column: Basic Details (Takes 5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            
            {/* Title Input */}
            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-widest text-purple-400 font-bold ml-1">Headline</label>
              <input
                type="text"
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-white focus:ring-2 focus:ring-purple-600 outline-none transition-all placeholder:text-gray-600"
                placeholder="e.g. The Future of Minimalist Design"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
              />
            </div>

            {/* Image Input */}
            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-widest text-purple-400 font-bold ml-1">Cover Image URL</label>
              <input
                type="text"
                className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-white focus:ring-2 focus:ring-purple-600 outline-none transition-all placeholder:text-gray-600"
                placeholder="/mobile.jpeg"
                value={formData.image}
                onChange={(e) => setFormData({...formData, image: e.target.value})}
              />
            </div>

            {/* Short Summary */}
            <div className="space-y-1 flex-grow flex flex-col">
              <label className="text-[10px] uppercase tracking-widest text-emerald-400 font-bold ml-1">Short Summary (Main Page)</label>
              <textarea
                required
                className="w-full flex-grow bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-white focus:ring-2 focus:ring-emerald-600 outline-none transition-all placeholder:text-gray-600 resize-none min-h-[100px]"
                placeholder="Write a brief 2-line hook for the blog card..."
                value={formData.summary}
                onChange={(e) => setFormData({...formData, summary: e.target.value})}
              />
            </div>
          </div>

          {/* Right Column: Full Story & Button (Takes 7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
            
            {/* Full Content */}
            <div className="space-y-1 flex-grow flex flex-col">
              <label className="text-[10px] uppercase tracking-widest text-blue-400 font-bold ml-1">The Full Story (Detail Page Only)</label>
              <textarea
                required
                className="w-full flex-grow bg-white/5 border border-white/10 rounded-2xl p-4 text-sm text-white focus:ring-2 focus:ring-blue-600 outline-none transition-all placeholder:text-gray-600 whitespace-pre-line min-h-[250px] lg:h-full"
                placeholder="Dive deep into the topic here. This content will only appear when users click 'Read More'..."
                value={formData.content}
                onChange={(e) => setFormData({...formData, content: e.target.value})}
              />
            </div>

            {/* Action Submit Button */}
            <button
              type="submit"
              disabled={status.loading}
              className="w-full bg-white text-black font-black py-4 rounded-xl text-sm uppercase tracking-wider hover:bg-purple-600 hover:text-white transition-all duration-500 active:scale-[0.98] disabled:opacity-50"
            >
              {status.loading ? "Processing..." : "Deploy to Network ⚡"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}