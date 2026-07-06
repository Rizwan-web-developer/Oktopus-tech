"use client";

import { useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export default function VideoTestimonials() {
  const carouselRef = useRef(null);
  const videoRefs = useRef({}); // 🔊 Proper individual track context handling object
  const [mutedVideos, setMutedVideos] = useState({});
  
  // Dragging states for desktop mouse support
  const [isDown, setIsDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // Premium stock videos with working public endpoints
  const videoReviews = [
    {
      id: 1,
      name: "Afaq Seyidova",
      company: "HAKA Group",
      logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg",
      videoUrl: "https://www.pexels.com/download/video/35402330/" 
    },
    {
      id: 2,
      name: "Prue Hough",
      company: "Scout Kidz",
      logo: "https://upload.wikimedia.org/wikipedia/en/c/c4/Snapchat_logo.svg",
      videoUrl: "https://www.pexels.com/download/video/32330836/"
    },
    {
      id: 3,
      name: "Abdullah AlBalouch",
      company: "Al Masood",
      logo: "https://upload.wikimedia.org/wikipedia/commons/e/e1/CNBC_logo.svg",
      videoUrl: "https://www.pexels.com/download/video/7437515/"
    },
    {
      id: 4,
      name: "Najat Ould Hadj",
      company: "NativaCare",
      logo: "https://upload.wikimedia.org/wikipedia/commons/3/3f/HubSpot_Logo.svg",
      videoUrl: "https://www.pexels.com/download/video/33607015/"
    },
    {
      id: 6,
      name: "Najat Ould Hadj",
      company: "NativaCare",
      logo: "https://upload.wikimedia.org/wikipedia/commons/3/3f/HubSpot_Logo.svg",
      videoUrl: "https://www.pexels.com/download/video/8154858/"
    },
    {
      id: 7,
      name: "Najat Ould Hadj",
      company: "NativaCare",
      logo: "https://upload.wikimedia.org/wikipedia/commons/3/3f/HubSpot_Logo.svg",
      videoUrl: "https://www.pexels.com/download/video/9870438/"
    }
  ];

  // Mouse Drag Event Handlers
  const handleMouseDown = (e) => {
    setIsDown(true);
    setStartX(e.pageX - carouselRef.current.offsetLeft);
    setScrollLeft(carouselRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDown(false);
  };

  const handleMouseUp = () => {
    setIsDown(false);
  };

  const handleMouseMove = (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - carouselRef.current.offsetLeft;
    const walk = (x - startX) * 2; // Scroll speed factor
    carouselRef.current.scrollLeft = scrollLeft - walk;
  };

  const toggleMute = (id) => {
    const videoEl = videoRefs.current[id];
    if (!videoEl) return;
    const isCurrentlyMuted = videoEl.muted;
    videoEl.muted = !isCurrentlyMuted;
    setMutedVideos((prev) => ({ ...prev, [id]: !isCurrentlyMuted }));
  };

  return (
    <section className="relative z-10 w-full bg-[#06020a] text-white py-24 px-6 md:px-12 overflow-hidden font-poppins sans-serif">
      
      <div className="max-w-7xl mx-auto w-full mb-12">
        {/* Top Tagline Label */}
        <div className="inline-flex items-center gap-2 text-xs md:text-sm font-medium tracking-wide text-purple-300 bg-purple-500/10 px-4 py-1.5 rounded-full border border-purple-500/20 mb-4 shadow-[0_0_15px_rgba(168,85,247,0.15)] font-poppins sans-serif capitalize">
          <span className="w-2 h-2 rounded-full bg-[#a855f7] shadow-[0_0_10px_#a855f7]" />
          Client Testimonials & Reviews
        </div>
        
        {/* Main Heading Styled with Syne and Capitalize */}
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight max-w-2xl leading-tight text-white/95 font-syne capitalize">
          Results Speak. So Do Our Clients
        </h2>
      </div>

      {/* Mouse Drag & Touch Gesture Enabled Carousel Container */}
      <div 
        ref={carouselRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        className={`max-w-7xl mx-auto flex gap-6 overflow-x-auto py-4 snap-x snap-mandatory select-none ${
          isDown ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {videoReviews.map((item) => {
          const isMuted = mutedVideos[item.id] !== false;

          return (
            <div 
              key={item.id}
              className="w-[280px] sm:w-[320px] h-[460px] flex-shrink-0 bg-[#120a1f]/30 border border-white/5 rounded-[28px] overflow-hidden relative group snap-start shadow-[0_10px_30px_rgba(0,0,0,0.5)] pointer-events-auto"
            >
              {/* Loop Video Element with Correct Ref Index Mapping Strategy */}
              <video
                ref={(el) => { videoRefs.current[item.id] = el; }}
                src={item.videoUrl}
                className="w-full h-full object-cover pointer-events-none"
                loop
                muted={isMuted}
                autoPlay
                playsInline
              />

              {/* Shading Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />

              {/* 🔊 Floating Mute/Unmute Action Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation(); // Avoid click dragging conflicts
                  toggleMute(item.id);
                }}
                className="absolute bottom-24 left-6 z-20 w-11 h-11 rounded-full bg-purple-600 hover:bg-purple-500 flex items-center justify-center transition-all duration-300 shadow-[0_4px_20px_rgba(168,85,247,0.4)] active:scale-95 cursor-pointer"
              >
                {isMuted ? (
                  <VolumeX className="w-5 h-5 text-white/90" />
                ) : (
                  <Volume2 className="w-5 h-5 text-white animate-pulse" />
                )}
              </button>

              {/* Metadata details layer */}
              <div className="absolute bottom-6 left-6 right-6 z-10 flex flex-col gap-1.5 pointer-events-none">
                {/* Profile User Name Styled with Syne and Capitalize */}
                <h4 className="text-lg font-bold text-white/95 tracking-wide font-syne capitalize">
                  {item.name}
                </h4>
                
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-white/10 p-0.5 flex items-center justify-center overflow-hidden">
                    <img src={item.logo} alt={item.company} className="w-full h-full object-contain" />
                  </div>
                  <span className="text-xs font-light text-gray-400 tracking-wider font-poppins sans-serif capitalize">
                    {item.company}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}