
import React, { useState, useEffect } from 'react';
import { storageService } from '../services/storageService';
import { HomeBooking, Stylist, TrackingInfo } from '../types';

const HomeTracking: React.FC<{ bookingId: string; onBack: () => void }> = ({ bookingId, onBack }) => {
  const [booking, setBooking] = useState<HomeBooking | null>(null);
  const [stylist, setStylist] = useState<Stylist | null>(null);
  const [tracking, setTracking] = useState<TrackingInfo | null>(null);
  const [timer, setTimer] = useState(12); // Mock ETA

  useEffect(() => {
    const allBookings = storageService.getHomeBookings();
    const current = allBookings.find(b => b.id === bookingId);
    if (current) {
      setBooking(current);
      const allStylists = storageService.getStylists();
      const s = allStylists.find(st => st.id === current.stylistId) || null;
      setStylist(s);
      
      // Update status to in-transit for demo
      storageService.updateHomeBookingStatus(bookingId, 'in-transit');
    }
  }, [bookingId]);

  useEffect(() => {
    if (!booking) return;

    const interval = setInterval(() => {
      setTimer(t => Math.max(0, t - 1));
      
      const newTrack: TrackingInfo = {
        id: 'tr' + Date.now(),
        bookingId: bookingId,
        stylistLat: 45.4215 + (Math.random() - 0.5) * 0.01,
        stylistLng: -75.6972 + (Math.random() - 0.5) * 0.01,
        updatedAt: new Date().toISOString()
      };
      
      storageService.updateTracking(newTrack);
      setTracking(newTrack);
    }, 5000);

    return () => clearInterval(interval);
  }, [booking]);

  if (!booking || !stylist) return <div className="p-12 text-center text-slate-400 italic">Finding your concierge details...</div>;

  return (
    <div className="animate-fade-up max-w-2xl mx-auto">
      <div className="bg-slate-900 rounded-[60px] p-12 text-white shadow-3xl mb-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8">
          <div className="w-24 h-24 bg-gold/20 rounded-full flex items-center justify-center animate-pulse">
            <span className="text-gold text-4xl font-bold">{timer}</span>
            <span className="text-gold text-[10px] absolute mt-12 font-bold">MIN</span>
          </div>
        </div>
        
        <span className="text-gold text-[10px] font-bold tracking-[0.3em] uppercase mb-4 block">Artist En Route</span>
        <h2 className="text-4xl font-serif italic mb-8">{stylist.name} is on the way</h2>
        
        <div className="space-y-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-gold">
              <img src={stylist.imageUrl} className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-sm font-bold">{stylist.name}</p>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest">Master Artist</p>
            </div>
            <a href={`tel:${stylist.phone}`} className="ml-auto w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-gold transition-all">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.15 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
            </a>
          </div>
        </div>
      </div>

      {/* Simulated Map / Route View */}
      <div className="bg-white p-2 rounded-[50px] shadow-2xl mb-12 h-80 relative overflow-hidden border-8 border-white">
        <div className="absolute inset-0 bg-slate-100 flex items-center justify-center">
          <div className="absolute top-1/2 left-1/4 w-4 h-4 bg-gold rounded-full shadow-[0_0_20px_rgba(212,175,55,1)] animate-bounce"></div>
          <div className="absolute bottom-1/3 right-1/4 w-4 h-4 bg-slate-900 rounded-full shadow-lg"></div>
          <svg className="w-full h-full opacity-10" viewBox="0 0 100 100"><path d="M0,50 Q25,25 50,50 T100,50" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
          <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest absolute bottom-8">Real-time GPS Tracking Active</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 flex justify-between items-center">
          <span className="text-xs font-bold text-slate-400 tracking-widest uppercase">Destination</span>
          <span className="text-xs font-bold text-slate-900">{booking.address}</span>
        </div>
        <button onClick={onBack} className="w-full py-4 text-xs font-bold text-slate-400 uppercase tracking-[0.2em] hover:text-gold transition-all">CLOSE TRACKING</button>
      </div>
    </div>
  );
};

export default HomeTracking;
