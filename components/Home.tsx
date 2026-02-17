
import React, { useState } from 'react';
import { OWNER_INFO } from '../constants';
import { getBeautyAdvice } from '../services/geminiService';

interface HomeProps {
  onBookNow: () => void;
  onNavigate?: (page: string) => void;
}

const Home: React.FC<HomeProps> = ({ onBookNow, onNavigate }) => {
  const [advicePrompt, setAdvicePrompt] = useState('');
  const [adviceResult, setAdviceResult] = useState('');
  const [loadingAdvice, setLoadingAdvice] = useState(false);
  
  const handleGetAdvice = async () => {
    if (!advicePrompt.trim()) return;
    setLoadingAdvice(true);
    const result = await getBeautyAdvice(advicePrompt);
    setAdviceResult(result || '');
    setLoadingAdvice(false);
  };

  return (
    <div className="space-y-20 md:space-y-32 pb-40 bg-[#faf9f6] overflow-x-hidden">
      {/* Cinematic Hero */}
      <section className="relative min-h-[85vh] md:min-h-[90vh] flex items-center overflow-hidden bg-black px-4 md:px-0">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1507652313519-d4e9174996dd?q=80&w=2400" 
            className="w-full h-full object-cover opacity-20 scale-105 animate-[subtleZoom_40s_infinite_alternate]" 
            alt="Luxury Backdrop"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-[1400px] mx-auto px-4 lg:px-20 w-full pt-16 lg:pt-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 md:gap-16">
            <div className="lg:col-span-7 animate-fade-up">
              <div className="flex items-center space-x-4 md:space-x-6 mb-6">
                <span className="w-8 md:w-12 h-[1px] bg-[#c5a059]"></span>
                <span className="text-[#c5a059] font-bold tracking-[0.4em] md:tracking-[0.5em] uppercase text-[9px] md:text-[10px]">Exclusivity Defined</span>
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-serif italic font-bold leading-[1.1] mb-6 md:mb-8 tracking-tighter text-white">
                The Art of <br className="hidden sm:block" /> Rare Beauty
              </h1>
              
              <p className="text-white/60 text-sm md:text-lg font-light italic mb-8 md:mb-10 max-w-lg leading-relaxed">
                Experience Ottawa's most refined boutique transformations, where clinical mastery meets artistic soul.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 md:gap-5 items-stretch sm:items-center">
                <button onClick={onBookNow} className="group relative bg-[#c5a059] text-white px-8 md:px-10 py-4 md:py-5 rounded-full font-bold uppercase text-[9px] md:text-[10px] tracking-widest shadow-3xl hover:bg-white hover:text-black transition-all duration-700 active:scale-95 overflow-hidden">
                  <div className="absolute inset-0 shimmer-gold opacity-30"></div>
                  <span className="relative z-10">Salon Service Inquiry</span>
                </button>
                <button 
                  onClick={() => onNavigate && onNavigate('call-request')} 
                  className="bg-white/5 backdrop-blur-xl text-white border border-white/10 px-8 md:px-10 py-4 md:py-5 rounded-full font-bold uppercase text-[9px] md:text-[10px] tracking-widest hover:bg-gold transition-all duration-500"
                >
                  Home Service Inquiry
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 relative group animate-fade-up hidden md:block" style={{ animationDelay: '0.4s' }}>
              <div className="relative max-w-[450px] mx-auto lg:ml-auto">
                <div className="relative z-10 aspect-[4/5] rounded-[80px] md:rounded-[120px] overflow-hidden shadow-[0_50px_80px_-20px_rgba(0,0,0,0.7)] border border-white/10 group-hover:border-[#c5a059]/40 transition-all duration-[1.5s]">
                  <img 
                    src="https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=1200" 
                    className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[3000ms]" 
                    alt="Artistry by Janki"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>

                <div className="absolute -bottom-8 -left-4 md:-left-8 bg-white px-8 py-8 rounded-[40px] shadow-3xl border border-gold/15 z-20 transform -rotate-2 group-hover:rotate-0 transition-all duration-1000">
                  <span className="text-[#c5a059] font-bold text-[9px] tracking-[0.5em] uppercase block mb-1">Couture Artistry</span>
                  <span className="text-black font-serif italic text-2xl leading-tight">By Janki Khatroja</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LUXURY HOME SERVICE COLLAGE SECTION */}
      <section className="max-w-[1500px] mx-auto px-6 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-32 items-center">
        
        {/* Couture Collage Column */}
        <div className="relative h-[450px] sm:h-[550px] md:h-[750px] animate-fade-up">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[80%] bg-gold/5 rounded-full blur-[100px] pointer-events-none opacity-40"></div>
           
           {/* Image 1: Main Atelier Scene */}
           <div className="absolute top-0 right-0 w-[85%] md:w-[80%] h-[80%] md:h-[75%] rounded-[40px] md:rounded-[100px] overflow-hidden shadow-3xl border border-gold/15 group bg-slate-100 transition-all duration-700 hover:border-gold">
              <img 
                src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=1200" 
                className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-[2000ms] group-hover:scale-110" 
                alt="Luxury Home Atelier" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent opacity-60"></div>
              
              <div className="absolute bottom-6 md:bottom-10 right-6 md:right-10 z-20 text-white text-right">
                <p className="text-[8px] md:text-[9px] font-bold uppercase tracking-[0.4em] mb-1 opacity-70">Privé Service</p>
                <h4 className="text-xl md:text-2xl font-serif italic">The Home Atelier</h4>
              </div>
           </div>
           
           {/* Image 2: Artistic Detail */}
           <div className="absolute bottom-4 left-4 md:left-0 w-[50%] md:w-[55%] aspect-[4/5] rounded-[30px] md:rounded-[60px] overflow-hidden shadow-2xl border-[4px] md:border-[12px] border-cream z-20 animate-logo group bg-slate-200">
              <img 
                src="https://images.unsplash.com/photo-1481325545291-943f4eee1ad9?auto=format&fit=crop&q=80&w=800" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1500ms]" 
                alt="Bespoke Beauty Details" 
              />
           </div>

           {/* Image 3: Signature Transformation - FIXED POSITIONING */}
           <div className="absolute top-[10%] left-0 md:-left-8 w-[30%] md:w-[35%] aspect-square rounded-[25px] md:rounded-[45px] overflow-hidden shadow-2xl border-[3px] md:border-[6px] border-white z-30 group bg-slate-100 hover:z-50 transition-all duration-500 hover:scale-105">
              <img 
                src="https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&q=80&w=800" 
                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-115" 
                alt="Signature Artistry" 
              />
           </div>

           <div className="absolute bottom-[5%] right-0 md:-right-10 bg-slate-900 p-6 md:p-12 rounded-[30px] md:rounded-[45px] text-white shadow-3xl max-w-[180px] md:max-w-[320px] border border-white/10 z-40 transform rotate-1 hover:rotate-0 transition-all duration-1000">
              <div className="w-8 md:w-12 h-[1px] bg-gold mb-4 md:mb-8"></div>
              <h4 className="text-lg md:text-3xl font-serif italic mb-3 md:mb-5 text-gold leading-none">Your home,<br/>Our sanctuary.</h4>
              <p className="text-[8px] md:text-[10px] font-light leading-relaxed text-white/50 italic uppercase tracking-[0.2em]">
                Exquisite salon rituals delivered with nomadic precision and clinical excellence.
              </p>
           </div>
        </div>
        
        {/* Narrative Column */}
        <div className="space-y-8 md:space-y-12 animate-fade-up px-2" style={{ animationDelay: '0.2s' }}>
           <div className="space-y-4">
              <span className="text-gold font-bold tracking-[0.5em] md:tracking-[0.6em] uppercase text-[9px] md:text-[10px] block">Premium Convenience</span>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold italic text-slate-900 leading-[1.1] tracking-tighter">
                Your home,<br/><span className="text-gold">Our atelier.</span>
              </h2>
           </div>
           
           <p className="text-slate-500 text-base md:text-xl font-light italic leading-relaxed max-w-xl">
             Luxury is redefined by the absence of effort. Our exclusive Home Service ensures your sanctuary remains undisturbed. Janki Khatroja personally visits your residence, coordinating every aspect of your ritual with studio-level excellence.
           </p>

           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 py-6 md:py-8 border-y border-gold/15">
              <div className="space-y-1">
                <h5 className="text-[9px] md:text-[10px] font-bold text-slate-900 uppercase tracking-widest">Atmosphere Control</h5>
                <p className="text-[11px] md:text-xs text-slate-400 font-light italic leading-relaxed">We transform any room into a clinical-grade boutique sanctuary.</p>
              </div>
              <div className="space-y-1">
                <h5 className="text-[9px] md:text-[10px] font-bold text-slate-900 uppercase tracking-widest">Master Directorship</h5>
                <p className="text-[11px] md:text-xs text-slate-400 font-light italic leading-relaxed">No delegates. Every home ritual is lead personally by Janki.</p>
              </div>
           </div>

           <div className="flex flex-col sm:flex-row gap-6 pt-4 items-center sm:items-start">
             <button 
               onClick={() => onNavigate && onNavigate('call-request')}
               className="group relative bg-slate-900 text-white px-10 py-4 rounded-full font-bold uppercase text-[9px] md:text-[10px] tracking-[0.3em] shadow-3xl hover:bg-gold transition-all duration-1000 w-full sm:w-fit overflow-hidden text-center"
             >
               <div className="absolute inset-0 shimmer-gold opacity-0 group-hover:opacity-30 transition-opacity"></div>
               <span className="relative z-10">Inquire for Home Ritual →</span>
             </button>
             <div className="flex flex-col justify-center text-center sm:text-left">
                <p className="text-[8px] text-slate-400 font-bold uppercase tracking-[0.3em] mb-1">Serving the Elite Circles of</p>
                <p className="text-[9px] md:text-[10px] text-slate-900 font-serif italic uppercase">Ottawa • Nepean • Kanata • Barrhaven</p>
             </div>
           </div>
        </div>
      </section>

      {/* AI Consultation */}
      <section className="bg-black py-20 md:py-40 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-[#c5a059]/5 rounded-full blur-[100px] md:blur-[150px] -mr-32 -mt-32"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="text-[#c5a059] font-bold tracking-[0.4em] md:tracking-[0.6em] uppercase text-[9px] md:text-[10px] mb-6 md:mb-8 block">Boutique Intelligence</span>
          <h2 className="text-3xl md:text-6xl font-serif text-white italic mb-10 md:mb-12 leading-tight tracking-tighter">Consult with Janki AI</h2>
          
          <div className="relative max-w-2xl mx-auto mb-10 md:mb-12 group">
            <input 
              className="w-full bg-transparent border-b-2 border-white/10 px-2 py-4 md:py-6 rounded-none text-white font-serif italic text-xl md:text-3xl outline-none focus:border-[#c5a059] transition-all duration-700 placeholder:text-white/10 text-center"
              placeholder="What is your beauty desire?"
              value={advicePrompt}
              onChange={(e) => setAdvicePrompt(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleGetAdvice()}
            />
            <button 
              onClick={handleGetAdvice} 
              disabled={loadingAdvice}
              className="absolute right-0 bottom-4 md:bottom-6 text-[#c5a059] hover:text-white transition-all duration-500 transform hover:scale-110"
            >
              {loadingAdvice ? (
                <div className="w-6 h-6 md:w-8 md:h-8 border-2 border-[#c5a059] border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
              )}
            </button>
          </div>
          
          {adviceResult && (
            <div className="mt-12 md:mt-16 text-left p-8 md:p-16 border border-white/5 rounded-[40px] md:rounded-[60px] bg-white/[0.02] backdrop-blur-3xl animate-fade-up shadow-3xl">
              <div className="w-12 md:w-16 h-[1px] bg-[#c5a059] mb-6 md:mb-8"></div>
              <p className="text-white/90 font-serif italic text-lg md:text-2xl leading-relaxed">
                {adviceResult}
              </p>
              <div className="mt-8 md:mt-10 flex items-center gap-4">
                <div className="w-8 md:w-10 h-[1px] bg-white/20"></div>
                <p className="text-[9px] md:text-[10px] font-bold text-[#c5a059] uppercase tracking-[0.4em] md:tracking-[0.5em]">— {OWNER_INFO.name}</p>
              </div>
            </div>
          )}
        </div>
      </section>

      <style>{`
        @keyframes subtleZoom {
          from { transform: scale(1); }
          to { transform: scale(1.05); }
        }
      `}</style>
    </div>
  );
};

export default Home;
