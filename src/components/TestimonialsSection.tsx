import React from 'react';
import { Star, Quote, Info } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/contentData';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-16 lg:py-24 bg-slate-50 relative">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-green-100 text-green-800 text-xs sm:text-sm font-semibold tracking-wide">
            <span>Maklum Balas Client</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Apa Kata Pelanggan
          </h2>

          <p className="text-base sm:text-lg text-slate-600 font-normal">
            Kepercayaan pemilik bisnes adalah dorongan utama kami menyajikan servis pengiklanan terancang.
          </p>
        </div>

        {/* REQUIRED DISCLAIMER LABEL FOR TESTIMONIALS */}
        <div className="mb-10 max-w-xl mx-auto bg-amber-50 border border-amber-200 rounded-xl p-3 text-center flex items-center justify-center gap-2 text-xs font-bold text-amber-800">
          <Info className="w-4 h-4 text-amber-600 shrink-0" />
          <span>[Data Contoh Testimoni – Gantikan dengan testimoni sebenar pelanggan]</span>
        </div>

        {/* 3 Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS_DATA.map((testi) => (
            <div
              key={testi.id}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-4">
                {/* Rating stars */}
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(testi.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                <Quote className="w-8 h-8 text-green-200" />

                <p className="text-sm text-slate-700 leading-relaxed italic">
                  "{testi.comment}"
                </p>
              </div>

              {/* Author info */}
              <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                <img
                  src={testi.avatar}
                  alt={testi.name}
                  className="w-11 h-11 rounded-full object-cover border border-slate-200"
                  loading="lazy"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-900 leading-tight">
                    {testi.name}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {testi.role}, <span className="text-green-700 font-medium">{testi.company}</span>
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
