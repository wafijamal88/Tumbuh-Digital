import React from 'react';
import { CheckCircle2, MessageSquare, Sparkles, Tag } from 'lucide-react';
import { PACKAGES_DATA, getWhatsAppLink } from '../data/contentData';

export const PackagesSection: React.FC = () => {
  return (
    <section id="pakej" className="py-16 lg:py-24 bg-slate-50 relative">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-green-100 text-green-800 text-xs sm:text-sm font-semibold tracking-wide">
            <Tag className="w-4 h-4 text-green-600" />
            <span>Pakej Pengurusan Iklan</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Pilih Pakej Mengikut Keperluan Bisnes
          </h2>

          <p className="text-base sm:text-lg text-slate-600 font-normal">
            Struktur pakej telus yang disesuaikan mengikut fasa pertumbuhan dan objektif perniagaan anda.
          </p>
        </div>

        {/* 3 Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {PACKAGES_DATA.map((pkg) => {
            const isPopular = pkg.isPopular;
            return (
              <div
                key={pkg.id}
                className={`rounded-3xl p-7 flex flex-col justify-between transition-all duration-300 relative ${
                  isPopular
                    ? 'bg-slate-900 text-white shadow-2xl border-2 border-green-500 scale-105 z-10'
                    : 'bg-white text-slate-900 border border-slate-200/80 shadow-sm hover:shadow-md'
                }`}
              >
                {/* Popular Badge */}
                {isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-green-500 to-emerald-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider shadow-md flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
                    <span>Paling Popular</span>
                  </div>
                )}

                <div className="space-y-6">
                  {/* Title & Tagline */}
                  <div>
                    <h3 className={`text-2xl font-extrabold ${isPopular ? 'text-white' : 'text-slate-900'}`}>
                      {pkg.name}
                    </h3>
                    <p className={`text-xs mt-1 leading-relaxed ${isPopular ? 'text-slate-300' : 'text-slate-500'}`}>
                      {pkg.tagline}
                    </p>
                  </div>

                  {/* Price Label */}
                  <div className={`py-3 px-4 rounded-xl font-bold text-center text-lg ${
                    isPopular ? 'bg-slate-800 text-green-400 border border-slate-700' : 'bg-slate-100 text-slate-800'
                  }`}>
                    {pkg.priceLabel}
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 pt-2">
                    <p className={`text-xs font-bold uppercase tracking-wider ${isPopular ? 'text-slate-400' : 'text-slate-500'}`}>
                      Ciri-ciri pakej:
                    </p>
                    <ul className="space-y-2.5">
                      {pkg.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm font-medium">
                          <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${isPopular ? 'text-green-400' : 'text-green-600'}`} />
                          <span className={isPopular ? 'text-slate-200' : 'text-slate-700'}>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* WhatsApp Button */}
                <div className="pt-8 mt-8 border-t border-slate-200/20">
                  <a
                    href={getWhatsAppLink(pkg.waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm transition-all shadow-md ${
                      isPopular
                        ? 'bg-green-600 hover:bg-green-500 text-white shadow-green-600/30'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Tanya Pakej Ini</span>
                  </a>
                </div>

              </div>
            );
          })}
        </div>

        {/* Custom Package Guarantee note */}
        <div className="mt-12 text-center text-xs sm:text-sm text-slate-500 max-w-xl mx-auto">
          *Semua pakej tertakluk kepada persetujuan sesi strategi awal. Perkhidmatan boleh disesuaikan mengikut bajet iklan dan keperluan khas organisasi anda.
        </div>

      </div>
    </section>
  );
};
