export function Logo() {
  return (
    <div className="flex flex-col items-center">
      {/* Tree Icon - Smaller */}
      <svg 
        width="24" 
        height="32" 
        viewBox="0 0 40 52" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="mb-1"
      >
        <path 
          d="M20 0C20 0 8 12 8 22C8 28 13 32 18 34L18 52L22 52L22 34C27 32 32 28 32 22C32 12 20 0 20 0Z" 
          fill="white"
        />
        <path 
          d="M20 4C20 4 12 14 12 22C12 26 15 29 18 30L18 32C14 30 10 27 10 22C10 14 20 4 20 4Z" 
          fill="rgba(255,255,255,0.3)"
        />
      </svg>
      
      {/* Primland Text - Smaller font */}
      <span 
        className="text-white text-lg tracking-[0.15em] font-light"
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
      >
        Primland
      </span>
      
      {/* Residences Text - Smaller font */}
      <span 
        className="text-white text-[8px] tracking-[0.3em] mt-0.5 font-normal"
        style={{ fontFamily: "'Montserrat', sans-serif" }}
      >
        RESIDENCES
      </span>
    </div>
  );
}
