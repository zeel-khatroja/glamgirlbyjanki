
import React, { useState, useEffect } from 'react';
import { INITIAL_SERVICES } from '../constants';
import { ServiceCategory, SalonService } from '../types';
import { storageService } from '../services/storageService';

interface ServicesProps {
  onBook: (serviceId: string) => void;
}

const Services: React.FC<ServicesProps> = ({ onBook }) => {
  const [filter, setFilter] = useState<ServiceCategory | 'All'>('All');
  const [services, setServices] = useState<SalonService[]>([]);

  useEffect(() => {
    setServices(storageService.getServices(INITIAL_SERVICES));
  }, []);

  const categories: (ServiceCategory | 'All')[] = [
    'All', 'Hair', 'Threading', 'Makeup', 'Waxing', 'Facial'
  ];

  const filteredServices = filter === 'All' 
    ? services 
    : services.filter(s => s.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-24 overflow-x-hidden">
      {/* Header Section */}
      <div className="text-center mb-12 md:mb-20 animate-fade-up">
        <span className="text-gold font-bold tracking-[0.5em] uppercase text-[10px] md:text-xs mb-4 block">The Collections</span>
        <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 font-serif italic tracking-tight">The Service Menu</h1>
        <p className="text-slate-500 max-w-xl mx-auto text-sm md:text-lg font-light leading-relaxed italic px-4">
          "Luxury is in each detail. Explore our curated rituals for hair, skin, and soul."
        </p>
        <div className="w-20 h-0.5 bg-gold mx-auto mt-8 opacity-30"></div>
      </div>

      {/* Category Filter - Responsive Scrollable */}
      <div className="flex overflow-x-auto pb-4 md:pb-0 md:flex-wrap justify-start md:justify-center gap-3 md:gap-4 mb-12 md:mb-24 no-scrollbar px-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`group relative px-6 md:px-10 py-3.5 md:py-4 rounded-full text-[9px] md:text-[11px] font-bold tracking-[0.2em] uppercase transition-all duration-500 border whitespace-nowrap ${
              filter === cat 
                ? 'bg-obsidian text-white border-obsidian shadow-2xl scale-105' 
                : 'bg-white text-slate-900 border-gold/20 hover:border-gold hover:text-gold hover:-translate-y-1' 
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
        {filteredServices.map((service, idx) => (
          <div 
            key={service.id} 
            className="group relative bg-white rounded-[40px] overflow-hidden border border-gold/15 shadow-lg transition-all duration-700 hover:-translate-y-4 hover:scale-[1.02] hover:shadow-[0_40px_80px_-20px_rgba(197,160,89,0.35)] animate-fade-up flex flex-col h-full"
            style={{ animationDelay: `${idx * 0.08}s` }}
          >
            {/* Image Container with Border */}
            <div className="h-64 md:h-80 relative overflow-hidden shrink-0 border-b border-gold/10">
              <img 
                src={service.imageUrl} 
                alt={service.name} 
                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              
              {/* Shine Sweep Effect on Hover */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none"></div>

              {/* Category Badge */}
              <div className="absolute top-6 left-6 z-10">
                <div className="bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full text-gold border border-gold/20 font-bold text-[8px] md:text-[9px] uppercase tracking-[0.2em] shadow-sm transition-all duration-500 group-hover:bg-gold group-hover:text-white group-hover:border-white/20">
                  {service.category}
                </div>
              </div>
            </div>
            
            {/* Content Container */}
            <div className="p-8 md:p-10 relative flex flex-col flex-grow bg-white transition-colors duration-500 group-hover:bg-slate-50/50">
              <div className="flex flex-col mb-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl md:text-2xl font-bold text-slate-900 font-serif italic leading-tight pr-4 transition-colors duration-500 group-hover:text-obsidian">
                    {service.name}
                  </h3>
                  <span className="text-gold font-bold text-xl md:text-2xl tracking-tighter group-hover:scale-110 transition-transform duration-500">
                    ${service.price}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-[1px] bg-gold opacity-40 group-hover:w-12 transition-all duration-700"></div>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Premium Ritual</p>
                </div>
              </div>
              
              <div className="flex-grow">
                <p className="text-slate-500 text-sm md:text-base leading-relaxed mb-8 font-light italic line-clamp-3">
                  {service.description}
                </p>
              </div>
              
              {/* Footer / CTA */}
              <div className="mt-auto flex items-center justify-between pt-6 border-t border-slate-50 transition-colors duration-500 group-hover:border-gold/10">
                <div className="flex items-center text-slate-400 text-[10px] font-bold uppercase tracking-widest group-hover:text-gold transition-colors duration-500">
                  <svg className="w-4 h-4 mr-2 text-gold animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {service.duration}
                </div>
                
                <button 
                  onClick={() => onBook(service.id)}
                  className="bg-white text-obsidian border border-gold/20 px-8 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all duration-500 hover:bg-obsidian hover:text-white hover:border-obsidian active:scale-95 shadow-sm hover:shadow-2xl"
                >
                  Reserve Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
