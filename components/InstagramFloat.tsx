
import React from 'react';

const InstagramFloat: React.FC = () => {
  const instagramUrl = "https://www.instagram.com/glamgirlbyjanki?igsh=bGNhbjVmYmtraTRs";

  return (
    <div className="fixed right-6 bottom-6 md:right-10 md:bottom-10 z-[200] flex flex-col items-center">
      {/* Tooltip that appears on hover */}
      <div className="absolute bottom-full mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none whitespace-nowrap">
        <div className="bg-obsidian text-white text-[9px] font-bold uppercase tracking-[0.2em] px-4 py-2 rounded-lg shadow-xl border border-white/10">
          Follow Our Artistry
        </div>
        <div className="w-2 h-2 bg-obsidian rotate-45 mx-auto -mt-1 border-r border-b border-white/10"></div>
      </div>

      <a
        href={instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full shadow-2xl transition-all duration-700 hover:scale-110 active:scale-90 animate-instagram-pulse"
        aria-label="Follow us on Instagram"
      >
        {/* Instagram Gradient Background */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] opacity-100 group-hover:rotate-90 transition-all duration-1000"></div>
        
        {/* Inner Glow Effect */}
        <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-30 transition-opacity blur-md"></div>
        
        {/* Instagram Icon (SVG) */}
        <svg 
          className="relative z-10 w-7 h-7 md:w-8 md:h-8 text-white group-hover:rotate-12 transition-transform duration-500" 
          fill="currentColor" 
          viewBox="0 0 24 24"
        >
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>

        {/* Outer Pulsing Glow */}
        <div className="absolute inset-0 rounded-full animate-instagram-glow -z-10 bg-gradient-to-tr from-[#f9ce34] to-[#6228d7] opacity-30 blur-lg group-hover:scale-150 transition-transform duration-700"></div>
      </a>

      <style>{`
        @keyframes instagram-pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        @keyframes instagram-glow {
          0%, 100% { transform: scale(1); opacity: 0.2; }
          50% { transform: scale(1.4); opacity: 0.4; }
        }
        .animate-instagram-pulse {
          animation: instagram-pulse 4s ease-in-out infinite;
        }
        .animate-instagram-glow {
          animation: instagram-glow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default InstagramFloat;
