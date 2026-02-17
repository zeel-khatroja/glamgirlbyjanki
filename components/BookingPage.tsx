
import React, { useState, useEffect } from 'react';
import { storageService } from '../services/storageService';
import { Booking, ServiceCategory } from '../types';
import { INITIAL_SERVICES } from '../constants';
import { getBookingConfirmationMessage } from '../services/geminiService';

interface BookingPageProps {
  initialServiceId?: string;
  onSuccess: () => void;
}

const BookingPage: React.FC<BookingPageProps> = ({ initialServiceId, onSuccess }) => {
  const [bookingType, setBookingType] = useState<'salon' | 'home'>('salon');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [personalNote, setPersonalNote] = useState('');
  const [lastBookingId, setLastBookingId] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    area: 'Downtown',
    services: [] as string[],
    date: '',
    time: 'Morning',
    notes: ''
  });

  const areas = ['Downtown', 'Nepean', 'Kanata', 'Barrhaven', 'Orleans', 'Gloucester', 'Other'];
  const timeSlots = ['Morning (10am-1pm)', 'Afternoon (1pm-5pm)', 'Evening (5pm-8pm)'];
  
  const calculateTotal = () => {
    return formData.services.reduce((total, serviceName) => {
      const service = INITIAL_SERVICES.find(s => s.name === serviceName);
      const basePrice = service ? service.price : 0;
      // 35% Home Convenience Premium
      const finalPrice = bookingType === 'home' ? Math.round(basePrice * 1.35) : basePrice;
      return total + finalPrice;
    }, 0);
  };

  useEffect(() => {
    if (initialServiceId) {
      const service = INITIAL_SERVICES.find(s => s.id === initialServiceId);
      if (service) {
        setFormData(prev => ({ ...prev, services: [service.name] }));
      }
    }
  }, [initialServiceId]);

  const handleServiceToggle = (serviceName: string) => {
    setFormData(prev => {
      const services = prev.services.includes(serviceName)
        ? prev.services.filter(s => s !== serviceName)
        : [...prev.services, serviceName];
      return { ...prev, services };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.services.length === 0) {
      alert("Please select at least one ritual.");
      return;
    }

    setIsSubmitting(true);
    
    const bookingId = Math.floor(100 + Math.random() * 900).toString();
    setLastBookingId(bookingId);

    const note = await getBookingConfirmationMessage(formData.name, formData.services[0]);
    setPersonalNote(note || '');

    const newBooking: Booking = {
      id: bookingId,
      type: bookingType,
      clientName: formData.name,
      phone: formData.phone,
      email: formData.email,
      address: bookingType === 'home' ? formData.address : undefined,
      area: bookingType === 'home' ? formData.area : undefined,
      services: formData.services,
      totalAmount: calculateTotal(),
      date: formData.date,
      time: formData.time,
      instructions: formData.notes,
      status: 'pending',
      statusHistory: [{
        status: 'pending',
        timestamp: new Date().toISOString(),
        note: 'Reservation request initiated.'
      }],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    storageService.addBooking(newBooking);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsComplete(true);
    }, 2000);
  };

  const groupedServices = INITIAL_SERVICES.reduce((acc, service) => {
    if (!acc[service.category]) {
      acc[service.category] = [];
    }
    acc[service.category].push(service);
    return acc;
  }, {} as Record<ServiceCategory, typeof INITIAL_SERVICES>);

  if (isComplete) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-32 text-center animate-fade-up">
        <div className="w-24 h-24 bg-gold/10 text-gold rounded-full flex items-center justify-center mx-auto mb-10 border border-gold/20 shadow-xl animate-logo">
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M5 13l4 4L19 7" /></svg>
        </div>
        <h2 className="text-4xl md:text-5xl font-serif italic font-bold text-slate-900 mb-6 leading-none">Ceremony Booked</h2>
        <div className="bg-white p-10 rounded-[60px] shadow-3xl border-l-[8px] border-gold italic text-slate-800 mb-12 leading-relaxed text-left relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 text-[9px] font-bold text-gold/20 uppercase tracking-[0.3em]">Reference: #{lastBookingId}</div>
          <p className="text-xl md:text-2xl font-serif mb-6 pr-10">"{personalNote}"</p>
          <p className="not-italic font-bold text-slate-900 tracking-[0.2em] uppercase text-[9px]">Janki Khatroja</p>
        </div>
        <p className="text-slate-500 mb-12 text-lg italic font-light max-w-xl mx-auto">
          Reservation Value: <span className="text-gold font-bold">${calculateTotal()}</span>. Janki will contact you shortly.
        </p>
        <button onClick={onSuccess} className="bg-obsidian text-white px-12 py-5 rounded-full font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-gold transition-all duration-700 shadow-xl">Return to Studio Home</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream pb-32">
      <div className="max-w-7xl mx-auto px-6 pt-24 pb-16 text-center animate-fade-up">
        <span className="text-gold font-bold tracking-[0.5em] uppercase text-[9px] mb-6 block">Bespoke Appointments</span>
        <h1 className="text-4xl md:text-6xl font-serif italic font-bold text-slate-900 mb-8 tracking-tighter leading-none">Reserve Your Ritual</h1>
        
        <div className="flex bg-slate-100 p-1.5 rounded-full w-fit mx-auto shadow-inner mb-20 border border-gold/10">
          <button onClick={() => setBookingType('salon')} className={`px-10 py-4 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-700 ${bookingType === 'salon' ? 'bg-white text-slate-900 shadow-lg scale-105 z-10' : 'text-slate-400'}`}>💇 Salon Services</button>
          <button onClick={() => setBookingType('home')} className={`px-10 py-4 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-700 ${bookingType === 'home' ? 'bg-white text-slate-900 shadow-lg scale-105 z-10' : 'text-slate-400'}`}>🏠 Home Services</button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <form onSubmit={handleSubmit} className="bg-white p-10 md:p-16 rounded-[80px] shadow-3xl border border-gold/10 grid grid-cols-1 lg:grid-cols-2 gap-16 animate-fade-up">
          <div className="space-y-10">
            <h3 className="text-2xl font-serif italic mb-2">Client Identity</h3>
            <div className="space-y-8">
              <div className="space-y-3">
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block pl-1">📝 Legal Full Name</label>
                <input required className="w-full bg-slate-50 px-8 py-5 rounded-2xl border-2 border-transparent focus:border-gold outline-none transition-all italic text-slate-900 text-base shadow-inner" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="space-y-3">
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block pl-1">📞 Direct Contact</label>
                <input required type="tel" className="w-full bg-slate-50 px-8 py-5 rounded-2xl border-2 border-transparent focus:border-gold outline-none transition-all italic text-slate-900 text-base shadow-inner" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
              </div>
              {bookingType === 'home' && (
                <div className="space-y-8 animate-fade-up">
                  <div className="space-y-3">
                    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block pl-1">🏠 Home Address</label>
                    <textarea required className="w-full bg-slate-50 px-8 py-5 rounded-2xl border-2 border-transparent focus:border-gold outline-none transition-all h-28 resize-none italic text-slate-900 text-base shadow-inner" value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} />
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-10">
            <h3 className="text-2xl font-serif italic mb-2">Ritual Selection</h3>
            <div className="space-y-10">
              <div className="space-y-8 max-h-[450px] overflow-y-auto pr-3 custom-scrollbar">
                {Object.entries(groupedServices).map(([category, items]) => (
                  <div key={category} className="space-y-3">
                    <h4 className="text-[10px] font-bold text-gold uppercase tracking-[0.2em] border-b border-gold/10 pb-1.5">{category}</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {items.map(s => (
                        <button 
                          key={s.id} 
                          type="button" 
                          onClick={() => handleServiceToggle(s.name)} 
                          className={`px-4 py-3.5 rounded-xl text-[9px] font-bold uppercase tracking-widest border-2 transition-all flex justify-between items-center ${
                            formData.services.includes(s.name) 
                              ? 'bg-gold/10 border-gold text-slate-900 shadow-md' 
                              : 'bg-slate-50 border-transparent text-slate-400 hover:border-gold/30'
                          }`}
                        >
                          <span className="text-left leading-tight pr-2">{s.name}</span>
                          <span className="opacity-40">${bookingType === 'home' ? Math.round(s.price * 1.35) : s.price}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block pl-1">📅 Desired Date</label>
                  <input required type="date" className="w-full bg-slate-50 px-8 py-5 rounded-2xl border-2 border-transparent focus:border-gold outline-none transition-all italic text-slate-900 text-base shadow-inner" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
                </div>
                <div className="space-y-3">
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block pl-1">⏰ Time Window</label>
                  <select className="w-full bg-slate-50 px-8 py-5 rounded-2xl border-2 border-transparent focus:border-gold outline-none italic text-slate-900 text-base shadow-inner appearance-none" value={formData.time} onChange={(e) => setFormData({...formData, time: e.target.value})}>
                    {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>

              <div className="bg-obsidian/5 p-8 rounded-[35px] border border-gold/10">
                 <div className="flex justify-between items-center mb-3">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Total Valuation</span>
                    <span className="text-xl font-serif italic font-bold text-slate-900">${calculateTotal()}</span>
                 </div>
                 <p className="text-[8px] text-slate-400 font-bold uppercase tracking-widest">
                    {bookingType === 'home' ? 'Includes 35% Premium' : 'Studio Base Rate'}
                 </p>
              </div>

              <button type="submit" disabled={isSubmitting} className="w-full bg-slate-900 text-white py-6 rounded-2xl font-bold uppercase tracking-[0.3em] text-[10px] hover:bg-gold shadow-2xl transition-all duration-700">
                {isSubmitting ? 'Transmitting...' : `Confirm Reservation →`}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingPage;
