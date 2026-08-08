import React from 'react';
import { CheckCircle2, Zap, ArrowRight, Layers, Target, BarChart2 } from 'lucide-react';

export const IntroSection: React.FC = () => {
  const checklist = [
    { title: 'Analisis Bisnes & Pelanggan Sasaran', desc: 'Mengenal pasti avatar pembeli ideal dan kedudukan pesaing.' },
    { title: 'Perancangan Kempen & Funnel', desc: 'Menyusun alur perjalanan prospek dari iklan ke WhatsApp/Landing Page.' },
    { title: 'Penyediaan Struktur Iklan Kemas', desc: 'Mengkategori iklan mengikut penjelajahan audiens (Cold, Warm & Retargeting).' },
    { title: 'Pemantauan Prestasi Harian', desc: 'Menyemak belanja harian dan menapis kata kunci / ad copy berprestasi rendah.' },
    { title: 'Pengoptimuman Kempen Berterusan', desc: 'Menaikkan bajet iklan berkesan dan mengurangkan pembaziran.' },
    { title: 'Laporan Yang Mudah Difahami', desc: 'Metrik ringkas tanpa terma teknikal mengelirukan setiap bulan.' }
  ];

  return (
    <section className="py-16 lg:py-24 bg-white border-b border-slate-100">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Infographic / Elementor-style Feature Box */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="bg-gradient-to-br from-green-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-2xl relative overflow-hidden">
              
              {/* Decorative background circle */}
              <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-green-500/20 rounded-full blur-2xl pointer-events-none" />

              <div className="space-y-6 relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/20 text-green-300 text-xs font-semibold border border-green-500/30">
                  <Zap className="w-3.5 h-3.5 text-green-400" />
                  <span>Formula Pemasaran Terancang</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug">
                  Mengapa Butang Boost Sahaja Tidak Cukup?
                </h3>

                <p className="text-sm text-slate-300 leading-relaxed font-normal">
                  Tekan butang Boost secara melulu hanya memaparkan iklan kepada pelawat rawak tanpa sistem tracking pixel dan corong penukaran prospek.
                </p>

                {/* 3 Key Pillars inside dark card */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-800/80 border border-slate-700/60">
                    <Target className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-white">Targeted Traffic</h4>
                      <p className="text-xs text-slate-400">Hanya bayar untuk audiens yang ada potensi membeli.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-800/80 border border-slate-700/60">
                    <Layers className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-white">Conversion Funnel</h4>
                      <p className="text-xs text-slate-400">Menghubungkan iklan terus ke WhatsApp & Landing Page.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-800/80 border border-slate-700/60">
                    <BarChart2 className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-white">Pixel Data Optimization</h4>
                      <p className="text-xs text-slate-400">Mengumpul data konversi untuk mengoptimumkan iklan.</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Checklist */}
          <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-green-100 text-green-800 text-xs sm:text-sm font-semibold">
              <span>Pendekatan Tumbuh Digital</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Pengiklanan Bukan Sekadar Tekan Butang Boost
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Kempen yang berkesan memerlukan pemilihan audiens, mesej iklan, visual, landing page, tracking dan proses susulan yang saling melengkapi.
            </p>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Di <strong>Tumbuh Digital</strong>, setiap kempen dirancang secara strategik berdasarkan objektif bisnes dan data prestasi sebenar — bukannya andaian semata-mata.
            </p>

            {/* Checklist Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {checklist.map((item, index) => (
                <div key={index} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 leading-tight">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <a
                href="#servis"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('servis')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 text-sm font-bold text-green-600 hover:text-green-700 transition-colors group"
              >
                <span>Terokai semua servis pengiklanan kami</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
