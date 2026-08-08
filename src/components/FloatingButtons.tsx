import React, { useState, useEffect } from 'react';
import { MessageSquare, ArrowUp, X } from 'lucide-react';
import { getWhatsAppLink } from '../data/contentData';

export const FloatingButtons: React.FC = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showToolTip, setShowToolTip] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 pointer-events-auto">
      
      {/* Floating Tooltip Bubble */}
      {showToolTip && (
        <div className="bg-slate-900 text-white rounded-2xl p-3 shadow-xl border border-slate-700 max-w-xs text-xs space-y-1 relative animate-in fade-in slide-in-from-bottom-2 duration-300">
          <button
            type="button"
            onClick={() => setShowToolTip(false)}
            aria-label="Tutup petunjuk"
            className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-slate-700 hover:bg-slate-600 text-slate-300 flex items-center justify-center text-[10px]"
          >
            <X className="w-3 h-3" />
          </button>
          <div className="flex items-center gap-1.5 font-bold text-green-400">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-ping" />
            Tumbuh Digital Online
          </div>
          <p className="text-slate-300 text-[11px]">
            Sedia menjawab sebarang soalan iklan anda via WhatsApp!
          </p>
        </div>
      )}

      {/* WhatsApp Sticky Trigger */}
      <a
        href={getWhatsAppLink('Halo Tumbuh Digital, saya berminat untuk bertanya tentang sesi konsultasi pengiklanan.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Hubungi kami melalui WhatsApp"
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-green-600 hover:bg-green-500 text-white shadow-xl shadow-green-600/40 hover:scale-110 transition-all focus:outline-none focus:ring-4 focus:ring-green-400/50"
      >
        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 border-2 border-white flex items-center justify-center text-[9px] font-bold text-white">
          1
        </span>
        <MessageSquare className="w-7 h-7 fill-white/20" />
      </a>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Kembali ke atas"
          className="flex items-center justify-center w-10 h-10 rounded-full bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 shadow-md hover:scale-110 transition-all focus:outline-none focus:ring-2 focus:ring-green-600"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

    </div>
  );
};
