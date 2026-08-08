import React from 'react';
import { Briefcase, TrendingUp, Calendar, Users, Target, Info } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/contentData';

export const PortfolioSection: React.FC = () => {
  return (
    <section id="portfolio" className="py-16 lg:py-24 bg-white border-b border-slate-100">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-700 text-xs sm:text-sm font-semibold tracking-wide">
            <Briefcase className="w-4 h-4 text-slate-600" />
            <span>Hasil Kerja</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Contoh Kempen Yang Kami Uruskan
          </h2>

          <p className="text-base sm:text-lg text-slate-600 font-normal">
            Struktur kempen terancang menghasilkan aliran prospek berkuantiti tinggi dengan kos per perolehan yang efisien.
          </p>
        </div>

        {/* REQUIRED DISCLAIMER LABEL */}
        <div className="mb-10 max-w-xl mx-auto bg-amber-50 border border-amber-200 rounded-xl p-3 text-center flex items-center justify-center gap-2 text-xs font-bold text-amber-800">
          <Info className="w-4 h-4 text-amber-600 shrink-0" />
          <span>Data Contoh – Gantikan Dengan Data Sebenar Client</span>
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PORTFOLIO_DATA.map((item) => (
            <div
              key={item.id}
              className="bg-slate-50 rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-xs hover:shadow-md transition-all space-y-5 flex flex-col justify-between"
            >
              <div className="space-y-4">
                
                {/* Top Bar: Industry & Platforms */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/60 pb-3">
                  <span className="text-sm font-extrabold text-slate-900 bg-white px-3 py-1 rounded-lg border border-slate-200">
                    {item.industry}
                  </span>
                  <div className="flex gap-1.5">
                    {item.platforms.map((p, idx) => (
                      <span key={idx} className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-green-100 text-green-800">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Campaign Objective */}
                <div>
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Target className="w-4 h-4 text-green-600" />
                    Objektif: {item.objective}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" /> Tempoh Kempen: {item.duration}
                  </p>
                </div>

                {/* Metrics Highlights */}
                <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-white border border-slate-200">
                  <div>
                    <span className="text-[11px] text-slate-400 font-medium block">Jumlah Prospek</span>
                    <span className="text-lg font-bold text-slate-900 flex items-center gap-1">
                      <Users className="w-4 h-4 text-green-600" />
                      {item.totalLeads}
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] text-slate-400 font-medium block">Kos / Prospek (CPL)</span>
                    <span className="text-lg font-bold text-green-600 flex items-center gap-1">
                      <TrendingUp className="w-4 h-4 text-green-600" />
                      {item.costPerLead}
                    </span>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                  "{item.summary}"
                </p>
              </div>

              {/* Card Footer Tag */}
              {item.roas && (
                <div className="pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs text-slate-500">
                  <span>Prestasi ROAS Anggaran</span>
                  <span className="font-bold text-slate-900 bg-green-100 text-green-800 px-2 py-0.5 rounded">
                    {item.roas}
                  </span>
                </div>
              )}

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
