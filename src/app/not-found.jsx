import Image from "next/image";

export default function NotFound() {
  return (
    <div id="not-found-page" className="relative w-screen h-screen bg-black overflow-hidden select-none">
      
      {/* 🎬 Sirf aur sirf Full Screen Background GIF */}
      <div className="absolute inset-0 w-full h-full z-0">
        <Image 
          src="/404.gif" 
          alt="Full Screen 404 Visual"
          fill
          className="object-cover" // Poori screen ko cover karega bina stretch kiye
          unoptimized // GIF ko play rakhne ke liye zaroori hai
          priority // Page load hote hi sabse pehle load hoga
        />
      </div>

    </div>
  );
}