import React from 'react';
import { MessageSquare, ArrowUpRight, Sparkles, Clock } from 'lucide-react';
import { getWhatsAppLink } from '../data/contentData';

export const FinalCtaSection: React.FC = () => {
  return (
    <section className="py-16 lg:py-20 bg-gradient-to-r from-green-700 via-emerald-600 to-green-800 text-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-black/10 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 relative z-10 text-center space-y-6">
        
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-xs text-white text-xs sm:text-sm font-semibold border border-white/20">
          <Sparkles className="w-4 h-4 text-green-200" />
          <span>Langkah Seterusnya Untuk Bisnes Anda</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight max-w-3xl mx-auto">
          Sudah Bersedia Untuk Kembangkan Bisnes Anda?
        </h2>

        <p className="text-base sm:text-lg text-green-50 max-w-2xl mx-auto font-normal">
          Mulakan dengan sesi konsultasi untuk mengetahui platform, strategi dan bajet pengiklanan yang sesuai.
        </p>

        {/* Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={getWhatsAppLink('Halo Tumbuh Digital, saya bersedia untuk mulakan sesi konsultasi strategi pengiklanan.')}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-slate-900 hover:bg-slate-950 text-white font-bold text-base shadow-xl shadow-slate-900/30 transition-all transform hover:-translate-y-0.5"
          >
            <MessageSquare className="w-5 h-5 text-green-400" />
            <span>WhatsApp Tumbuh Digital</span>
            <ArrowUpRight className="w-5 h-5 text-slate-400" />
          </a>

          <a
            href="#pakej"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('pakej')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-xs text-white border border-white/30 font-semibold text-base transition-colors"
          >
            <span>Lihat Pakej Pengurusan</span>
          </a>
        </div>

        <p className="text-xs text-green-100/80 flex items-center justify-center gap-1.5 pt-2">
          <Clock className="w-3.5 h-3.5 text-green-300" />
          <span>Respons pantas dalam waktu operasi.</span>
        </p>

      </div>
    </section>
  );
};
