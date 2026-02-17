
import React from 'react';
import { OWNER_INFO } from '../constants';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20 md:py-24 overflow-hidden relative">
      <div className="absolute top-20 left-1/4 w-72 h-72 bg-gold/5 rounded-full blur-[100px] animate-pulse pointer-events-none"></div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
        
        {/* Left Column: Narrative */}
        <div className="order-2 lg:order-1">
          <div className="mb-10 overflow-hidden">
            <span className="text-gold font-bold tracking-[0.5em] uppercase text-[9px] mb-4 block animate-fade-up">
              Owner
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 font-serif italic leading-tight animate-fade-up">
              {OWNER_INFO.name}
            </h1>
            <div className="w-20 h-0.5 bg-gold opacity-30 animate-fade-up"></div>
          </div>
          
          <div className="space-y-6 text-slate-500 font-light leading-relaxed text-base italic animate-fade-up">
            <p className="border-l-4 border-gold/30 pl-6 py-2 bg-gradient-to-r from-gold/5 to-transparent rounded-r-2xl">
              "Every face is a unique canvas, and every treatment is a ceremony of self-love. At {OWNER_INFO.salonName}, we don't just provide services; we curate moments of pure transformation."
            </p>
            <p className="text-slate-600 leading-relaxed text-sm md:text-base">
              With over a decade of elite experience in high-fashion artistry and clinical skin care, Janki has established herself as Ottawa's most sought-after beauty specialist. Her journey began with a deep appreciation for the technical precision of threading and evolved into a comprehensive mastery of bridal transformations.
            </p>
            <p className="text-slate-600 leading-relaxed text-sm md:text-base">
              Janki's signature approach blends the warmth of personal care with the rigor of medical-grade standards. Her Ottawa studio is designed as a sanctuary where technical excellence meets soulful rejuvenation.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-6 animate-fade-up">
            <div className="group p-5 rounded-2xl hover:bg-white transition-all duration-700">
              <div className="text-3xl font-bold text-slate-900 font-serif mb-1 group-hover:text-gold transition-colors italic">10+</div>
              <div className="text-[8px] text-slate-400 uppercase font-bold tracking-widest">Years Mastery</div>
            </div>
            <div className="group p-5 rounded-2xl hover:bg-white transition-all duration-700">
              <div className="text-3xl font-bold text-slate-900 font-serif mb-1 group-hover:text-gold transition-colors italic">5k+</div>
              <div className="text-[8px] text-slate-400 uppercase font-bold tracking-widest">Client Smiles</div>
            </div>
            <div className="group p-5 rounded-2xl hover:bg-white transition-all duration-700 hidden md:block">
              <div className="text-2xl font-bold text-slate-900 font-serif mb-1 group-hover:text-gold transition-colors italic">Ottawa</div>
              <div className="text-[8px] text-slate-400 uppercase font-bold tracking-widest">Main Studio</div>
            </div>
          </div>
        </div>

        {/* Right Column: Portrait */}
        <div className="order-1 lg:order-2 relative">
          <div className="relative z-10 aspect-[4/5] rounded-[60px] md:rounded-[80px] overflow-hidden shadow-3xl border-4 border-white group animate-fade-up">
            <img 
              src={OWNER_INFO.photo} 
              alt={OWNER_INFO.name} 
              className="w-full h-full object-cover transition-all duration-1000 scale-105 group-hover:scale-100 grayscale-[10%] group-hover:grayscale-0" 
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/40 via-transparent to-white/10 opacity-30"></div>
          </div>

          {/* Luxury Contact Box */}
          <div className="absolute -bottom-8 -right-2 md:-right-10 bg-white p-8 md:p-10 rounded-[40px] shadow-3xl z-20 border border-gold/15 max-w-xs group hover:-translate-y-2 transition-all duration-700 animate-fade-up">
            <div className="w-10 h-[1.5px] bg-gold mb-6"></div>
            <h3 className="text-2xl font-serif mb-3 italic text-slate-900">Direct Connect</h3>
            <p className="text-[9px] text-slate-400 mb-6 font-bold tracking-[0.2em] uppercase">Private Consultations Only</p>
            
            <div className="space-y-4">
              <a href={`tel:${OWNER_INFO.contact.phone}`} className="flex items-center space-x-4 text-slate-900 hover:text-gold transition-colors">
                <div className="w-8 h-8 rounded-full bg-gold/5 flex items-center justify-center">
                  <svg className="w-3.5 h-3.5 text-gold" fill="currentColor" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.15 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
                </div>
                <span className="font-bold text-lg tracking-tighter">{OWNER_INFO.contact.phone}</span>
              </a>
              <p className="text-slate-400 text-xs italic pl-1 border-b border-gold/10 inline-block">
                {OWNER_INFO.contact.email}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
