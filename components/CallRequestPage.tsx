
import React, { useState, useRef } from 'react';
import { storageService } from '../services/storageService';
import { CallRequest } from '../types';
import { OWNER_INFO } from '../constants';

const CallRequestPage: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    area: 'Downtown',
    services: [] as string[],
    date: '',
    timeSlot: 'Morning',
    instructions: ''
  });

  const availableServices = [
    'Haircut', 'Hair Color', 'Eyebrow Threading', 'Facial', 
    'Makeup', 'Waxing', 'Manicure/Pedicure', 'Other'
  ];

  const areas = ['Downtown', 'Nepean', 'Kanata', 'Barrhaven', 'Orleans', 'Gloucester', 'Other'];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckbox = (service: string) => {
    setFormData(prev => {
      const services = prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service];
      return { ...prev, services };
    });
  };

  const scrollToForm = () => {
    if (formRef.current) {
      const yOffset = -120; // Padding to keep the header/nav visible
      const y = formRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.services.length === 0) {
      alert("Please select at least one service.");
      return;
    }
    
    const newRequest: CallRequest = {
      ...formData,
      id: 'cr' + Date.now(),
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    
    storageService.addCallRequest(newRequest);
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isSubmitted) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-32 text-center animate-fade-up">
        <div className="w-24 h-24 bg-gold/10 text-gold rounded-full flex items-center justify-center mx-auto mb-10 border border-gold/20 shadow-xl">
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-4xl md:text-6xl font-serif italic font-bold text-slate-900 mb-6">Request Received</h1>
        <p className="text-slate-500 text-xl font-light italic leading-relaxed mb-12 max-w-2xl mx-auto">
          Thank you! Janki Khatroja has received your details. She will personally call you within <span className="text-gold font-bold">30 minutes</span> to confirm your home booking.
        </p>
        <button 
          onClick={() => setIsSubmitted(false)}
          className="bg-obsidian text-white px-10 py-4 rounded-full font-bold uppercase tracking-[0.2em] text-xs hover:bg-gold transition-all duration-500 shadow-lg active:scale-95"
        >
          New Booking Request
        </button>
      </div>
    );
  }

  return (
    <div className="bg-cream min-h-screen pb-40 relative">
      {/* PAGE TITLE & HERO */}
      <section className="relative pt-24 pb-16 px-6 text-center animate-fade-up">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-gradient-to-b from-gold/5 to-transparent pointer-events-none -z-10"></div>
        <span className="text-gold font-bold tracking-[0.5em] uppercase text-[10px] md:text-xs mb-6 block">Premium Home Service</span>
        <h1 className="text-5xl md:text-8xl font-serif italic font-bold text-slate-900 mb-6 tracking-tighter max-w-5xl mx-auto leading-none">
          Luxury Artistry at Your Doorstep
        </h1>
        <p className="text-slate-500 max-w-2xl mx-auto italic font-light text-lg md:text-2xl leading-relaxed">
          The owner herself will visit your home for professional salon services. Enjoy studio-quality results in total privacy.
        </p>
      </section>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        {/* LEFT COLUMN: Narrative & Info */}
        <div className="lg:col-span-5 space-y-12 animate-fade-up">
          {/* Feature Experience Image */}
          <div className="aspect-video rounded-[50px] overflow-hidden shadow-2xl border border-gold/10 relative group">
             <img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-110" alt="Home Salon Experience" />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
             <div className="absolute bottom-8 left-8">
               <span className="text-gold font-bold text-[8px] uppercase tracking-[0.3em] block mb-1">Exclusive Home Service</span>
               <span className="text-white font-serif italic text-xl">The Elite Ritual</span>
             </div>
          </div>

          <div className="bg-white p-10 md:p-12 rounded-[60px] shadow-2xl border border-gold/10 relative">
            <div className="flex items-center gap-6 mb-8">
               <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-gold shadow-lg">
                 <img src={OWNER_INFO.photo} className="w-full h-full object-cover" alt="Janki Khatroja" />
               </div>
               <div>
                 <h3 className="text-2xl font-serif italic text-slate-900 font-bold">{OWNER_INFO.name}</h3>
                 <p className="text-[10px] font-bold text-gold uppercase tracking-widest">Master Artist & Owner</p>
               </div>
            </div>
            <p className="text-slate-600 font-light italic leading-relaxed mb-6">
              "Every home service is personally handled by me to ensure 100% excellence. Simply fill this form, and I'll be in touch within half an hour."
            </p>
            <div className="flex items-center space-x-3 bg-gold/5 p-4 rounded-2xl">
              <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              <span className="text-[10px] font-bold text-slate-800 uppercase tracking-widest text-center">Direct Owner Visit Guaranteed</span>
            </div>
          </div>

          <div className="space-y-10 pl-4 border-l border-gold/20">
            <h3 className="text-xl font-bold uppercase tracking-[0.3em] text-slate-400 mb-12">The Process</h3>
            {[
              { step: '1', title: 'Submit Details', desc: 'Provide your contact and area information below.' },
              { step: '2', title: 'Janki Calls You', desc: 'Janki will personally call you within 30 minutes to confirm.' },
              { step: '3', title: 'Home Ritual', desc: 'Relax as we bring the luxury salon experience to your home.' }
            ].map((item, idx) => (
              <div key={idx} className="flex gap-8 items-start">
                <div className="w-10 h-10 bg-gold text-white rounded-full flex items-center justify-center shrink-0 font-bold text-xs shadow-lg">
                  {item.step}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-[11px] uppercase tracking-widest mb-1">{item.title}</h4>
                  <p className="text-slate-400 text-sm font-light italic leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: THE FORM */}
        <div className="lg:col-span-7 animate-fade-up relative">
          <form 
            ref={formRef}
            onSubmit={handleSubmit} 
            className="bg-white p-8 md:p-14 rounded-[60px] shadow-3xl border border-gold/10 space-y-10 relative z-10"
          >
            <div className="text-center mb-10">
               <h3 className="text-3xl font-serif italic text-slate-900">Booking Callback Form</h3>
               <div className="w-12 h-1 bg-gold/20 mx-auto mt-4"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label htmlFor="name" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">📝 Your Full Name</label>
                <input 
                  id="name"
                  name="name"
                  required 
                  type="text"
                  placeholder="e.g. Elena Gilbert"
                  className="w-full bg-slate-50 px-8 py-5 rounded-3xl border-2 border-transparent focus:border-gold focus:bg-white outline-none transition-all italic text-slate-900 shadow-inner" 
                  value={formData.name}
                  onChange={handleInputChange}
                />
              </div>
              <div className="space-y-3">
                <label htmlFor="phone" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">📞 Mobile Number</label>
                <input 
                  id="phone"
                  name="phone"
                  required 
                  type="tel"
                  placeholder="613-XXX-XXXX"
                  className="w-full bg-slate-50 px-8 py-5 rounded-3xl border-2 border-transparent focus:border-gold focus:bg-white outline-none transition-all italic text-slate-900 shadow-inner" 
                  value={formData.phone}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="space-y-3">
              <label htmlFor="address" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">🏠 Home Address</label>
              <textarea 
                id="address"
                name="address"
                required 
                placeholder="Full address (Apartment, Floor, Street, etc.)"
                className="w-full bg-slate-50 px-8 py-5 rounded-3xl border-2 border-transparent focus:border-gold focus:bg-white outline-none h-28 resize-none transition-all italic text-slate-900 shadow-inner"
                value={formData.address}
                onChange={handleInputChange}
              />
            </div>

            <div className="space-y-3">
              <label htmlFor="area" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">📍 Service Area</label>
              <select 
                id="area"
                name="area"
                className="w-full bg-slate-50 px-8 py-5 rounded-3xl border-2 border-transparent focus:border-gold focus:bg-white outline-none appearance-none transition-all italic text-slate-900 shadow-inner"
                value={formData.area}
                onChange={handleInputChange}
              >
                {areas.map(a => <option key={a} value={a}>{a}</option>)}
              </select>
            </div>

            <div className="space-y-4">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">🎯 Select Desired Services</label>
              <div className="grid grid-cols-2 gap-4">
                {availableServices.map(s => (
                  <label 
                    key={s} 
                    className={`flex items-center space-x-3 p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                      formData.services.includes(s) ? 'bg-gold/10 border-gold shadow-md' : 'bg-slate-50 border-transparent hover:border-gold/20'
                    }`}
                  >
                    <input 
                      type="checkbox" 
                      className="w-5 h-5 accent-gold cursor-pointer"
                      checked={formData.services.includes(s)}
                      onChange={() => handleCheckbox(s)}
                    />
                    <span className={`text-[10px] font-bold uppercase tracking-widest ${
                      formData.services.includes(s) ? 'text-slate-900' : 'text-slate-400'
                    }`}>{s}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label htmlFor="date" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">📅 Preferred Date</label>
                <input 
                  id="date"
                  name="date"
                  required
                  type="date"
                  className="w-full bg-slate-50 px-8 py-5 rounded-3xl border-2 border-transparent focus:border-gold focus:bg-white outline-none transition-all italic text-slate-900 shadow-inner"
                  value={formData.date}
                  onChange={handleInputChange}
                />
              </div>
              <div className="space-y-3">
                <label htmlFor="timeSlot" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">⏰ Preferred Slot</label>
                <select 
                  id="timeSlot"
                  name="timeSlot"
                  className="w-full bg-slate-50 px-8 py-5 rounded-3xl border-2 border-transparent focus:border-gold focus:bg-white outline-none appearance-none transition-all italic text-slate-900 shadow-inner"
                  value={formData.timeSlot}
                  onChange={handleInputChange}
                >
                  <option value="Morning">Morning (10am - 1pm)</option>
                  <option value="Afternoon">Afternoon (1pm - 5pm)</option>
                  <option value="Evening">Evening (5pm - 8pm)</option>
                </select>
              </div>
            </div>

            <button type="submit" className="w-full bg-slate-900 text-white py-6 rounded-3xl font-bold uppercase tracking-[0.3em] text-[10px] hover:bg-gold shadow-2xl transition-all duration-700 active:scale-95">
              Submit Callback Request →
            </button>
          </form>
        </div>
      </div>

      {/* STICKY "BOOK A CALL NOW" BUTTON */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[150]">
         <button 
           onClick={scrollToForm}
           className="bg-gold text-white px-10 py-5 rounded-full font-bold uppercase tracking-[0.3em] text-[10px] shadow-[0_20px_40px_-10px_rgba(197,160,89,0.5)] flex items-center hover:bg-slate-900 transition-all duration-300 animate-bounce active:scale-95"
         >
           <span className="mr-3 text-lg">📞</span> Request Callback Now
         </button>
      </div>
    </div>
  );
};

export default CallRequestPage;
