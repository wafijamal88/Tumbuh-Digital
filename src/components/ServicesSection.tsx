import React, { useState } from 'react';
import {
  Share2,
  Search,
  Compass,
  Target,
  Layout,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  X,
  MessageSquare
} from 'lucide-react';
import { SERVICES_DATA, getWhatsAppLink } from '../data/contentData';
import { ServiceItem } from '../types';

const iconMap: Record<string, React.ElementType> = {
  Share2,
  Search,
  Compass,
  Target,
  Layout,
  BarChart3
};

export const ServicesSection: React.FC = () => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <section id="servis" className="py-16 lg:py-24 bg-slate-50 relative">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-green-100 text-green-800 text-xs sm:text-sm font-semibold tracking-wide">
            <span>Servis Kami</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Penyelesaian Pengiklanan Digital Untuk Bisnes Anda
          </h2>

          <p className="text-base sm:text-lg text-slate-600 font-normal">
            Kami menyediakan perkhidmatan pengiklanan berstruktur penuh untuk memastikan prospek berkualiti dapat digenerasikan secara konsisten.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service) => {
            const IconComponent = iconMap[service.icon] || Share2;
            return (
              <div
                key={service.id}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-xs hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-green-100/80 text-green-700 flex items-center justify-center font-bold group-hover:bg-green-600 group-hover:text-white transition-colors">
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 leading-tight group-hover:text-green-600 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {service.shortDesc}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="inline-flex items-center gap-2 text-sm font-bold text-green-600 hover:text-green-700 transition-colors focus:outline-none"
                  >
                    <span>Ketahui Lebih Lanjut</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal Detail for Service */}
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
            <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative space-y-6 border border-slate-100 animate-in zoom-in-95 duration-200">
              
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-green-100 text-green-700 flex items-center justify-center">
                  {React.createElement(iconMap[selectedService.icon] || Share2, { className: 'w-6 h-6' })}
                </div>
                <div>
                  <span className="text-xs font-semibold text-green-600 uppercase tracking-wider">Perincian Servis</span>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900">{selectedService.title}</h3>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {selectedService.fullDesc}
              </p>

              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Apa yang termasuk:</h4>
                <div className="space-y-2">
                  {selectedService.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
                <a
                  href={getWhatsAppLink(`Halo Tumbuh Digital, saya nak tahu lebih lanjut mengenai ${selectedService.title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold text-sm shadow-md shadow-green-600/20"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Tanya Mengenai Servis Ini</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition-colors"
                >
                  Tutup
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
