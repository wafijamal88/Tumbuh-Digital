import React from 'react';
import { Layers, CheckCircle2, ArrowRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/contentData';

export const WorkProcessSection: React.FC = () => {
  return (
    <section id="cara-kerja" className="py-16 lg:py-24 bg-slate-50 relative">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-green-100 text-green-800 text-xs sm:text-sm font-semibold tracking-wide">
            <Layers className="w-4 h-4 text-green-600" />
            <span>Cara Kami Bekerja</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Daripada Perbincangan Hingga Kempen Dilancarkan
          </h2>

          <p className="text-base sm:text-lg text-slate-600 font-normal">
            Proses kerja 6 langkah yang sistematik dan berstruktur untuk memastikan setiap projek dilaksanakan tanpa sebarang cacat cela.
          </p>
        </div>

        {/* Modern Timeline Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
          {PROCESS_STEPS.map((step, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-xs hover:shadow-lg transition-all duration-300 hover:-translate-y-1 relative flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-800">
                    {step.number}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-green-50 text-green-700 flex items-center justify-center font-bold text-xs">
                    Langkah {step.number}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 group-hover:text-green-600 transition-colors">
                  {step.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  {step.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100">
                <p className="text-xs text-slate-500 italic">
                  "{step.details}"
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Consultation Call to Action */}
        <div className="mt-12 text-center space-y-4">
          <p className="text-sm text-slate-600 font-medium">
            Bersedia memulakan langkah pertama? Kami sedia menganalisis keperluan bisnes anda.
          </p>
          <a
            href="#hubungi"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('hubungi')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold text-sm shadow-md shadow-green-600/20 transition-all hover:scale-105"
          >
            <span>Mulakan Langkah 01 — Perbincangan</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
};
