
import React, { useState } from 'react';

const Blog: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<number | null>(null);

  const posts = [
    { 
      id: 1, 
      title: 'Bridal Skin Rituals', 
      date: 'Oct 15, 2024', 
      excerpt: 'Ensure your skin is a flawless canvas for your big day.', 
      content: 'True radiance begins months before the wedding. We recommend a consistent routine of medical-grade facials paired with deep hydration. Avoid experimenting with new active ingredients 4 weeks prior to the event. Our signature 24K Gold treatment provides that final celestial glow that every bride dreams of.',
      img: 'https://images.unsplash.com/photo-1594465919760-441fe5908ab0?q=80&w=800' 
    },
    { 
      id: 2, 
      title: 'Precision Threading Care', 
      date: 'Sep 22, 2024', 
      excerpt: 'Post-treatment secrets for long-lasting, smooth results.', 
      content: 'Threading is an art form. To maintain those perfect arches, apply a chilled aloe vera gel immediately after. Avoid direct sunlight for 24 hours and refrain from heavy oil-based makeup in the treated area. Our master artists use high-tensile cotton thread to minimize irritation, but skin care is key for that refined finish.',
      img: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=800' 
    },
    { 
      id: 3, 
      title: 'Luxury Hair Rejuvenation', 
      date: 'Aug 10, 2024', 
      excerpt: 'Why Keratin treatments are essential for Ottawa humidity.', 
      content: 'Humidity can compromise even the most elegant styles. Our specialized Keratin smoothing treatments seal the hair cuticle, providing a mirror-like shine and anti-frizz protection. For home maintenance, always use sulfate-free cleansers to preserve the protein bonds and extend that salon-fresh look for up to 4 months.',
      img: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=800' 
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 animate-fade-up">
      <div className="text-center mb-24">
        <span className="text-gold font-bold tracking-[0.4em] uppercase text-[10px] mb-4 block">Aesthetic Insights</span>
        <h1 className="text-6xl font-serif italic mb-6">The Beauty Journal</h1>
        <p className="text-slate-500 max-w-xl mx-auto italic font-light">Expert rituals, bridal trends, and skincare mastery from our studio.</p>
        <div className="w-16 h-[1.5px] bg-gold/40 mx-auto mt-12"></div>
      </div>

      <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
        {posts.map(p => (
          <div key={p.id} className="group cursor-pointer flex flex-col" onClick={() => setSelectedPost(p.id)}>
            <div className="aspect-[3/4] overflow-hidden rounded-[45px] mb-8 shadow-2xl relative border border-gold/5">
              <img src={p.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors"></div>
            </div>
            <span className="text-gold font-bold text-[9px] tracking-widest uppercase mb-4 block">{p.date}</span>
            <h3 className="text-2xl font-bold font-serif italic group-hover:text-gold transition-colors mb-4 leading-tight">{p.title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-8 font-light italic">"{p.excerpt}"</p>
            <button className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-900 border-b border-gold/50 w-fit pb-1 group-hover:border-slate-900 transition-all">
              Discover Ritual
            </button>
          </div>
        ))}
      </div>

      {selectedPost && (
        <div className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-2xl flex items-center justify-center p-6 animate-fade-up">
          <div className="bg-white max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-[60px] relative shadow-3xl">
            <button 
              onClick={() => setSelectedPost(null)}
              className="absolute top-8 right-8 text-slate-400 hover:text-slate-900 transition-colors z-10 p-2"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6" /></svg>
            </button>
            
            <div className="grid md:grid-cols-2 min-h-[500px]">
              <div className="h-64 md:h-full relative">
                <img src={posts.find(p => p.id === selectedPost)?.img} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent"></div>
              </div>
              <div className="p-12 md:p-16 flex flex-col justify-center">
                <span className="text-gold font-bold text-[10px] tracking-widest uppercase mb-4 block">Master Advice</span>
                <h2 className="text-4xl font-serif italic mb-8 leading-tight">{posts.find(p => p.id === selectedPost)?.title}</h2>
                <div className="w-12 h-[1px] bg-gold/40 mb-8"></div>
                <p className="text-slate-600 font-light leading-relaxed italic mb-12">
                  {posts.find(p => p.id === selectedPost)?.content}
                </p>
                <button 
                  onClick={() => setSelectedPost(null)}
                  className="bg-slate-900 text-white px-10 py-4 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-gold transition-all shadow-xl"
                >
                  Return to Journal
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Blog;
