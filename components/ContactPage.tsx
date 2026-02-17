
import React, { useState } from 'react';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Hair',
    message: ''
  });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate sending
    console.log("Inquiry Sent:", formData);
    setIsSent(true);
    setTimeout(() => setIsSent(false), 5000);
  };

  return (
    <div className="bg-cream min-h-screen pb-32">
      {/* Hero Header */}
      <section className="relative pt-24 pb-16 px-6 text-center animate-fade-up">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[400px] bg-gradient-to-b from-gold/5 to-transparent pointer-events-none -z-10"></div>
        <span className="text-gold font-bold tracking-[0.6em] uppercase text-[10px] mb-6 block">Elite Connection</span>
        <h1 className="text-5xl md:text-7xl font-serif italic font-bold text-slate-900 mb-6 tracking-tighter leading-none">Get in Touch</h1>
        <p className="text-slate-500 max-w-2xl mx-auto italic font-light text-lg md:text-xl leading-relaxed">
          "Your beauty journey is our priority. Reach out for bespoke consultations and private ritual bookings."
        </p>
      </section>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        {/* LEFT COLUMN: Contact Info & Hours */}
        <div className="lg:col-span-5 space-y-12 animate-fade-up">
          
          {/* 1. Basic Information Card */}
          <div className="bg-white p-10 md:p-12 rounded-[50px] shadow-2xl border border-gold/10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-gold/10 transition-colors"></div>
            <h3 className="text-xs font-bold text-gold uppercase tracking-[0.4em] mb-10 border-b border-gold/10 pb-4">Essential Contact</h3>
            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center shadow-lg">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                </div>
                <div>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mb-1">Direct Call</p>
                  <a href="tel:+16135550123" className="text-xl font-bold text-slate-900 hover:text-gold transition-colors">+1 (613) 555-0123</a>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-[#25D366] text-white rounded-2xl flex items-center justify-center shadow-lg">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.672 1.433 5.661 1.434h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                </div>
                <div>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mb-1">WhatsApp Chat</p>
                  <a href="https://wa.me/16135550123" className="text-xl font-bold text-slate-900 hover:text-gold transition-colors">+1 (613) 555-0123</a>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center shadow-lg">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                </div>
                <div>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mb-1">Email Inquiry</p>
                  <a href="mailto:info@girlyoulookedfor.com" className="text-sm font-bold text-slate-900 hover:text-gold transition-colors">info@girlyoulookedfor.com</a>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center shadow-lg">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/></svg>
                </div>
                <div>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mb-1">Official Website</p>
                  <a href="https://www.girlyoulookedfor.com" className="text-sm font-bold text-slate-900 hover:text-gold transition-colors tracking-tight">www.girlyoulookedfor.com</a>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Salon Address Card */}
          <div className="bg-slate-900 p-10 md:p-12 rounded-[50px] text-white shadow-3xl border border-white/5 relative group">
             <div className="w-10 h-[1px] bg-gold mb-8"></div>
             <h3 className="text-2xl font-serif italic mb-6">Salon Atelier</h3>
             <div className="space-y-4 font-light text-slate-300 leading-relaxed mb-8">
                <p className="text-lg text-white font-medium">GirlLookedFor You Salon</p>
                <p>123 Main Street, Suite 101</p>
                <p>Downtown, Ottawa, ON K1A 0B1, Canada</p>
             </div>
             
             <div className="bg-white/5 p-6 rounded-3xl border border-white/10 space-y-2">
                <p className="text-[8px] font-bold text-gold uppercase tracking-[0.3em]">Landmark</p>
                <p className="text-xs italic text-slate-400">Near Rideau Centre / Opposite Starbucks</p>
             </div>

             <a 
               href="https://maps.google.com" 
               target="_blank" 
               className="mt-10 inline-flex items-center gap-3 text-gold text-[10px] font-bold uppercase tracking-widest hover:text-white transition-colors"
             >
               Get Directions <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
             </a>
          </div>

          {/* 3. Business Hours Card */}
          <div className="bg-white p-10 md:p-12 rounded-[50px] shadow-2xl border border-gold/10">
            <h3 className="text-xs font-bold text-gold uppercase tracking-[0.4em] mb-10 border-b border-gold/10 pb-4">Business Hours</h3>
            <div className="space-y-6">
              {[
                { day: 'Monday - Friday', time: '9:00 AM – 8:00 PM' },
                { day: 'Saturday', time: '10:00 AM – 6:00 PM' },
                { day: 'Sunday', time: '11:00 AM – 4:00 PM' },
                { day: 'Home Service Hours', time: '9:00 AM – 7:00 PM', sub: '(By Appointment Only)' },
              ].map((h, i) => (
                <div key={i} className="flex justify-between items-start pb-4 border-b border-slate-50 last:border-0">
                  <div>
                    <span className="text-xs font-bold text-slate-900 uppercase tracking-widest block">{h.day}</span>
                    {h.sub && <span className="text-[8px] text-slate-400 uppercase tracking-widest">{h.sub}</span>}
                  </div>
                  <span className="text-xs font-serif italic text-slate-500">{h.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Contact Form & Socials */}
        <div className="lg:col-span-7 space-y-12 animate-fade-up">
          
          {/* Quick Inquiry Form */}
          <form 
            onSubmit={handleSubmit} 
            className="bg-white p-10 md:p-14 rounded-[60px] shadow-3xl border border-gold/10 space-y-10 relative"
          >
            <div className="text-center mb-10">
               <span className="text-[9px] font-bold text-gold uppercase tracking-[0.4em] mb-3 block">Quick Inquiry</span>
               <h3 className="text-3xl font-serif italic text-slate-900">Direct Connection</h3>
               <div className="w-12 h-0.5 bg-gold/30 mx-auto mt-6"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block pl-2">Full Name</label>
                <input 
                  required 
                  className="w-full bg-slate-50 px-8 py-5 rounded-3xl border-2 border-transparent focus:border-gold outline-none transition-all italic text-slate-900" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block pl-2">Email Address</label>
                <input 
                  required 
                  type="email"
                  className="w-full bg-slate-50 px-8 py-5 rounded-3xl border-2 border-transparent focus:border-gold outline-none transition-all italic text-slate-900" 
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block pl-2">Phone Number</label>
                <input 
                  required 
                  type="tel"
                  className="w-full bg-slate-50 px-8 py-5 rounded-3xl border-2 border-transparent focus:border-gold outline-none transition-all italic text-slate-900" 
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block pl-2">Service Interested In</label>
                <select 
                  className="w-full bg-slate-50 px-8 py-5 rounded-3xl border-2 border-transparent focus:border-gold outline-none italic text-slate-900 appearance-none"
                  value={formData.service}
                  onChange={e => setFormData({...formData, service: e.target.value})}
                >
                  <option>Hair Rituals</option>
                  <option>Bridal Transformation</option>
                  <option>Clinical Skincare</option>
                  <option>Elite Threading</option>
                  <option>Premium Waxing</option>
                  <option>HD Makeup</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block pl-2">Your Message</label>
              <textarea 
                required 
                className="w-full bg-slate-50 px-8 py-5 rounded-3xl border-2 border-transparent focus:border-gold outline-none h-32 resize-none transition-all italic text-slate-900"
                value={formData.message}
                onChange={e => setFormData({...formData, message: e.target.value})}
              />
            </div>

            <button 
              type="submit" 
              className="w-full bg-slate-900 text-white py-6 rounded-3xl font-bold uppercase tracking-[0.3em] text-[10px] hover:bg-gold shadow-2xl transition-all duration-700 active:scale-95"
            >
              {isSent ? 'Message Sent Successfully ✓' : 'Send Message →'}
            </button>
          </form>

          {/* Social Presence Hub */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <a href="https://instagram.com" target="_blank" className="bg-white p-6 rounded-[30px] shadow-lg border border-gold/5 flex flex-col items-center gap-4 hover:border-gold transition-all group">
              <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-white group-hover:bg-gold transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </div>
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Instagram</span>
            </a>
            <a href="https://youtube.com" target="_blank" className="bg-white p-6 rounded-[30px] shadow-lg border border-gold/5 flex flex-col items-center gap-4 hover:border-gold transition-all group">
              <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-white group-hover:bg-gold transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </div>
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">YouTube</span>
            </a>
            <a href="https://facebook.com" target="_blank" className="bg-white p-6 rounded-[30px] shadow-lg border border-gold/5 flex flex-col items-center gap-4 hover:border-gold transition-all group">
              <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-white group-hover:bg-gold transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </div>
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Facebook</span>
            </a>
            <a href="https://wa.me" target="_blank" className="bg-white p-6 rounded-[30px] shadow-lg border border-gold/5 flex flex-col items-center gap-4 hover:border-gold transition-all group">
              <div className="w-10 h-10 bg-[#25D366] rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.672 1.433 5.661 1.434h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </div>
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Interactive Map Section */}
      <section className="mt-32 max-w-7xl mx-auto px-6 animate-fade-up">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif italic text-slate-900 mb-4">Location Portfolio</h2>
          <p className="text-[10px] text-gold font-bold uppercase tracking-[0.4em]">Interactive Map & Route Planning</p>
        </div>
        <div className="h-[500px] md:h-[600px] w-full rounded-[60px] overflow-hidden border-8 border-white shadow-3xl relative">
          {/* Real Google Maps would go here. Using a detailed high-quality styled placeholder for the demo. */}
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2800.28622765324!2d-75.69466542371983!3d45.4237466710733!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4cce05ad33132e4d%3A0x6d9a9f2430030c69!2sRideau%20Centre!5e0!3m2!1sen!2sca!4v1709240000000!5m2!1sen!2sca" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            className="grayscale brightness-110 contrast-125"
          ></iframe>
          <div className="absolute bottom-10 left-10 z-10">
            <button className="bg-obsidian text-white px-8 py-4 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] shadow-2xl hover:bg-gold transition-all duration-500">
               Open in Google Maps
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
