
import React, { useState } from 'react';
import { GALLERY } from '../constants';
import { GalleryImage } from '../types';

const Gallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const filters = ['All', 'Bridal', 'Makeup', 'Hair', 'Skin', 'Threading', 'Salon', 'Before & After'];

  const filteredGallery = activeFilter === 'All' 
    ? GALLERY 
    : GALLERY.filter(img => img.category === activeFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-24">
      {/* Header Section */}
      <div className="text-center mb-16 md:mb-24 animate-fade-up">
        <span className="text-gold font-bold tracking-[0.5em] uppercase text-[10px] md:text-xs mb-4 block">Our Visual Journey</span>
        <h1 className="text-4xl md:text-7xl font-bold text-slate-900 mb-8 font-serif italic tracking-tight">Artistry Portfolio</h1>
        <p className="text-slate-500 max-w-2xl mx-auto text-sm md:text-xl font-light leading-relaxed italic px-4">
          "The most beautiful thing a woman can wear is confidence. These are the stories of that rediscovery."
        </p>
        <div className="w-24 h-0.5 bg-gold mx-auto mt-10 opacity-30"></div>
      </div>

      {/* Filter System - Fully Responsive */}
      <div className="flex overflow-x-auto pb-6 md:pb-0 md:flex-wrap justify-start md:justify-center gap-3 md:gap-4 mb-16 md:mb-24 no-scrollbar px-2">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-6 py-3 md:px-10 md:py-4 rounded-full text-[9px] md:text-[11px] font-bold tracking-widest uppercase transition-all duration-700 border whitespace-nowrap ${
              activeFilter === filter 
                ? 'bg-slate-900 text-white border-slate-900 shadow-2xl scale-105' 
                : 'bg-white text-slate-400 border-gold/20 hover:border-gold hover:text-gold hover:-translate-y-1'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Grid Layout with Premium Card Borders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
        {filteredGallery.map((img, idx) => (
          <div 
            key={img.id} 
            onClick={() => setSelectedImage(img)}
            className="group relative overflow-hidden rounded-[40px] md:rounded-[60px] shadow-xl animate-fade-up h-[450px] md:h-[600px] border border-gold/15 cursor-pointer bg-slate-100 transition-all duration-700 hover:-translate-y-3 hover:shadow-[0_25px_60px_-15px_rgba(197,160,89,0.3)]"
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            {/* The Image */}
            <img 
              src={img.url} 
              alt={img.title} 
              className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-110"
              loading="lazy"
            />
            
            {/* Cinematic Gradient & Text Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-1000 flex flex-col justify-end p-10 md:p-14">
              <div className="transform translate-y-10 group-hover:translate-y-0 transition-transform duration-700 ease-out">
                <span className="text-gold text-[10px] md:text-[11px] font-bold uppercase tracking-[0.5em] mb-4 block">
                  {img.category}
                </span>
                <h3 className="text-white text-3xl md:text-4xl font-bold font-serif italic mb-6 leading-tight">
                  {img.title}
                </h3>
                <div className="w-12 h-0.5 bg-gold/70 group-hover:w-24 transition-all duration-1000"></div>
              </div>
            </div>
            
            {/* Floating Category Badge */}
            <div className="absolute top-8 left-8 bg-white/90 backdrop-blur-xl px-5 py-2 rounded-full border border-gold/20 z-10 group-hover:scale-0 group-hover:opacity-0 transition-all duration-500 shadow-lg">
              <span className="text-obsidian text-[9px] font-black uppercase tracking-[0.2em]">{img.category}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal - Cinematic Experience */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[300] bg-obsidian/98 backdrop-blur-3xl flex items-center justify-center p-4 md:p-10 animate-fade-up"
          onClick={() => setSelectedImage(null)}
        >
          <div 
            className="bg-white max-w-[1300px] w-full rounded-[50px] md:rounded-[80px] overflow-hidden flex flex-col lg:flex-row shadow-3xl relative animate-reveal-modal border border-white/10"
            onClick={e => e.stopPropagation()}
          >
            {/* Close Button */}
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-8 right-8 z-50 w-12 h-12 bg-white/10 backdrop-blur-3xl border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-obsidian transition-all duration-500 group"
            >
              <svg className="w-6 h-6 group-hover:rotate-90 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6" /></svg>
            </button>

            {/* Image Section */}
            <div className="lg:w-3/5 h-[350px] lg:h-[800px] relative overflow-hidden border-r border-gold/5">
               <img src={selectedImage.url} className="w-full h-full object-cover animate-subtleZoom-fast" alt={selectedImage.title} />
               <div className="absolute inset-0 bg-gradient-to-t from-obsidian/40 to-transparent"></div>
            </div>

            {/* Info Section */}
            <div className="lg:w-2/5 p-10 md:p-20 flex flex-col justify-center bg-white relative">
               <div className="absolute top-0 right-0 w-48 h-48 bg-gold/5 rounded-full blur-[80px] -mr-24 -mt-24"></div>
               
               <div className="space-y-8 md:space-y-12 relative z-10">
                  <div className="space-y-4">
                    <span className="text-gold font-bold tracking-[0.6em] uppercase text-[10px] md:text-[11px] block">{selectedImage.category} Collection</span>
                    <h2 className="text-4xl md:text-6xl font-serif italic font-bold text-slate-900 leading-none tracking-tighter">
                      {selectedImage.title}
                    </h2>
                  </div>

                  <div className="w-16 h-1 bg-gold opacity-30"></div>

                  <p className="text-slate-600 font-light italic leading-relaxed text-lg md:text-2xl">
                    "{selectedImage.description || 'A unique transformation captured with cinematic precision, celebrating the bespoke elegance of our clientele.'}"
                  </p>

                  <div className="pt-10 border-t border-slate-100">
                    <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-8">Artistry by Janki Khatroja</p>
                    <button 
                      className="w-full bg-obsidian text-white py-5 rounded-3xl text-[10px] md:text-xs font-bold uppercase tracking-widest hover:bg-gold transition-all duration-700 shadow-2xl"
                      onClick={() => setSelectedImage(null)}
                    >
                      Inquire About This Service
                    </button>
                  </div>
               </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes reveal-modal {
          from { opacity: 0; transform: scale(0.95) translateY(50px); filter: blur(20px); }
          to { opacity: 1; transform: scale(1) translateY(0); filter: blur(0); }
        }
        @keyframes subtleZoom-fast {
          from { transform: scale(1.15); }
          to { transform: scale(1); }
        }
        .animate-reveal-modal {
          animation: reveal-modal 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-subtleZoom-fast {
          animation: subtleZoom-fast 3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
};

export default Gallery;
