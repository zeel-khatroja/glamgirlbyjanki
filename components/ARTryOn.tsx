
import React, { useRef, useEffect, useState } from 'react';

const ARTryOn: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [filter, setFilter] = useState<'none' | 'gold' | 'silver' | 'rose'>('none');
  const [error, setError] = useState<string | null>(null);
  const [isCameraStarted, setIsCameraStarted] = useState(false);

  const startCamera = async () => {
    try {
      const s = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: 'user',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        } 
      });
      setStream(s);
      if (videoRef.current) {
        videoRef.current.srcObject = s;
      }
      setIsCameraStarted(true);
      setError(null);
    } catch (err: any) {
      console.error("Camera error:", err);
      setError("Please allow camera access in your browser settings to use the Virtual Mirror.");
      setIsCameraStarted(false);
    }
  };

  useEffect(() => {
    startCamera();
    
    return () => {
      if (stream) {
        stream.getTracks().forEach(t => t.stop());
      }
    };
  }, []);

  const getFilterStyle = () => {
    switch(filter) {
      case 'gold': return 'sepia(0.5) saturate(2.5) hue-rotate(-30deg) brightness(1.1)';
      case 'silver': return 'grayscale(1) brightness(1.2) contrast(1.1)';
      case 'rose': return 'sepia(0.3) saturate(1.8) hue-rotate(300deg) brightness(1.05)';
      default: return 'none';
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-20 text-center animate-fade-up">
      <div className="mb-12">
        <span className="text-gold font-bold tracking-[0.4em] uppercase text-[10px] mb-4 block">Innovation</span>
        <h1 className="text-5xl font-serif italic mb-6">Virtual Luxury Mirror</h1>
        <p className="text-slate-500 max-w-2xl mx-auto italic font-light leading-relaxed">
          Step into our digital atelier. Preview the signature glow of our bespoke treatments in real-time.
        </p>
      </div>

      <div className="relative inline-block w-full max-w-4xl aspect-video rounded-[40px] md:rounded-[80px] overflow-hidden border-[12px] border-white shadow-3xl bg-slate-950 group">
        {!isCameraStarted || error ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-12 bg-slate-900 text-white z-20">
            <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mb-6">
              <svg className="w-10 h-10 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </div>
            <p className="font-serif italic text-xl mb-6 max-w-md">
              {error || "Ready for your virtual transformation?"}
            </p>
            <button 
              onClick={startCamera}
              className="px-10 py-4 bg-gold text-white rounded-full text-[10px] font-bold uppercase tracking-widest hover:scale-105 transition-transform shadow-xl"
            >
              Start Virtual Mirror
            </button>
          </div>
        ) : (
          <>
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              muted
              className="w-full h-full object-cover scale-x-[-1]"
              style={{ filter: getFilterStyle() }}
            />
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-white/10 to-transparent"></div>
            
            {/* Filter Controls */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-4 p-4 bg-white/20 backdrop-blur-2xl rounded-full border border-white/30 transition-all opacity-90 hover:opacity-100 z-30">
              {(['none', 'gold', 'silver', 'rose'] as const).map(f => (
                <button 
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`w-14 h-14 rounded-full border-2 transition-all flex flex-col items-center justify-center ${
                    filter === f ? 'border-gold bg-white/10' : 'border-white/50'
                  }`}
                >
                  <div className={`w-3 h-3 rounded-full mb-1 ${
                    f === 'gold' ? 'bg-gold' : f === 'silver' ? 'bg-slate-300' : f === 'rose' ? 'bg-pink-300' : 'bg-transparent border border-white'
                  }`} />
                  <span className="text-[7px] font-bold text-white uppercase tracking-tighter">
                    {f === 'none' ? 'Live' : f}
                  </span>
                </button>
              ))}
            </div>

            <div className="absolute top-0 left-0 w-full h-[2px] bg-gold/40 shadow-[0_0_15px_rgba(212,175,55,0.6)] animate-[scan_4s_linear_infinite] pointer-events-none"></div>
          </>
        )}
      </div>
      
      <style>{`
        @keyframes scan {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default ARTryOn;
