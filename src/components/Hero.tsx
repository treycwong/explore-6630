import { useState, useEffect } from "react";
import primlandBg from "../assets/primland-bg.mp4";

export function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section className="relative min-h-[100dvh] w-full overflow-hidden">
      {/* Background video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={primlandBg} type="video/mp4" />
      </video>

      {/* Cloud/Fog overlay effect */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-gray-400/20 via-transparent to-gray-500/20" />
      </div>

      {/* Top Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-20 px-6 py-6">
        <div className="flex items-center justify-center">
          <div className="flex flex-col items-center">
            <svg
              width="28"
              height="28"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-white mb-1"
            >
              <path
                d="M16 2C16 2 8 8 8 16C8 21 11 26 16 28C21 26 24 21 24 16C24 8 16 2 16 2Z"
                fill="currentColor"
                opacity="0.9"
              />
              <path
                d="M16 6C16 6 12 10 12 16C12 19 13 22 16 24C19 22 20 19 20 16C20 10 16 6 16 6Z"
                fill="#2d3d2d"
              />
            </svg>
            <span
              className="text-white text-xl tracking-wide font-light"
              style={{ fontFamily: "Cormorant Garamond, serif" }}
            >
              Primland
            </span>
            <span className="text-white/80 text-[10px] tracking-[0.2em] uppercase mt-0.5">
              Residences
            </span>
          </div>
        </div>
      </nav>

      {/* Content Container */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[100dvh] px-4 sm:px-6 lg:px-8">
        {/* Subtitle */}
        <p
          className={`text-white/90 text-xs sm:text-sm tracking-[0.25em] uppercase mb-3 transition-all duration-1000 delay-200 ease-out ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          In the Heart <span className="underline underline-offset-4">of</span>
        </p>

        {/* Main Title */}
        <h1
          className={`text-white text-center mb-4 transition-all duration-1000 delay-400 ease-out ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ fontFamily: "Cormorant Garamond, serif" }}
        >
          <span className="block text-4xl sm:text-5xl md:text-6xl font-light tracking-[0.15em] uppercase leading-tight">
            The Blue Ridge
          </span>
          <span className="block text-4xl sm:text-5xl md:text-6xl font-light tracking-[0.15em] uppercase leading-tight">
            Mountains
          </span>
        </h1>

        {/* Description */}
        <p
          className={`text-white/80 text-sm sm:text-base text-center max-w-md mb-6 font-light tracking-wide transition-all duration-1000 delay-600 ease-out ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ fontFamily: "Cormorant Garamond, serif" }}
        >
          Journey to the ultimate adventure paradise.
        </p>

        {/* CTA Button */}
        <div
          className={`transition-all duration-1000 delay-800 ease-out ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <button
            className="group relative px-5 py-2.5 bg-[#f5f5dc] text-[#2d3d2d] text-[10px] sm:text-xxs font-medium tracking-[0.15em] uppercase overflow-hidden transition-all duration-300 hover:bg-[#456A4B] hover:text-white"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            <span className="relative z-10">Explore the Map</span>
          </button>
        </div>

        {/* Bottom text */}
        <div
          className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-1000 ease-out ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <button className="text-white/70 text-[10px] tracking-[0.2em] uppercase border-b border-white/30 pb-1 hover:text-white hover:border-white/60 transition-colors">
            Start without audio
          </button>
        </div>
      </div>
    </section>
  );
}
