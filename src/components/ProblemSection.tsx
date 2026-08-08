import React from 'react';
import {
  MessageSquareX,
  TrendingUp,
  UserX,
  ShoppingBag,
  ActivitySquare,
  FileText,
  AlertCircle,
  ArrowRight
} from 'lucide-react';
import { PROBLEMS_DATA } from '../data/contentData';

const iconMap: Record<string, React.ElementType> = {
  MessageSquareX,
  TrendingUp,
  UserX,
  ShoppingBag,
  ActivitySquare,
  FileText
};

export const ProblemSection: React.FC = () => {
  return (
    <section className="py-16 lg:py-24 bg-slate-50 relative">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-100 text-red-700 text-xs sm:text-sm font-semibold tracking-wide">
            <AlertCircle className="w-4 h-4 text-red-600" />
            <span>Masalah Pemilik Bisnes</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Dah Jalankan Iklan Tetapi Hasil Masih Tidak Konsisten?
          </h2>

          <p className="text-base sm:text-lg text-slate-600 font-normal">
            Ramai pemilik bisnes membelanjakan wang untuk iklan tanpa strategi, tracking dan proses susulan yang jelas.
          </p>
        </div>

        {/* 6 Problem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROBLEMS_DATA.map((problem) => {
            const IconComponent = iconMap[problem.icon] || AlertCircle;
            return (
              <div
                key={problem.id}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-bold text-lg group-hover:bg-red-600 group-hover:text-white transition-colors shadow-xs">
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 leading-snug">
                    {problem.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {problem.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs text-red-600 font-medium">
                  <span>Cabaran biasa bisnes</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-12 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-2xl p-6 sm:p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl border border-slate-700">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-lg sm:text-xl font-bold">
              Jangan Biarkan Bajet Iklan Anda Terus Bocor!
            </h3>
            <p className="text-sm text-slate-300">
              Tumbuh Digital boleh membantu menyusun semula strategi pengiklanan anda dengan terancang dan terukur.
            </p>
          </div>

          <a
            href="#hubungi"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('hubungi')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="whitespace-nowrap inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold text-sm shadow-md shadow-green-600/30 transition-all hover:scale-105"
          >
            <span>Susun Strategi Iklan Anda</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
};
