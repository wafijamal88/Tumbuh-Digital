import React from 'react';
import {
  Share2,
  Instagram,
  Search,
  MessageCircle,
  MessageSquare,
  BarChart2
} from 'lucide-react';

export const TrustBar: React.FC = () => {
  const platforms = [
    { name: 'Facebook Ads', icon: Share2, color: 'text-blue-600', bg: 'bg-blue-50' },
    { name: 'Instagram Ads', icon: Instagram, color: 'text-pink-600', bg: 'bg-pink-50' },
    { name: 'Google Ads', icon: Search, color: 'text-red-500', bg: 'bg-red-50' },
    { name: 'Messenger', icon: MessageCircle, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { name: 'WhatsApp Business', icon: MessageSquare, color: 'text-green-600', bg: 'bg-green-50' },
    { name: 'Google Analytics 4', icon: BarChart2, color: 'text-amber-600', bg: 'bg-amber-50' }
  ];

  return (
    <section className="py-8 bg-white border-y border-slate-100">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <p className="text-center text-xs sm:text-sm font-semibold text-slate-400 uppercase tracking-widest mb-6">
          Platform Pengiklanan & Analytic Yang Kami Uruskan
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-center justify-center">
          {platforms.map((platform, idx) => {
            const Icon = platform.icon;
            return (
              <div
                key={idx}
                className="flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl bg-slate-50 hover:bg-slate-100/80 border border-slate-100 hover:border-slate-200 transition-all text-slate-700 hover:text-slate-900 shadow-2xs group"
              >
                <div className={`p-1.5 rounded-lg ${platform.bg} group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${platform.color}`} />
                </div>
                <span className="text-xs sm:text-sm font-semibold">{platform.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
