import React from 'react';
import {
  Stethoscope,
  GraduationCap,
  Building2,
  Car,
  Home,
  Briefcase,
  Utensils,
  MapPin,
  ShoppingBag,
  Sparkles,
  Building
} from 'lucide-react';
import { INDUSTRIES_DATA } from '../data/contentData';

const iconMap: Record<string, React.ElementType> = {
  Stethoscope,
  GraduationCap,
  Building2,
  Car,
  Home,
  Briefcase,
  Utensils,
  MapPin,
  ShoppingBag,
  Sparkles
};

export const IndustrySection: React.FC = () => {
  return (
    <section className="py-16 lg:py-24 bg-white border-b border-slate-100">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-700 text-xs sm:text-sm font-semibold tracking-wide">
            <Building className="w-4 h-4 text-slate-600" />
            <span>Liputan Industri</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Sesuai Untuk Pelbagai Jenis Perniagaan
          </h2>

          <p className="text-base sm:text-lg text-slate-600 font-normal">
            Sama ada perniagaan berasaskan perkhidmatan setempat mahupun rangkaian e-dagang kebangsaan, kami menyesuaikan strategi mengikut ekosistem industri anda.
          </p>
        </div>

        {/* 10 Industry Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {INDUSTRIES_DATA.map((industry, index) => {
            const IconComponent = iconMap[industry.icon] || Sparkles;
            return (
              <div
                key={index}
                className="p-5 rounded-2xl bg-slate-50 border border-slate-100 hover:border-green-300 hover:bg-green-50/50 shadow-2xs hover:shadow-md transition-all duration-300 text-center space-y-3 flex flex-col items-center justify-center group"
              >
                <div className="w-12 h-12 rounded-xl bg-white text-green-700 shadow-xs border border-slate-200/60 flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-colors">
                  <IconComponent className="w-6 h-6" />
                </div>

                <h3 className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-green-800 transition-colors leading-snug">
                  {industry.name}
                </h3>
              </div>
            );
          })}
        </div>

        {/* Note */}
        <p className="text-center text-xs text-slate-500 mt-8">
          *Industri anda tiada dalam senarai? Jangan risau, kami sedia mengkaji keunikan produk anda secara khusus.
        </p>

      </div>
    </section>
  );
};
