
import React, { useState, useEffect } from 'react';
import { storageService } from '../services/storageService';
import { Review } from '../types';

const Reviews: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', rating: 5, comment: '' });

  useEffect(() => {
    // Initial load and sort
    const allReviews = storageService.getReviews();
    const sorted = [...allReviews].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    setReviews(sorted);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newReview: Review = {
      id: Date.now().toString(),
      name: formData.name,
      rating: formData.rating,
      comment: formData.comment,
      date: new Date().toISOString(), // Use ISO for accurate sorting
      isVerified: false
    };
    storageService.addReview(newReview);
    
    // Re-fetch and sort
    const allReviews = storageService.getReviews();
    const sorted = [...allReviews].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    setReviews(sorted);
    
    setShowForm(false);
    setFormData({ name: '', rating: 5, comment: '' });
  };

  const getRelativeTime = (dateString: string) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffInMs = now.getTime() - date.getTime();
    const diffInSecs = Math.floor(diffInMs / 1000);
    const diffInMins = Math.floor(diffInSecs / 60);
    const diffInHours = Math.floor(diffInMins / 60);
    const diffInDays = Math.floor(diffInHours / 24);

    if (diffInSecs < 60) return 'Just now';
    if (diffInMins < 60) return `${diffInMins} minutes ago`;
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    if (diffInDays === 1) return 'Yesterday';
    if (diffInDays < 7) return `${diffInDays} days ago`;
    
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  const isRecent = (dateString: string, days: number) => {
    const diff = new Date().getTime() - new Date(dateString).getTime();
    return diff < (days * 24 * 60 * 60 * 1000);
  };

  const StarIcon: React.FC<{ filled: boolean }> = ({ filled }) => (
    <svg className={`w-4 h-4 ${filled ? 'text-gold' : 'text-slate-200'}`} fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-24">
      <div className="text-center mb-24 animate-fade-up">
        <span className="text-gold font-bold tracking-[0.4em] uppercase text-[10px] mb-4 block">What Ottawa Says</span>
        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-6 font-serif italic">Happy Clients, Happy Stories</h1>
        <p className="text-slate-500 max-w-2xl mx-auto text-lg font-light leading-relaxed italic">
          "The greatest reward is seeing the confidence in our clients' eyes."
        </p>
        <div className="flex justify-center gap-4 mt-12">
            <button 
                onClick={() => setShowForm(!showForm)}
                className="btn-luxury bg-slate-900 text-white px-10 py-4 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-gold transition-all duration-500 shadow-xl"
            >
                {showForm ? 'Close Entry' : 'Share Your Glow'}
            </button>
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="max-w-xl mx-auto mb-24 p-12 bg-white rounded-[40px] shadow-3xl border border-gold/10 animate-fade-up">
          <div className="text-center mb-10">
            <span className="text-gold font-bold tracking-[0.3em] uppercase text-[8px] mb-2 block">Guest Ledger</span>
            <h3 className="text-3xl font-serif italic text-slate-900">Your Story</h3>
          </div>
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-2">Full Name</label>
              <input 
                required 
                placeholder="How shall we address you?"
                className="w-full bg-slate-50 px-8 py-5 rounded-3xl border-2 border-transparent focus:border-gold outline-none transition-all italic text-slate-900"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-2">Rating</label>
              <div className="flex space-x-3 bg-slate-50 px-8 py-5 rounded-3xl border border-transparent">
                {[1, 2, 3, 4, 5].map(num => (
                  <button key={num} type="button" onClick={() => setFormData({...formData, rating: num})} className="transform hover:scale-125 transition-transform">
                    <StarIcon filled={formData.rating >= num} />
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-2">The Experience</label>
              <textarea 
                required 
                placeholder="Tell us about your transformation..."
                className="w-full bg-slate-50 px-8 py-5 rounded-3xl border-2 border-transparent focus:border-gold outline-none h-32 resize-none transition-all italic text-slate-900"
                value={formData.comment}
                onChange={(e) => setFormData({...formData, comment: e.target.value})}
              />
            </div>
            <button className="w-full bg-slate-900 text-white py-6 rounded-3xl font-bold uppercase tracking-[0.3em] text-[10px] hover:bg-gold shadow-2xl transition-all duration-700">
              Publish Testimonial →
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {reviews.map((review, idx) => {
          const isVeryRecent = isRecent(review.date, 2); // 48 hours
          const isNew = isRecent(review.date, 7); // 7 days

          return (
            <div 
              key={review.id} 
              className={`relative p-12 rounded-[60px] shadow-2xl border transition-all duration-700 flex flex-col justify-between group animate-fade-up ${
                isVeryRecent 
                  ? 'bg-gradient-to-br from-white to-gold/5 border-gold/30 shadow-gold/10' 
                  : 'bg-white border-slate-50 hover:border-gold/20'
              }`}
              style={{animationDelay: `${idx * 0.1}s`}}
            >
              {isNew && (
                <div className="absolute top-8 right-8 flex items-center gap-1.5 bg-gold text-white px-4 py-1.5 rounded-full shadow-lg animate-bounce">
                    <span className="text-[8px] font-black uppercase tracking-widest">✨ NEW</span>
                </div>
              )}

              <div>
                <div className="flex space-x-1 mb-8">
                  {[1, 2, 3, 4, 5].map(star => (
                    <StarIcon key={star} filled={review.rating >= star} />
                  ))}
                </div>
                <p className="text-slate-600 italic font-light leading-relaxed mb-10 text-lg md:text-xl">
                  "{review.comment}"
                </p>
              </div>

              <div className="flex items-center justify-between pt-8 border-t border-slate-50">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-serif italic text-white text-lg ${isVeryRecent ? 'bg-gold' : 'bg-slate-900'}`}>
                    {review.name[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 font-serif italic text-lg">{review.name}</h4>
                    <div className="flex items-center gap-2">
                        <span className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">
                            {getRelativeTime(review.date)}
                        </span>
                        {isNew && <span className="text-gold text-[10px] animate-pulse">✦</span>}
                    </div>
                  </div>
                </div>
                {review.isVerified && (
                  <div className="w-6 h-6 bg-gold/10 rounded-full flex items-center justify-center text-gold" title="Verified Guest">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" /></svg>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Tribe Stat Footer */}
      <div className="mt-32 text-center animate-fade-up">
         <div className="inline-flex items-center gap-6 px-10 py-6 bg-white border border-gold/10 rounded-full shadow-2xl">
            <div className="flex -space-x-3">
               {[1,2,3,4].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center overflow-hidden">
                     <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" className="w-full h-full object-cover" />
                  </div>
               ))}
               <div className="w-8 h-8 rounded-full border-2 border-white bg-gold flex items-center justify-center text-[8px] font-bold text-white">+</div>
            </div>
            <p className="text-[10px] font-bold text-slate-900 uppercase tracking-widest">Trusted by 150+ Women in Ottawa</p>
         </div>
      </div>
    </div>
  );
};

export default Reviews;
