import React from 'react';
import {
  Target,
  Clock,
  LineChart,
  FileCheck,
  Headphones,
  Filter,
  CheckCircle2,
  ShieldCheck,
  Award
} from 'lucide-react';
import { ADVANTAGES_DATA } from '../data/contentData';

const iconMap: Record<string, React.ElementType> = {
  Target,
  Clock,
  LineChart,
  FileCheck,
  Headphones,
  Filter
};

export const AdvantagesSection: React.FC = () => {
  const stats = [
    { label: '2 Platform Utama', sub: 'Facebook & Google Ads Specialist' },
    { label: 'Pemantauan Berkala', sub: 'Akaun Disemak Secara Harian' },
    { label: 'Laporan Telus', sub: 'Metrik Nyata & Cadangan Strategi' },
    { label: 'Sokongan Responsif', sub: 'Saluran Direct WhatsApp Agency' }
  ];

  return (
    <section className="py-16 lg:py-24 bg-[#0F172A] text-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800 text-green-400 border border-slate-700 text-xs sm:text-sm font-semibold tracking-wide">
            <Award className="w-4 h-4 text-green-400" />
            <span>Kenapa Tumbuh Digital</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Lebih Daripada Sekadar Menjalankan Iklan
          </h2>

          <p className="text-base sm:text-lg text-slate-300 font-normal">
            Kami bertindak sebagai rakan strategi pertumbuhan digital yang bertanggungjawab memastikan bajet iklan anda dibelanjakan dengan berhemat.
          </p>
        </div>

        {/* 6 Advantages Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {ADVANTAGES_DATA.map((advantage, index) => {
            const IconComponent = iconMap[advantage.icon] || Target;
            return (
              <div
                key={index}
                className="bg-slate-800/80 rounded-2xl p-6 border border-slate-700/80 hover:border-green-500/50 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 space-y-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-green-500/20 text-green-400 border border-green-500/30 flex items-center justify-center font-bold group-hover:bg-green-500 group-hover:text-slate-900 transition-colors">
                  <IconComponent className="w-6 h-6" />
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-green-400 transition-colors">
                  {advantage.title}
                </h3>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {advantage.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* 4 Stats Highlights (No unverified fake client numbers) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 sm:p-8 rounded-2xl bg-slate-800/40 border border-slate-700/60 backdrop-blur-xs">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center space-y-1 p-2">
              <div className="flex items-center justify-center text-green-400 mb-2">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <p className="text-base sm:text-lg font-extrabold text-white">{stat.label}</p>
              <p className="text-xs text-slate-400">{stat.sub}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
