import React, { useState } from 'react';
import {
  Share2,
  Search,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  HelpCircle,
  Lightbulb
} from 'lucide-react';
import { getWhatsAppLink } from '../data/contentData';

export const PlatformComparison: React.FC = () => {
  const [selectedIndustryType, setSelectedIndustryType] = useState<string>('local-service');

  const quizRecommendations: Record<string, { recommended: string; matchFb: number; matchGgl: number; reason: string }> = {
    'local-service': {
      recommended: 'Google Search Ads + Meta Local Retargeting',
      matchGgl: 92,
      matchFb: 70,
      reason: 'Pelanggan yang memerlukan servis tempatan (klinik, paip, servis kereta) biasanya terus mencari di Google sewaktu memerlukan. Google Ads memberikan pulangan terpantas!'
    },
    'fashion-ecommerce': {
      recommended: 'Facebook & Instagram Ads',
      matchFb: 95,
      matchGgl: 60,
      reason: 'Produk berasaskan visual dan emosi paling berkesan dipromosikan di Instagram & Facebook melalui video pendek dan promosi gambar bergaya.'
    },
    'b2b-professional': {
      recommended: 'Google Search Ads',
      matchGgl: 90,
      matchFb: 65,
      reason: 'Syarikat B2B dan servis profesional (peguam, akauntan, pemaju hartanah) menangkap prospek berkualiti tinggi melalui carian frasa spesifik di Google.'
    },
    'new-product': {
      recommended: 'Facebook & Instagram Ads (Awareness & Lead Gen)',
      matchFb: 94,
      matchGgl: 45,
      reason: 'Untuk produk baharu yang belum ramai tahu nama atau carian di Google, Meta Ads sangat efektif mencipta permintaan baharu (demand generation).'
    }
  };

  const currentQuiz = quizRecommendations[selectedIndustryType];

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-700 text-xs sm:text-sm font-semibold tracking-wide">
            <HelpCircle className="w-4 h-4 text-slate-500" />
            <span>Perbandingan Platform</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Facebook Ads atau Google Ads?
          </h2>

          <p className="text-base sm:text-lg text-slate-600 font-normal">
            Kedua-dua platform mempunyai kekuatan tersendiri. Memahami perbezaannya membantu mengoptimumkan pulangan modal pengiklanan anda.
          </p>
        </div>

        {/* 2 Big Side-by-Side Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch mb-12">
          
          {/* Facebook & Instagram Ads Card */}
          <div className="bg-gradient-to-b from-blue-50/50 to-white rounded-3xl p-6 sm:p-8 border border-blue-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between relative overflow-hidden group">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-600/20">
                  <Share2 className="w-7 h-7" />
                </div>
                <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold">
                  Demand Generation
                </span>
              </div>

              <div>
                <h3 className="text-2xl font-extrabold text-slate-900 mb-2">
                  Facebook & Instagram Ads
                </h3>
                <p className="text-sm text-slate-600">
                  Membuatkan audiens yang tidak pernah tahu tentang produk anda berasa berminat dan bertindak dengan cepat.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Sesuai Untuk:</h4>
                <ul className="space-y-2.5">
                  {[
                    'Memperkenalkan produk kepada audiens baharu',
                    'Membina kesedaran jenama (Brand Awareness)',
                    'Mendapatkan pertanyaan terus ke WhatsApp',
                    'Mengumpul prospek (Lead Generation)',
                    'Promosi visual gambar & video pendek',
                    'Retargeting pelawat yang pernah interaksi'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm font-medium text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-blue-100/80">
              <a
                href={getWhatsAppLink('Halo Tumbuh Digital, saya berminat untuk memulakan kempen Facebook Ads / Instagram Ads.')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-md shadow-blue-600/20 transition-all"
              >
                <span>Pilih Facebook Ads</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Google Ads Card */}
          <div className="bg-gradient-to-b from-red-50/50 to-white rounded-3xl p-6 sm:p-8 border border-red-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between relative overflow-hidden group">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-red-600 text-white flex items-center justify-center shadow-md shadow-red-600/20">
                  <Search className="w-7 h-7" />
                </div>
                <span className="px-3 py-1 rounded-full bg-red-100 text-red-800 text-xs font-bold">
                  High-Intent Traffic
                </span>
              </div>

              <div>
                <h3 className="text-2xl font-extrabold text-slate-900 mb-2">
                  Google Search & Display Ads
                </h3>
                <p className="text-sm text-slate-600">
                  Memaparkan tawaran anda tepat pada sewaktu prospek sedang aktif menaip kata kunci penyelesaian di Google.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Sesuai Untuk:</h4>
                <ul className="space-y-2.5">
                  {[
                    'Pelanggan yang sedang aktif mencari servis',
                    'Perniagaan berasaskan lokasi (Local Business)',
                    'Servis dengan kata kunci berniat tinggi',
                    'Mendapatkan trafik pembeli berkualiti',
                    'Kempen berasaskan niat carian (Search Intent)',
                    'Meningkatkan panggilan telefon & pertanyaan direct'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm font-medium text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-red-100/80">
              <a
                href={getWhatsAppLink('Halo Tumbuh Digital, saya berminat untuk memulakan kempen Google Ads.')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold text-sm shadow-md shadow-red-600/20 transition-all"
              >
                <span>Pilih Google Ads</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Note Bar */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-6 text-center text-sm text-slate-600 mb-12">
          <p className="font-semibold text-slate-800 inline-flex items-center gap-1.5">
            <Lightbulb className="w-4 h-4 text-amber-500" /> Nota Strategi:
          </p>{' '}
          Tumbuh Digital akan mencadangkan platform yang paling optimum berdasarkan jenis bisnes, objektif dan bajet anda semasa sesi konsultasi awal.
        </div>

        {/* Interactive Platform Discovery Quiz Widget */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-slate-700">
          <div className="flex items-center gap-2 text-green-400 text-xs font-semibold uppercase tracking-widest mb-2">
            <Sparkles className="w-4 h-4" /> Alat Cadangan Pantas Platform
          </div>

          <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-4">
            Uji Kelayakan Platform Mana Paling Sesuai Untuk Bisnes Anda
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            
            {/* Industry Selector */}
            <div className="md:col-span-5 space-y-3">
              <label className="text-xs text-slate-300 font-medium">Pilih kategori perniagaan anda:</label>
              <div className="space-y-2">
                {[
                  { id: 'local-service', label: 'Servis Tempatan & Klinik (Lantai, Aircond, Pergigian)' },
                  { id: 'fashion-ecommerce', label: 'E-commerce & Produk Fizikal (Pakaian, Kecantikan)' },
                  { id: 'b2b-professional', label: 'Servis B2B & Profesional (Peguam, Hartanah)' },
                  { id: 'new-product', label: 'Produk / Servis Inovasi Baharu (Belum Ramai Tahu)' }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedIndustryType(item.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                      selectedIndustryType === item.id
                        ? 'bg-green-600 text-white shadow-md font-semibold ring-2 ring-green-400'
                        : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Recommendation Result */}
            <div className="md:col-span-7 bg-slate-800/90 rounded-2xl p-5 border border-slate-700/80 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Cadangan Platform</span>
                <span className="px-2.5 py-1 rounded-full bg-green-500/20 text-green-300 text-xs font-bold border border-green-500/30">
                  Sesuai 90%+
                </span>
              </div>

              <h4 className="text-xl font-extrabold text-green-400">
                {currentQuiz.recommended}
              </h4>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {currentQuiz.reason}
              </p>

              {/* Match percentages visual bars */}
              <div className="space-y-2 pt-2">
                <div>
                  <div className="flex justify-between text-xs text-slate-300 font-medium mb-1">
                    <span>Facebook Ads Fit</span>
                    <span>{currentQuiz.matchFb}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full transition-all duration-500" style={{ width: `${currentQuiz.matchFb}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-slate-300 font-medium mb-1">
                    <span>Google Ads Fit</span>
                    <span>{currentQuiz.matchGgl}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full bg-red-500 rounded-full transition-all duration-500" style={{ width: `${currentQuiz.matchGgl}%` }} />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
