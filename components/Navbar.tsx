
import React, { useState } from 'react';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Services', id: 'services' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Testimonials', id: 'reviews' },
    { name: 'Book a Call', id: 'call-request' },
    { name: 'About Us', id: 'about' },
    { name: 'Contact Us', id: 'contact' }, 
    { name: 'Admin', id: 'admin' }, 
  ];

  return (
    <nav className="sticky top-0 z-[100] h-16 md:h-20 lg:h-24 bg-white/95 backdrop-blur-md border-b border-gold/15 shadow-sm transition-all duration-300">
      <div className="max-w-[1500px] mx-auto px-4 md:px-8 h-full flex items-center justify-between gap-2">
        
        {/* LEFT: LOGO AREA */}
        <div 
          className="flex items-center cursor-pointer group shrink-0" 
          onClick={() => onNavigate('home')}
        >
          <div className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 border border-gold/30 rounded-full flex items-center justify-center bg-white shadow-sm group-hover:border-gold transition-all duration-500 overflow-hidden">
            <span className="text-lg md:text-xl font-serif font-black text-obsidian group-hover:text-gold transition-colors">G</span>
          </div>
          <div className="ml-2 md:ml-3 flex flex-col justify-center">
            <h1 className="text-[11px] md:text-sm lg:text-lg font-serif font-black tracking-tight text-obsidian uppercase leading-none whitespace-nowrap">
              GirlLookedFor<span className="text-gold italic ml-0.5">You</span>
            </h1>
            <p className="text-[6px] lg:text-[8px] font-bold tracking-[0.2em] text-gold uppercase mt-0.5 opacity-80">Luxury Boutique</p>
          </div>
        </div>
        
        {/* CENTER: NAVIGATION LINKS */}
        <div className="hidden lg:flex items-center justify-center flex-grow px-2">
          <div className="flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className={`relative px-2 xl:px-3 py-2 text-[9px] xl:text-[12px] font-bold tracking-widest uppercase transition-all duration-300 group whitespace-nowrap ${
                  currentPage === link.id ? 'text-gold' : 'text-obsidian/60 hover:text-gold'
                }`}
              >
                <span className="relative z-10">{link.name}</span>
                <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[1.5px] bg-gold transition-all duration-500 ease-out ${
                  currentPage === link.id ? 'w-1/2' : 'w-0 group-hover:w-1/3'
                }`}></span>
              </button>
            ))}
          </div>
        </div>
        
        {/* RIGHT: PREMIUM ANIMATED BOOK NOW BUTTON */}
        <div className="hidden lg:flex items-center shrink-0 ml-auto">
          <button
            onClick={() => onNavigate('booking')}
            className="group relative bg-obsidian text-white px-6 xl:px-10 py-2.5 lg:py-3.5 rounded-full text-[10px] xl:text-xs font-black uppercase tracking-[0.2em] shadow-[0_10px_20px_-5px_rgba(0,0,0,0.3)] hover:shadow-gold/30 hover:-translate-y-0.5 active:scale-95 transition-all duration-500 border border-white/10 overflow-hidden whitespace-nowrap"
          >
            <div className="absolute inset-0 shimmer-gold opacity-0 group-hover:opacity-30 transition-opacity duration-700 pointer-events-none"></div>
            <span className="relative z-10 flex items-center">
              Book Now
              <svg className="w-3 h-3 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </span>
          </button>
        </div>

        {/* MOBILE CONTROLS */}
        <div className="flex lg:hidden items-center space-x-2">
           <button 
             onClick={() => onNavigate('booking')}
             className="relative bg-obsidian text-white px-4 py-2 rounded-full text-[9px] font-black uppercase tracking-widest shadow-md border border-white/10 overflow-hidden"
           >
             <div className="absolute inset-0 shimmer-gold opacity-20"></div>
             <span className="relative z-10">Book</span>
           </button>

           <button 
             onClick={() => setIsOpen(!isOpen)} 
             className="p-2 bg-slate-50 border border-gold/10 rounded-lg text-obsidian focus:outline-none z-[120]"
             aria-label="Toggle Menu"
           >
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               {isOpen ? (
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6" />
               ) : (
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 8h16M4 16h16" />
               )}
             </svg>
           </button>
        </div>
      </div>

      {/* MOBILE MENU OVERLAY - Fixed to ensure visibility by avoiding parent clipping */}
      <div className={`fixed inset-0 top-0 h-screen w-screen bg-white z-[110] lg:hidden transition-all duration-500 ease-in-out transform ${isOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0 pointer-events-none'}`}>
           <div className="pt-24 px-6 h-full flex flex-col justify-start space-y-1 overflow-y-auto pb-32">
              <div className="flex justify-between items-center mb-10 px-4">
                <span className="text-[10px] font-bold text-gold uppercase tracking-[0.4em]">Main Menu</span>
                <button onClick={() => setIsOpen(false)} className="text-slate-400">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6" /></svg>
                </button>
              </div>
              {navLinks.map((item) => (
                <button
                  key={item.id}
                  onClick={() => { onNavigate(item.id); setIsOpen(false); }}
                  className={`w-full text-left px-5 py-5 text-sm font-black tracking-[0.15em] uppercase rounded-2xl transition-all ${
                    currentPage === item.id 
                      ? 'text-gold bg-gold/5 border-l-4 border-gold shadow-sm' 
                      : 'text-obsidian hover:bg-slate-50'
                  }`}
                >
                  {item.name}
                </button>
              ))}
              <div className="mt-12 pt-8 border-t border-slate-100 px-4">
                 <p className="text-[8px] font-bold text-slate-300 uppercase tracking-widest mb-4">Follow Janki</p>
                 <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100">
                      <span className="text-xs">IG</span>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100">
                      <span className="text-xs">FB</span>
                    </div>
                 </div>
              </div>
           </div>
      </div>
    </nav>
  );
};

export default Navbar;
