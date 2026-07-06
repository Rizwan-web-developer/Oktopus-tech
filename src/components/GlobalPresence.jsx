'use client';
import { useState } from 'react';

// 1. Updated Locations Data Object (Only USA)
const locationsData = {
  USA: {
    title: "London, UK",
    address: "Ludgate Hill, London EC4M 7JN, United Kingdom",
    phone: "+44 7389 188980",
    side: "left", // Left side panel par details dikhane ke liye
    coordinates: { top: '35%', left: '46%' }
  }
};

export default function GlobalPresence() {
  // Default selected location USA
  const [selected, setSelected] = useState('USA');
  const current = locationsData[selected];

  return (
    <section className="relative w-full min-h-screen bg-[#050508] text-white px-6 md:px-16 py-12 flex flex-col justify-between overflow-hidden">
      
      {/* Top Section Heading */}
      <div className="z-10">
        <h3 className="text-white uppercase tracking-widest text-lg font-semibold">Global Presence</h3>
      </div>

      {/* Main Grid Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto z-10 w-full max-w-7xl mx-auto">
        
        {/* LEFT SIDE DETAILS PANEL */}
        <div className="lg:col-span-3 min-h-[180px] flex flex-col justify-center">
          {current && current.side === 'left' ? (
            <div className="space-y-3 transition-all duration-500 transform translate-y-0 opacity-100">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{current.title}</h2>
              <p className="text-zinc-400 text-sm leading-relaxed max-w-xs">{current.address}</p>
              <p className="text-purple-400 text-sm font-medium pt-2">{current.phone}</p>
            </div>
          ) : (
            <p className="text-zinc-600 text-sm italic max-w-xs">
              Our team here drives forward-thinking solutions, ensuring high-quality service across borders.
            </p>
          )}
        </div>

        {/* CENTER INTERACTIVE GLOBE EARTH */}
        <div className="lg:col-span-6 relative flex justify-center items-center py-12">
          
          {/* Background Animated Rings/Circles */}
          <div className="absolute w-[115%] h-[115%] border border-purple-500/10 rounded-full animate-pulse pointer-events-none"></div>
          <div className="absolute w-[105%] h-[105%] border border-indigo-500/10 rounded-full pointer-events-none"></div>
          <div className="absolute w-[95%] h-[95%] border border-zinc-800/40 rounded-full pointer-events-none"></div>

          {/* Globe Image Box Frame */}
          <div className="relative w-full max-w-[460px] aspect-square rounded-full overflow-hidden shadow-[0_0_60px_rgba(147,51,234,0.15)] bg-zinc-950">
            <img 
              src="/earth.jpeg" 
              alt="Global Footprint Globe" 
              className="w-full h-full object-cover opacity-90"
            />
          </div>

          {/* Map Markers Wrapper */}
          {Object.keys(locationsData).map((key) => {
            const isSelected = selected === key;
            const pos = locationsData[key].coordinates;

            return (
              <div
                key={key}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group"
                style={{ top: pos.top, left: pos.left }}
                onClick={() => setSelected(key)}
              >
                {/* Text Label above marker */}
                <div className={`absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase rounded transition-all duration-300 ${
                  isSelected 
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30 scale-105' 
                    : 'bg-zinc-900/90 text-zinc-400 group-hover:text-white group-hover:bg-zinc-800'
                }`}>
                  {key}
                </div>

                {/* Outer Pulsating Ripple Aura */}
                <div className="relative flex items-center justify-center w-5 h-5">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-60 ${
                    isSelected ? 'bg-purple-500' : 'bg-zinc-500 opacity-30'
                  }`}></span>
                  
                  {/* Center Dot Core */}
                  <span className={`relative inline-flex rounded-full h-2.5 w-2.5 border border-white/50 transition-colors duration-300 ${
                    isSelected ? 'bg-purple-500 shadow-[0_0_10px_#a855f7]' : 'bg-zinc-600 group-hover:bg-zinc-400'
                  }`}></span>
                </div>
              </div>
            );
          })}
        </div>

        {/* RIGHT SIDE DETAILS PANEL */}
        <div className="lg:col-span-3 min-h-[180px] flex flex-col justify-center lg:items-end lg:text-right">
          {current && current.side === 'right' ? (
            <div className="space-y-3 transition-all duration-500 transform translate-y-0 opacity-100">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{current.title}</h2>
              <p className="text-zinc-400 text-sm leading-relaxed max-w-xs lg:ml-auto">{current.address}</p>
              <p className="text-purple-400 text-sm font-medium pt-2">{current.phone}</p>
            </div>
          ) : (
            <p className="text-zinc-600 text-sm italic max-w-xs lg:ml-auto">
              Ensuring premium global deployment, high-quality execution, and a deep understanding of local ecosystems.
            </p>
          )}
        </div>

      </div>
    </section>
  );
}