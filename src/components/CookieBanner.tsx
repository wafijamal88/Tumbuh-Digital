import React, { useState, useEffect } from 'react';
import { ShieldAlert, X } from 'lucide-react';

export const CookieBanner: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isAccepted = localStorage.getItem('tumbuh_cookie_consent');
    if (!isAccepted) {
      setVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('tumbuh_cookie_consent', 'true');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 p-4 bg-slate-900/95 backdrop-blur-md text-white border-t border-slate-800 shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="max-w-[1200px] mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        
        <div className="flex items-center gap-3">
          <ShieldAlert className="w-5 h-5 text-green-400 shrink-0" />
          <p className="text-slate-300">
            Website ini menggunakan kuki untuk memberikan pengalaman terbaik dan menjejak prestasi konversi iklan. Dengan meneruskan layaran, anda bersetuju dengan penggunaan kuki kami.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleAccept}
            className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-500 font-bold text-white transition-colors"
          >
            Terima Semua
          </button>
          <button
            type="button"
            onClick={handleAccept}
            aria-label="Tutup notis kuki"
            className="p-1.5 text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
