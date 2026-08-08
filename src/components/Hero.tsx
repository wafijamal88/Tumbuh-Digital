import React, { useState } from 'react';
import {
  MessageSquare,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  Users,
  Target,
  DollarSign,
  BarChart2,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { getWhatsAppLink } from '../data/contentData';

export const Hero: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'meta' | 'google'>('meta');
  const [dateRange, setDateRange] = useState<'7d' | '30d'>('30d');

  // Interactive metrics state based on platform selection
  const metrics = {
    meta: {
      leads: dateRange === '30d' ? '348 Prospek' : '92 Prospek',
      cpl: 'RM 4.50',
      cvr: '6.8%',
      revenue: dateRange === '30d' ? 'RM 48,250' : 'RM 12,400',
      chartData: dateRange === '30d' ? [40, 55, 68, 82, 95, 120, 140, 185, 230, 290, 348] : [15, 30, 48, 70, 92]
    },
    google: {
      leads: dateRange === '30d' ? '215 Prospek' : '58 Prospek',
      cpl: 'RM 8.20',
      cvr: '9.4%',
      revenue: dateRange === '30d' ? 'RM 62,100' : 'RM 16,800',
      chartData: dateRange === '30d' ? [30, 45, 60, 78, 95, 115, 140, 165, 185, 200, 215] : [12, 24, 38, 48, 58]
    }
  };

  const currentMetrics = metrics[activeTab];

  return (
    <section id="hero" className="relative pt-28 lg:pt-36 pb-16 lg:pb-24 overflow-hidden bg-gradient-to-b from-slate-50 via-green-50/30 to-slate-50">
      {/* Decorative subtle background elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-green-200/40 to-emerald-300/20 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute top-10 right-10 w-72 h-72 bg-blue-100/30 rounded-full blur-2xl -z-10 pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Action */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-green-100/80 border border-green-200 text-green-800 text-xs sm:text-sm font-semibold tracking-wide">
              <Sparkles className="w-4 h-4 text-green-600 animate-pulse" />
              <span>Agensi Facebook Ads & Google Ads Malaysia</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              Bantu Bisnes Anda Tumbuh Dengan Pengiklanan Digital Yang Lebih{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 via-emerald-600 to-green-800 underline decoration-green-400/50 decoration-wavy decoration-2">
                Terancang
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl font-normal">
              Tumbuh Digital membantu pemilik bisnes mendapatkan lebih ramai prospek dan pelanggan melalui pengurusan Facebook Ads dan Google Ads yang tersusun, dipantau dan berasaskan data.
            </p>

            {/* Call to Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href="#hubungi"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('hubungi')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold text-base shadow-lg shadow-green-600/25 hover:shadow-green-600/35 transition-all transform hover:-translate-y-0.5 text-center"
              >
                <span>Dapatkan Konsultasi Percuma</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              <a
                href="#servis"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('servis')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 font-semibold text-base shadow-sm transition-colors text-center"
              >
                <span>Lihat Servis Kami</span>
              </a>
            </div>

            {/* Trust note */}
            <div className="flex items-center gap-4 pt-2 text-xs sm:text-sm text-slate-500 font-medium">
              <div className="flex items-center gap-1.5 text-green-700">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <span>Tiada caj untuk sesi perbincangan awal</span>
              </div>
              <span className="text-slate-300">•</span>
              <div className="flex items-center gap-1.5 text-slate-600">
                <ShieldCheck className="w-4 h-4 text-slate-500" />
                <span>Akaun Iklan Hak Milik Anda</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Digital Marketing Dashboard Mockup */}
          <div className="lg:col-span-5 relative">
            {/* Card Frame */}
            <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-200/80 overflow-hidden transform transition-all hover:shadow-2xl">
              
              {/* Dashboard Top Header Bar */}
              <div className="bg-slate-900 text-white px-5 py-3.5 flex items-center justify-between border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="ml-2 text-xs font-semibold text-slate-300 tracking-wide">
                    Tumbuh Growth Dashboard
                  </span>
                </div>
                <div className="flex items-center gap-1 bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-700">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-ping" />
                  <span className="text-[11px] font-medium text-slate-300">Live Campaign Analytics</span>
                </div>
              </div>

              {/* Platform Selector Tabs */}
              <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2">
                <div className="flex items-center bg-slate-200/80 p-1 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setActiveTab('meta')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                      activeTab === 'meta'
                        ? 'bg-white text-green-700 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full bg-blue-600" />
                    Meta (FB & IG)
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('google')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                      activeTab === 'google'
                        ? 'bg-white text-green-700 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full bg-red-500" />
                    Google Search
                  </button>
                </div>

                <div className="flex items-center gap-1 text-[11px] font-medium text-slate-500 bg-white border border-slate-200 rounded-lg p-1">
                  <button
                    type="button"
                    onClick={() => setDateRange('7d')}
                    className={`px-2 py-0.5 rounded ${dateRange === '7d' ? 'bg-slate-100 font-bold text-slate-900' : ''}`}
                  >
                    7 Hari
                  </button>
                  <button
                    type="button"
                    onClick={() => setDateRange('30d')}
                    className={`px-2 py-0.5 rounded ${dateRange === '30d' ? 'bg-slate-100 font-bold text-slate-900' : ''}`}
                  >
                    30 Hari
                  </button>
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="p-5 space-y-5">
                <div className="grid grid-cols-2 gap-3">
                  
                  {/* Metric 1 */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 hover:border-green-200 transition-colors">
                    <div className="flex items-center justify-between text-xs text-slate-500 font-medium mb-1">
                      <span>Jumlah Prospek</span>
                      <Users className="w-4 h-4 text-green-600" />
                    </div>
                    <div className="text-xl font-bold text-slate-900">
                      {currentMetrics.leads}
                    </div>
                    <div className="text-[11px] font-medium text-green-600 flex items-center gap-0.5 mt-0.5">
                      <TrendingUp className="w-3 h-3" />
                      <span>+34.2% bulan ini</span>
                    </div>
                  </div>

                  {/* Metric 2 */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 hover:border-green-200 transition-colors">
                    <div className="flex items-center justify-between text-xs text-slate-500 font-medium mb-1">
                      <span>Kos / Prospek (CPL)</span>
                      <Target className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div className="text-xl font-bold text-slate-900">
                      {currentMetrics.cpl}
                    </div>
                    <div className="text-[11px] font-medium text-green-600 flex items-center gap-0.5 mt-0.5">
                      <TrendingUp className="w-3 h-3 transform rotate-180" />
                      <span>-18.5% penjimatan</span>
                    </div>
                  </div>

                  {/* Metric 3 */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 hover:border-green-200 transition-colors">
                    <div className="flex items-center justify-between text-xs text-slate-500 font-medium mb-1">
                      <span>Conversion Rate</span>
                      <BarChart2 className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="text-xl font-bold text-slate-900">
                      {currentMetrics.cvr}
                    </div>
                    <div className="text-[11px] font-medium text-blue-600 flex items-center gap-0.5 mt-0.5">
                      <span>Optimum Landing Page</span>
                    </div>
                  </div>

                  {/* Metric 4 */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 hover:border-green-200 transition-colors">
                    <div className="flex items-center justify-between text-xs text-slate-500 font-medium mb-1">
                      <span>Nilai Jualan</span>
                      <DollarSign className="w-4 h-4 text-amber-500" />
                    </div>
                    <div className="text-xl font-bold text-slate-900">
                      {currentMetrics.revenue}
                    </div>
                    <div className="text-[11px] font-medium text-amber-600 flex items-center gap-0.5 mt-0.5">
                      <span>ROAS ~ 5.8x</span>
                    </div>
                  </div>

                </div>

                {/* Campaign Performance Graph Simulation */}
                <div className="p-4 rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 text-white space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-200 flex items-center gap-1.5">
                      <TrendingUp className="w-3.5 h-3.5 text-green-400" />
                      Graf Pertumbuhan Prospek Kempen
                    </span>
                    <span className="text-slate-400 text-[11px]">Meta & Google Sync Active</span>
                  </div>

                  {/* Bar Chart Bars */}
                  <div className="h-24 flex items-end justify-between gap-1.5 pt-2 px-1">
                    {currentMetrics.chartData.map((val, idx) => {
                      const maxVal = Math.max(...currentMetrics.chartData);
                      const heightPercent = Math.max(15, Math.round((val / maxVal) * 100));
                      return (
                        <div key={idx} className="flex-1 flex flex-col items-center gap-1 group relative">
                          <div
                            style={{ height: `${heightPercent}%` }}
                            className={`w-full rounded-t-sm transition-all duration-500 ${
                              idx === currentMetrics.chartData.length - 1
                                ? 'bg-gradient-to-t from-green-500 to-emerald-400'
                                : 'bg-slate-700 group-hover:bg-green-600/60'
                            }`}
                          />
                        </div>
                      );
                    })}
                  </div>
                  
                  <div className="flex justify-between items-center text-[10px] text-slate-400 pt-1 border-t border-slate-700/60">
                    <span>Minggu 1</span>
                    <span>Minggu 2</span>
                    <span>Minggu 3</span>
                    <span>Minggu 4</span>
                  </div>
                </div>

                {/* Platform Badge Bar */}
                <div className="flex items-center justify-center gap-4 pt-1 text-xs text-slate-500 font-medium">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-blue-600" /> Meta Pixel Integrated
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-red-500" /> GA4 Active
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-500" /> WhatsApp CAPI
                  </span>
                </div>

              </div>
            </div>

            {/* Floating badge accent */}
            <div className="absolute -bottom-5 -left-5 sm:-left-6 bg-white border border-slate-200 shadow-lg rounded-xl p-3 flex items-center gap-3 hidden sm:flex">
              <div className="w-10 h-10 rounded-lg bg-green-100 text-green-700 flex items-center justify-center font-bold">
                ✓
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">Kempen Dioptimumkan</p>
                <p className="text-[11px] text-slate-500">Laporan mingguan & telus</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
