import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Search, MessageSquare } from 'lucide-react';
import { FAQ_DATA, getWhatsAppLink } from '../data/contentData';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<number | null>(1); // First item open by default
  const [searchQuery, setSearchQuery] = useState('');

  const toggleFaq = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  const filteredFaqs = FAQ_DATA.filter((item) =>
    item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="faq" className="py-16 lg:py-24 bg-slate-50 relative">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-green-100 text-green-800 text-xs sm:text-sm font-semibold tracking-wide">
            <HelpCircle className="w-4 h-4 text-green-600" />
            <span>Soalan Lazim (FAQ)</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Jawapan Kepada Persoalan Anda
          </h2>

          <p className="text-base sm:text-lg text-slate-600 font-normal">
            Segala penerangan asas mengenai bajet, proses penjejakan, pemilikan akaun dan polisi pengiklanan kami.
          </p>
        </div>

        {/* Search Bar for FAQ */}
        <div className="max-w-xl mx-auto mb-10">
          <div className="relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari soalan (contoh: bajet, tracking, jualan)..."
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-600 shadow-2xs"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400 hover:text-slate-700"
              >
                Padam
              </button>
            )}
          </div>
        </div>

        {/* Accordion Container */}
        <div className="max-w-3xl mx-auto space-y-4">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-8 text-slate-500 text-sm bg-white rounded-2xl border border-slate-200 p-6">
              Tiada soalan ditemui untuk carian "{searchQuery}". Sila cuba kata kunci lain atau terus tanya kami melalui WhatsApp.
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-2xs transition-all"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 focus:outline-none focus:bg-slate-50 hover:bg-slate-50/80 transition-colors"
                  >
                    <span className="font-bold text-base sm:text-lg text-slate-900 leading-snug">
                      {faq.question}
                    </span>
                    <div className={`p-1.5 rounded-full bg-slate-100 text-slate-600 transition-transform duration-300 shrink-0 ${
                      isOpen ? 'transform rotate-180 bg-green-100 text-green-700' : ''
                    }`}>
                      <ChevronDown className="w-5 h-5" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-6 sm:px-6 sm:pb-6 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4 animate-in fade-in duration-200">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Extra question prompt */}
        <div className="mt-12 text-center bg-white rounded-2xl p-6 border border-slate-200 max-w-2xl mx-auto shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left space-y-1">
            <h4 className="text-sm font-bold text-slate-900">Ada Soalan Lain Yang Belum Terjawab?</h4>
            <p className="text-xs text-slate-500">Pasukan perunding Tumbuh Digital sedia membantu anda.</p>
          </div>
          <a
            href={getWhatsAppLink('Halo Tumbuh Digital, saya ada soalan mengenai pengiklanan.')}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold text-xs sm:text-sm shadow-sm"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Tanya via WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
};
