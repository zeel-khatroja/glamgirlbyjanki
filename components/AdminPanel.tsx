
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { storageService } from '../services/storageService';
import { Booking, AppointmentStatus } from '../types';

const AdminPanel: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [otpInput, setOtpInput] = useState('');
  const [otpError, setOtpError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (selectedBooking) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedBooking]);

  const loadData = useCallback(() => {
    const data = storageService.getBookings().sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    setBookings(data);
    if (selectedBooking) {
      const updated = data.find(b => b.id === selectedBooking.id);
      if (updated) setSelectedBooking(updated);
    }
  }, [selectedBooking]);

  useEffect(() => {
    if (isAuthenticated) {
      loadData();
      const interval = setInterval(loadData, 5000); 
      return () => clearInterval(interval);
    }
  }, [isAuthenticated, loadData]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const pass = password.trim().toLowerCase();
    if (pass === 'janki123' || pass === 'admin123') {
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('Incorrect Key. Access Denied.');
    }
  };

  const handleConfirm = (id: string) => {
    const otp = storageService.confirmBooking(id);
    if (otp) {
      loadData();
    }
  };

  const handleVerifyOtp = (id: string) => {
    setOtpError('');
    const success = storageService.verifyOtpAndComplete(id, otpInput);
    if (success) {
      setOtpInput('');
      loadData();
    } else {
      setOtpError('Incorrect OTP. Verification failed.');
    }
  };

  const exportData = (type: 'salon' | 'home') => {
    const filtered = bookings.filter(b => b.type === type);
    let csvContent = "data:text/csv;charset=utf-8,";
    
    if (type === 'salon') {
      csvContent += "ID,Customer,Phone,Services,Amount,Date,Time,Status,Created\n";
      filtered.forEach(b => {
        csvContent += `"${b.id}","${b.clientName}","${b.phone}","${b.services.join('|')}","$${b.totalAmount}","${b.date}","${b.time}","${b.status}","${b.createdAt}"\n`;
      });
    } else {
      csvContent += "ID,Customer,Phone,Area,Address,Services,Amount,Date,Time,Status,Created\n";
      filtered.forEach(b => {
        csvContent += `"${b.id}","${b.clientName}","${b.phone}","${b.area}","${b.address?.replace(/"/g, '""')}","${b.services.join('|')}","$${b.totalAmount}","${b.date}","${b.time}","${b.status}","${b.createdAt}"\n`;
      });
    }

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `GLF_${type.toUpperCase()}_EXCEL_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const financialStats = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    const todayBookings = bookings.filter(b => b.createdAt.startsWith(today));
    const totalRevenue = bookings.reduce((sum, b) => sum + b.totalAmount, 0);
    const todayRevenue = todayBookings.reduce((sum, b) => sum + b.totalAmount, 0);
    
    return {
      totalRevenue,
      todayRevenue,
      todayCount: todayBookings.length,
      pendingCount: bookings.filter(b => b.status === 'pending').length,
      confirmedCount: bookings.filter(b => b.status === 'confirmed').length,
      completedCount: bookings.filter(b => b.status === 'completed').length,
    };
  }, [bookings]);

  const filteredBookings = useMemo(() => {
    return bookings.filter(b => {
      const matchesSearch = b.clientName.toLowerCase().includes(searchTerm.toLowerCase()) || b.phone.includes(searchTerm) || b.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'All' || b.status === statusFilter;
      const matchesType = typeFilter === 'All' || b.type === typeFilter;
      return matchesSearch && matchesStatus && matchesType;
    });
  }, [bookings, searchTerm, statusFilter, typeFilter]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream px-6">
        <form onSubmit={handleLogin} className="bg-white p-8 md:p-20 rounded-[50px] md:rounded-[80px] shadow-3xl border border-gold/10 w-full max-w-lg animate-fade-up">
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-serif italic text-slate-900 mb-2">Office Portal</h2>
            <p className="text-gold text-[10px] font-bold uppercase tracking-[0.4em]">Proprietary Access Only</p>
          </div>
          <input 
            type="password" 
            placeholder="Administrative Token" 
            className="w-full bg-slate-50 px-8 py-5 md:py-6 rounded-3xl border-2 border-transparent focus:border-gold outline-none text-center text-lg md:text-xl mb-6 shadow-inner"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {loginError && <p className="text-rose-500 text-[10px] font-bold uppercase text-center mb-8">{loginError}</p>}
          <button type="submit" className="w-full bg-slate-900 text-white py-5 md:py-6 rounded-3xl font-bold uppercase tracking-widest text-xs hover:bg-gold transition-all duration-700 shadow-2xl">
            Unlock Ledger
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="bg-[#fcfbf9] min-h-screen pb-40 overflow-x-hidden">
      <header className="bg-white border-b border-gold/10 py-10 md:py-16 px-4 md:px-24 mb-12">
        <div className="max-w-[1800px] mx-auto flex flex-col lg:flex-row justify-between items-center gap-8 md:gap-10">
          <div className="text-center lg:text-left">
            <h1 className="text-3xl md:text-4xl font-serif italic font-bold text-slate-900 leading-none">Management Studio</h1>
            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.4em] mt-3">Daily Operations & Financial Tracker</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            <button onClick={() => exportData('salon')} className="bg-white border-2 border-gold/20 text-gold px-6 py-2.5 md:px-8 md:py-3 rounded-full text-[9px] md:text-[10px] font-bold uppercase tracking-widest hover:bg-gold hover:text-white transition-all">Export Salon</button>
            <button onClick={() => exportData('home')} className="bg-white border-2 border-gold/20 text-gold px-6 py-2.5 md:px-8 md:py-3 rounded-full text-[9px] md:text-[10px] font-bold uppercase tracking-widest hover:bg-gold hover:text-white transition-all">Export Home</button>
            <button onClick={() => setIsAuthenticated(false)} className="bg-slate-900 text-white px-8 py-2.5 md:px-10 md:py-3 rounded-full text-[9px] md:text-[10px] font-bold uppercase tracking-widest hover:bg-gold transition-all shadow-xl">Exit Portal</button>
          </div>
        </div>
      </header>

      <div className="max-w-[1800px] mx-auto px-4 md:px-24">
        
        {/* COUNTERS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-16">
          {[
            { label: "Today's Revenue", val: `$${financialStats.todayRevenue}`, sub: `${financialStats.todayCount} New Requests`, color: "text-emerald-600", bg: "bg-white" },
            { label: "Historical Volume", val: `$${financialStats.totalRevenue}`, sub: "Cumulative Data", color: "text-slate-900", bg: "bg-white" },
            { label: "Awaiting Action", val: financialStats.pendingCount, sub: "Pending Confirmation", color: "text-amber-600", bg: "bg-amber-50" },
            { label: "In Progress", val: financialStats.confirmedCount, sub: "OTP Issued", color: "text-blue-600", bg: "bg-blue-50" }
          ].map((stat, i) => (
            <div key={i} className={`${stat.bg} p-8 md:p-10 rounded-[40px] md:rounded-[50px] shadow-sm border border-gold/5 group hover:border-gold/20 transition-all`}>
               <p className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">{stat.label}</p>
               <h4 className={`text-3xl md:text-4xl font-serif italic font-bold ${stat.color}`}>{stat.val}</h4>
               <p className="text-[8px] md:text-[9px] text-slate-300 font-bold uppercase mt-2">{stat.sub}</p>
            </div>
          ))}
        </div>

        {/* CONTROLS */}
        <div className="bg-white p-6 md:p-8 rounded-[35px] md:rounded-[45px] shadow-sm border border-gold/5 mb-10 flex flex-col md:flex-row flex-wrap gap-4 md:gap-6 items-center">
          <div className="flex-grow relative w-full md:w-auto">
            <span className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300">🔍</span>
            <input 
              placeholder="Search by ID, Customer..." 
              className="w-full bg-slate-50 px-14 py-4 md:py-5 rounded-3xl outline-none italic text-sm border-2 border-transparent focus:border-gold shadow-inner"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select className="w-full md:w-auto bg-slate-50 px-8 py-4 md:py-5 rounded-3xl text-[9px] md:text-[10px] font-bold uppercase tracking-widest outline-none border-2 border-transparent focus:border-gold shadow-inner appearance-none" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
             <option value="All">All Types</option>
             <option value="salon">Salon Service</option>
             <option value="home">Home Service</option>
          </select>
          <select className="w-full md:w-auto bg-slate-50 px-8 py-4 md:py-5 rounded-3xl text-[9px] md:text-[10px] font-bold uppercase tracking-widest outline-none border-2 border-transparent focus:border-gold shadow-inner appearance-none" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
             <option value="All">All Statuses</option>
             <option value="pending">Pending</option>
             <option value="confirmed">Confirmed</option>
             <option value="completed">Completed</option>
          </select>
        </div>

        {/* MASTER TABLE */}
        <div className="bg-white rounded-[40px] md:rounded-[60px] shadow-3xl border border-gold/10 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1000px]">
              <thead>
                <tr className="bg-slate-900 text-white/30 text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em]">
                  <th className="px-8 md:px-12 py-8 md:py-10">ID</th>
                  <th className="px-8 md:px-12 py-8 md:py-10">Type</th>
                  <th className="px-8 md:px-12 py-8 md:py-10">Customer</th>
                  <th className="px-8 md:px-12 py-8 md:py-10">Schedule</th>
                  <th className="px-8 md:px-12 py-8 md:py-10">Amount</th>
                  <th className="px-8 md:px-12 py-8 md:py-10">Status</th>
                  <th className="px-8 md:px-12 py-8 md:py-10 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredBookings.map((b) => (
                  <tr key={b.id} className="group hover:bg-gold/[0.02] cursor-pointer transition-all" onClick={() => setSelectedBooking(b)}>
                    <td className="px-8 md:px-12 py-6 md:py-8 text-slate-300 font-bold text-xs tracking-widest">#{b.id}</td>
                    <td className="px-8 md:px-12 py-6 md:py-8">
                      <span className={`px-3 py-1 rounded-full text-[8px] font-bold uppercase tracking-widest ${b.type === 'home' ? 'bg-amber-100 text-amber-600' : 'bg-blue-100 text-blue-600'}`}>
                        {b.type === 'home' ? '🏠' : '💇'}
                      </span>
                    </td>
                    <td className="px-8 md:px-12 py-6 md:py-8">
                      <div className="font-bold text-slate-900">{b.clientName}</div>
                      <div className="text-[10px] text-gold font-bold tracking-[0.2em]">{b.phone}</div>
                    </td>
                    <td className="px-8 md:px-12 py-6 md:py-8">
                      <div className="text-[10px] font-bold text-slate-900 uppercase">{b.date}</div>
                      <div className="text-[9px] text-slate-400 font-bold mt-1 uppercase">{b.time}</div>
                    </td>
                    <td className="px-8 md:px-12 py-6 md:py-8 font-bold text-slate-900">${b.totalAmount}</td>
                    <td className="px-8 md:px-12 py-6 md:py-8">
                      <span className={`px-4 py-1.5 rounded-full text-[8px] font-bold uppercase tracking-widest ${
                        b.status === 'pending' ? 'bg-amber-100 text-amber-600' :
                        b.status === 'confirmed' ? 'bg-blue-600 text-white shadow-lg' :
                        'bg-emerald-600 text-white shadow-lg'
                      }`}>
                        {b.status}
                      </span>
                    </td>
                    <td className="px-8 md:px-12 py-6 md:py-8 text-right">
                       <button className="w-10 h-10 md:w-12 md:h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-300 group-hover:bg-gold group-hover:text-white transition-all">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                       </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* DETAIL MODAL - FIXED SCROLLING & NAVIGATION */}
      {selectedBooking && (
        <div 
          className="fixed inset-0 z-[300] flex items-center justify-center p-4 md:p-10 bg-slate-950/95 backdrop-blur-3xl animate-fade-up"
          onClick={() => setSelectedBooking(null)}
        >
          <div 
            className="bg-white w-full max-w-7xl rounded-[50px] md:rounded-[80px] overflow-hidden flex flex-col lg:flex-row shadow-3xl h-full max-h-[90vh] border border-white/20 relative animate-reveal-modal"
            onClick={e => e.stopPropagation()}
          >
            {/* Close Icon (Top Right) */}
            <button 
              onClick={() => setSelectedBooking(null)}
              className="absolute top-8 right-8 z-[310] w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-900 hover:text-white transition-all shadow-lg active:scale-95"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6" /></svg>
            </button>
            
            {/* Left Column: Client Summary - Independent Scroll */}
            <div className="lg:w-2/5 bg-slate-950 p-10 md:p-16 text-white overflow-y-auto border-b lg:border-b-0 lg:border-r border-white/5 flex flex-col scrollbar-thin">
               <div className="flex items-center gap-6 mb-12 pb-12 border-b border-white/5 shrink-0">
                  <div className="w-20 h-20 md:w-24 md:h-24 bg-gold/10 rounded-full flex items-center justify-center text-gold font-bold text-4xl font-serif border border-gold/20">
                    {selectedBooking.clientName[0]}
                  </div>
                  <div>
                    <h3 className="text-3xl md:text-4xl font-serif italic mb-2 leading-none">{selectedBooking.clientName}</h3>
                    <p className="text-gold font-bold text-[10px] md:text-xs tracking-[0.4em] uppercase">{selectedBooking.phone}</p>
                  </div>
               </div>

               <div className="space-y-12 flex-grow">
                  <div className="grid grid-cols-2 gap-10">
                     <div>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-3">Reference Token</p>
                        <p className="text-xl font-mono text-white/90">#{selectedBooking.id}</p>
                     </div>
                     <div>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-3">Ritual Value</p>
                        <p className="text-2xl font-serif italic text-emerald-400 font-bold">${selectedBooking.totalAmount}</p>
                     </div>
                  </div>

                  <div className="bg-white/5 p-10 rounded-3xl border border-white/5">
                     <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-6">Ceremony Schedule</p>
                     <div className="space-y-5">
                        <div className="flex justify-between text-sm">
                           <span className="text-white/40 italic">Booking Date</span>
                           <span className="font-bold text-white/90">{selectedBooking.date}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                           <span className="text-white/40 italic">Time Window</span>
                           <span className="font-bold uppercase text-white/90">{selectedBooking.time}</span>
                        </div>
                     </div>
                  </div>

                  {selectedBooking.type === 'home' && (
                     <div className="bg-gold/5 p-10 rounded-3xl border border-gold/10">
                        <p className="text-[10px] text-gold font-bold uppercase tracking-widest mb-4">Nomadic Destination</p>
                        <p className="text-base italic leading-relaxed text-slate-300 mb-6">{selectedBooking.address}</p>
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-gold animate-pulse"></span>
                            <span className="text-[11px] text-gold font-bold uppercase tracking-widest">Area: {selectedBooking.area}</span>
                        </div>
                     </div>
                  )}
               </div>
               
               {/* BACK TO DASHBOARD - ENSURED WORKING */}
               <button 
                  onClick={() => setSelectedBooking(null)} 
                  className="mt-16 w-full py-6 rounded-2xl bg-white/5 border border-white/10 text-white/40 uppercase text-[10px] font-black tracking-[0.5em] hover:text-white hover:bg-gold hover:border-gold transition-all duration-700 shrink-0"
               >
                  ← Return to Studio
               </button>
            </div>

            {/* Right Column: Master Actions - Independent Scroll */}
            <div className="lg:w-3/5 p-10 md:p-20 overflow-y-auto bg-white flex flex-col scrollbar-thin">
               <div className="space-y-16">
                  {/* Status Interaction Hub */}
                  <div className="flex flex-col justify-center gap-12">
                     {selectedBooking.status === 'pending' && (
                        <div className="bg-amber-50 p-12 md:p-16 rounded-[60px] border border-amber-100 text-center shadow-xl animate-fade-up">
                           <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-8">
                             <svg className="w-10 h-10 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                           </div>
                           <h4 className="text-3xl font-serif italic text-amber-900 mb-6">Awaiting Confirmation</h4>
                           <p className="text-base text-amber-700/70 mb-10 max-w-sm mx-auto italic leading-relaxed">
                             Confirm this appointment to generate a unique 6-digit security token for Janki's records.
                           </p>
                           <button 
                              onClick={() => handleConfirm(selectedBooking.id)} 
                              className="bg-slate-900 text-white px-12 py-5 rounded-2xl font-bold uppercase text-[11px] tracking-widest hover:bg-gold shadow-2xl transition-all scale-105 active:scale-95"
                           >
                              Authenticate Appointment
                           </button>
                        </div>
                     )}

                     {selectedBooking.status === 'confirmed' && (
                        <div className="bg-blue-50/50 p-12 md:p-16 rounded-[60px] border-2 border-blue-100 shadow-xl animate-fade-up">
                           <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-10 text-center md:text-left">
                              <div>
                                 <h4 className="text-[11px] font-bold text-blue-800 uppercase tracking-[0.3em] mb-2">Final Verification</h4>
                                 <p className="text-base text-blue-600/70 italic leading-relaxed">Validate the ritual completion with the client's private token.</p>
                              </div>
                              <div className="bg-white px-10 py-6 rounded-3xl border border-blue-100 shadow-lg">
                                 <p className="text-[9px] text-blue-400 font-bold uppercase mb-2 tracking-widest">Active OTP Code</p>
                                 <span className="text-4xl font-mono font-bold text-blue-800 tracking-[0.3em]">{selectedBooking.otp}</span>
                              </div>
                           </div>
                           
                           <div className="space-y-8">
                              <div className="flex flex-col sm:flex-row gap-5">
                                 <input 
                                   maxLength={6}
                                   placeholder="••••••"
                                   className={`flex-grow bg-white border-2 px-8 py-6 rounded-2xl font-mono text-4xl tracking-[0.4em] text-center outline-none focus:border-blue-500 transition-all ${otpError ? 'border-rose-300 text-rose-500' : 'border-blue-100 text-slate-900'}`}
                                   value={otpInput}
                                   onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ''))}
                                 />
                                 <button 
                                   onClick={() => handleVerifyOtp(selectedBooking.id)}
                                   className="bg-blue-600 text-white px-10 py-6 rounded-2xl font-bold uppercase text-[11px] tracking-widest hover:bg-slate-900 shadow-2xl transition-all active:scale-95"
                                 >
                                   Complete Ritual
                                 </button>
                              </div>
                              {otpError && <p className="text-rose-500 text-[11px] font-bold uppercase text-center tracking-widest animate-pulse">{otpError}</p>}
                           </div>
                        </div>
                     )}

                     {selectedBooking.status === 'completed' && (
                        <div className="bg-emerald-50 p-12 md:p-20 rounded-[70px] border-2 border-emerald-100 flex flex-col md:flex-row items-center gap-12 text-center md:text-left shadow-xl animate-fade-up">
                           <div className="w-24 h-24 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-[0_20px_40px_-10px_rgba(5,150,105,0.4)] border-4 border-white shrink-0">
                              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                           </div>
                           <div>
                              <h4 className="text-4xl font-serif italic text-emerald-900 mb-3 leading-tight">Ritual Successfully Fulfilled</h4>
                              <p className="text-base text-emerald-600 font-medium italic opacity-80">
                                Authenticated on {new Date(selectedBooking.completedAt || '').toLocaleString('en-US', { dateStyle: 'long', timeStyle: 'short' })}
                              </p>
                           </div>
                        </div>
                     )}
                  </div>

                  {/* Comprehensive Data Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-16 pt-16 border-t border-slate-100">
                     <div className="space-y-8">
                        <div className="flex items-center gap-4">
                            <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">01</span>
                            <h4 className="text-[11px] font-bold text-slate-900 uppercase tracking-[0.3em]">Requested Collections</h4>
                        </div>
                        <div className="flex flex-wrap gap-3">
                           {selectedBooking.services.map(s => (
                              <span key={s} className="px-6 py-4 bg-slate-50 rounded-2xl font-bold text-slate-900 border border-slate-100 italic text-sm shadow-sm hover:border-gold transition-colors">{s}</span>
                           ))}
                        </div>
                     </div>
                     <div className="space-y-8">
                        <div className="flex items-center gap-4">
                            <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">02</span>
                            <h4 className="text-[11px] font-bold text-slate-900 uppercase tracking-[0.3em]">Bespoke Directives</h4>
                        </div>
                        <p className="bg-slate-50 p-8 rounded-[40px] italic text-slate-600 leading-relaxed text-base shadow-inner border border-slate-100 min-h-[120px]">
                           {selectedBooking.instructions ? `"${selectedBooking.instructions}"` : "No specific directives provided by client."}
                        </p>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes reveal-modal {
          from { opacity: 0; transform: scale(0.97) translateY(40px); filter: blur(20px); }
          to { opacity: 1; transform: scale(1) translateY(0); filter: blur(0); }
        }
        .animate-reveal-modal {
          animation: reveal-modal 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .scrollbar-thin::-webkit-scrollbar {
          width: 4px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: #c5a05933;
          border-radius: 10px;
        }
        .scrollbar-thin:hover::-webkit-scrollbar-thumb {
          background: #c5a05966;
        }
      `}</style>
    </div>
  );
};

export default AdminPanel;
