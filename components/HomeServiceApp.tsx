
import React, { useState, useEffect } from 'react';
import { storageService } from '../services/storageService';
import { 
  SalonService, Stylist, HomeBooking, User 
} from '../types';
import { INITIAL_SERVICES } from '../constants';
import HomeTracking from './HomeTracking';

const HomeServiceApp: React.FC = () => {
  const [step, setStep] = useState<'browse' | 'stylist' | 'details' | 'tracking'>('browse');
  const [selectedServices, setSelectedServices] = useState<{service: SalonService, qty: number}[]>([]);
  const [selectedStylist, setSelectedStylist] = useState<Stylist | null>(null);
  const [user, setUser] = useState<User | null>(storageService.getCurrentUser());
  const [activeBookingId, setActiveBookingId] = useState<string | null>(null);

  // Apply a 35% premium for elite home services
  const services = storageService.getServices(INITIAL_SERVICES).map(s => ({
    ...s, priceHome: Math.round(s.price * 1.35)
  }));
  
  const stylists = storageService.getStylists();

  const toggleService = (s: SalonService) => {
    const exists = selectedServices.find(item => item.service.id === s.id);
    if (exists) {
      setSelectedServices(selectedServices.filter(item => item.service.id !== s.id));
    } else {
      setSelectedServices([...selectedServices, { service: s, qty: 1 }]);
    }
  };

  const updateQty = (id: string, delta: number) => {
    setSelectedServices(selectedServices.map(item => 
      item.service.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
    ));
  };

  const calculateTotal = () => selectedServices.reduce((acc, curr) => acc + (curr.service.priceHome! * curr.qty), 0);

  const handleBooking = () => {
    if (!user || !selectedStylist) {
        alert("Authentication required. Please identify yourself to proceed.");
        return;
    }

    const newBooking: HomeBooking = {
      id: 'hb' + Date.now(),
      userId: user.id,
      stylistId: selectedStylist.id,
      bookingDate: new Date().toLocaleDateString(),
      bookingTime: '15:30',
      address: user.address,
      landmark: user.landmark,
      status: 'pending',
      totalAmount: calculateTotal() + 35, // Premium concierge fee
      paymentMethod: 'online',
      paymentStatus: 'completed'
    };

    storageService.addHomeBooking(newBooking);
    setActiveBookingId(newBooking.id);
    setStep('tracking');
  };

  const handleMockLogin = () => {
    const mockUser: User = {
      id: 'u' + Date.now(),
      name: 'Elena Gilbert',
      phone: '613-888-9999',
      email: 'elena@private.com',
      address: '2100 Riverside Dr, Ottawa, ON',
      landmark: 'Suite 405, Gold Tower'
    };
    storageService.setCurrentUser(mockUser);
    setUser(mockUser);
  };

  return (
    <div className="min-h-screen bg-slate-50/50 pb-32">
      {/* Concierge Header */}
      <div className="bg-slate-900 px-6 py-20 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-gold/10 rounded-full blur-[100px] -mr-32 -mt-32"></div>
        <div className="max-w-5xl mx-auto relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <span className="text-gold font-bold tracking-[0.5em] uppercase text-[10px] mb-4 block">Private Ateliers</span>
            <h1 className="text-5xl md:text-6xl font-serif italic mb-4">Home Concierge</h1>
            <p className="text-slate-400 text-sm font-light max-w-md">Our elite artists deliver signature transformations to your private residence.</p>
          </div>
          <div>
            {!user ? (
              <button onClick={handleMockLogin} className="bg-gold text-white px-8 py-3 rounded-full font-bold text-[10px] uppercase tracking-widest shadow-lg hover:scale-105 transition-transform">
                Sign In / Guest Access
              </button>
            ) : (
              <div className="bg-white/5 p-4 rounded-2xl backdrop-blur-md border border-white/10 text-right">
                <p className="text-[10px] font-bold text-gold uppercase tracking-widest">Client Authenticated</p>
                <p className="text-lg font-serif italic text-white">{user.name}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 mt-16">
        {step === 'browse' && (
          <div className="animate-fade-up">
            <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
                <h2 className="text-2xl font-serif italic text-slate-800">Choose Your Private Rituals</h2>
                <div className="bg-white px-4 py-2 rounded-full border border-gold/20 shadow-sm flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full bg-gold animate-pulse"></div>
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">35% Home Convenience Premium Included</span>
                </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.map(s => (
                <div 
                  key={s.id} 
                  onClick={() => toggleService(s)}
                  className={`group bg-white p-6 rounded-[35px] flex items-center justify-between cursor-pointer border-2 transition-all duration-500 ${
                    selectedServices.find(item => item.service.id === s.id) ? 'border-gold shadow-xl' : 'border-transparent shadow-sm hover:border-gold/30'
                  }`}
                >
                  <div className="flex items-center space-x-5">
                    <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-inner bg-slate-100">
                      <img src={s.imageUrl} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm leading-tight mb-1">{s.name}</h4>
                      <div className="flex items-center text-[10px] text-slate-400 font-bold uppercase mb-2">
                        <svg className="w-3 h-3 mr-1 text-gold/60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        {s.duration}
                      </div>
                      <div className="flex items-baseline space-x-2">
                        <span className="text-gold font-bold text-lg">${s.priceHome}</span>
                        <span className="text-[8px] text-slate-300 line-through tracking-widest">${s.price} STUDIO</span>
                      </div>
                    </div>
                  </div>
                  
                  {selectedServices.find(item => item.service.id === s.id) && (
                    <div className="flex items-center bg-slate-50 rounded-full p-1" onClick={e => e.stopPropagation()}>
                      <button onClick={() => updateQty(s.id, -1)} className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-xs hover:bg-gold hover:text-white transition-all">-</button>
                      <span className="w-8 text-center font-bold text-xs">{selectedServices.find(item => item.service.id === s.id)?.qty}</span>
                      <button onClick={() => updateQty(s.id, 1)} className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-xs hover:bg-gold hover:text-white transition-all">+</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
            
            <div className="fixed bottom-0 left-0 right-0 p-6 bg-white/90 backdrop-blur-xl border-t border-gold/10 z-50 shadow-[0_-10px_30px_-15px_rgba(0,0,0,0.1)]">
              <div className="max-w-5xl mx-auto flex justify-between items-center">
                <div>
                  <p className="text-[8px] font-bold text-slate-400 uppercase tracking-[0.3em] mb-1">Rituals Selection</p>
                  <p className="text-2xl font-bold text-slate-900">${calculateTotal()}</p>
                </div>
                <button 
                  disabled={selectedServices.length === 0}
                  onClick={() => setStep('stylist')}
                  className="bg-slate-900 text-white px-12 py-4 rounded-full font-bold text-[10px] uppercase tracking-widest disabled:bg-slate-200 shadow-xl hover:bg-gold transition-all"
                >
                  Choose Your Artist
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 'stylist' && (
          <div className="animate-fade-up">
            <button onClick={() => setStep('browse')} className="mb-10 text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] flex items-center hover:text-gold transition-colors">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/></svg> Back to Rituals
            </button>
            <h2 className="text-3xl font-serif mb-10 italic text-slate-800">Select Your Master Stylist</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {stylists.map(st => (
                <div 
                  key={st.id} 
                  onClick={() => st.status === 'active' && setSelectedStylist(st)}
                  className={`group bg-white p-8 rounded-[45px] border-2 transition-all cursor-pointer ${
                    st.status === 'busy' ? 'opacity-50 grayscale pointer-events-none' : 'hover:shadow-2xl'
                  } ${selectedStylist?.id === st.id ? 'border-gold shadow-xl' : 'border-transparent shadow-sm'}`}
                >
                  <div className="flex items-center space-x-6 mb-6">
                    <img src={st.imageUrl} className="w-20 h-20 rounded-full object-cover ring-2 ring-gold/10 group-hover:ring-gold/40 transition-all" />
                    <div>
                      <h4 className="text-xl font-bold text-slate-900 font-serif italic mb-1">{st.name}</h4>
                      <p className="text-gold font-bold text-[9px] uppercase tracking-widest mb-1">{st.rating} ⭐ • {st.experience} Years</p>
                      <span className={`text-[8px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${st.status === 'active' ? 'bg-green-50 text-green-600' : 'bg-slate-100 text-slate-400'}`}>
                        {st.status}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {st.specialization.map(spec => (
                      <span key={spec} className="bg-slate-50 px-3 py-1 rounded-lg text-[8px] font-bold text-slate-500 uppercase tracking-widest border border-slate-100">{spec}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="fixed bottom-0 left-0 right-0 p-6 bg-white/90 backdrop-blur-xl border-t border-gold/10 z-50">
               <div className="max-w-5xl mx-auto">
                <button onClick={() => setStep('details')} disabled={!selectedStylist} className="w-full bg-slate-900 text-white py-5 rounded-full font-bold text-[10px] uppercase tracking-widest hover:bg-gold disabled:bg-slate-200 shadow-xl transition-all">
                    Finalize Private Appointment
                </button>
               </div>
            </div>
          </div>
        )}

        {step === 'details' && user && (
          <div className="animate-fade-up max-w-xl mx-auto">
            <h2 className="text-3xl font-serif mb-10 italic text-slate-800 text-center">Checkout</h2>
            <div className="bg-white p-10 rounded-[50px] shadow-2xl border border-slate-50 space-y-8">
              <div className="flex justify-between items-center pb-6 border-b border-slate-50">
                <div>
                  <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mb-1">Designated Stylist</p>
                  <p className="text-xl font-serif italic text-slate-900">{selectedStylist?.name}</p>
                </div>
                <div className="text-right">
                  <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mb-1">Client Profile</p>
                  <p className="text-xl font-serif italic text-slate-900">{user.name}</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <label className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">At-Home Destination</label>
                <input 
                  className="w-full bg-slate-50 px-6 py-4 rounded-2xl outline-none focus:ring-1 focus:ring-gold text-sm italic"
                  value={user.address}
                  onChange={(e) => setUser({...user, address: e.target.value})}
                />
                <input 
                  placeholder="Gate Code / Apartment Instructions"
                  className="w-full bg-slate-50 px-6 py-4 rounded-2xl outline-none focus:ring-1 focus:ring-gold text-sm italic"
                  value={user.landmark}
                  onChange={(e) => setUser({...user, landmark: e.target.value})}
                />
              </div>

              <div className="pt-8 border-t border-slate-50 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Rituals Total</span>
                  <span className="font-bold text-slate-900 text-lg">${calculateTotal()}</span>
                </div>
                <div className="flex justify-between items-center pb-6">
                  <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Elite Concierge Fee</span>
                  <span className="font-bold text-gold text-lg">$35.00</span>
                </div>
                <button onClick={handleBooking} className="w-full bg-slate-900 text-white py-5 rounded-full font-bold text-[10px] uppercase tracking-widest shadow-xl hover:bg-gold transition-all duration-500">
                  Confirm Home Booking — ${calculateTotal() + 35}
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 'tracking' && activeBookingId && (
          <HomeTracking bookingId={activeBookingId} onBack={() => {
              setActiveBookingId(null);
              setStep('browse');
          }} />
        )}
      </div>
    </div>
  );
};

export default HomeServiceApp;
