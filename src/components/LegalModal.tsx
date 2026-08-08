import React from 'react';
import { X, ShieldCheck, FileText, Lock } from 'lucide-react';

interface LegalModalProps {
  type: 'privacy' | 'terms' | 'adpolicy' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  const content = {
    privacy: {
      title: 'Polisi Privasi Tumbuh Digital',
      icon: Lock,
      body: (
        <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
          <p>
            Tumbuh Digital menghormati privasi semua pelawat dan prospek perniagaan kami. Polisi privasi ini menerangkan cara kami mengumpul, mengguna dan melindungi maklumat peribadi anda.
          </p>
          <h4 className="font-bold text-slate-900">1. Pengumpulan Maklumat</h4>
          <p>
            Kami mengumpul maklumat yang anda berikan secara sukarela melalui borang permohonan konsultasi atau perbualan WhatsApp, seperti nama, nama bisnes, nombor telefon dan alamat e-mel.
          </p>
          <h4 className="font-bold text-slate-900">2. Penggunaan Data</h4>
          <p>
            Maklumat anda hanya digunakan untuk tujuan menghubungi anda berkenaan perkhidmatan pemasaran digital, analisis keperluan kempen dan penyediaan sebut harga. Kami tidak pernah menjual atau berkongsi maklumat anda kepada pihak ketiga yang tidak berkaitan.
          </p>
          <h4 className="font-bold text-slate-900">3. Keselamatan</h4>
          <p>
            Semua maklumat disimpan dalam persekitaran digital berkeselamatan tinggi untuk menghalang akses tanpa kebenaran.
          </p>
        </div>
      )
    },
    terms: {
      title: 'Terma Perkhidmatan',
      icon: FileText,
      body: (
        <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
          <p>
            Selamat datang ke Tumbuh Digital. Dengan mengakses dan menggunakan perkhidmatan pengiklanan kami, anda bersetuju untuk mematuhi terma dan syarat berikut:
          </p>
          <h4 className="font-bold text-slate-900">1. Skop Perkhidmatan</h4>
          <p>
            Tumbuh Digital menyediakan perkhidmatan perancangan strategi, setup kempen, pengurusan dan pemantauan iklan di platform Meta (Facebook/Instagram) dan Google.
          </p>
          <h4 className="font-bold text-slate-900">2. Perbelanjaan Iklan</h4>
          <p>
            Semua caj perbelanjaan iklan (Ad Spend) adalah tanggungjawab terus klien dan dibayar terus kepada Meta / Google menggunakan akaun pengiklanan klien.
          </p>
          <h4 className="font-bold text-slate-900">3. Pemilikan Akaun</h4>
          <p>
            Semua akaun iklan, pixel, data analitik dan bahan promosi kekal sebagai hak milik penuh klien.
          </p>
        </div>
      )
    },
    adpolicy: {
      title: 'Polisi Pengiklanan',
      icon: ShieldCheck,
      body: (
        <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
          <p>
            Tumbuh Digital mematuhi sepenuhnya garisan panduan pengiklanan rasmi Meta Ads Policy dan Google Ads Policy.
          </p>
          <h4 className="font-bold text-slate-900">1. Kebenaran Bahan & Produk</h4>
          <p>
            Kami tidak menerima kempen pengiklanan untuk produk atau servis yang menyalahi undang-undang Malaysia, skim cepat kaya, perjudian, kandungan dewasa atau klaim perubatan tidak sah.
          </p>
          <h4 className="font-bold text-slate-900">2. Penafian Jaminan Jualan</h4>
          <p>
            Prestasi kempen pengiklanan dipengaruhi oleh pelbagai faktor pasaran, tawaran produk dan daya saing. Walaupun kami menguruskan iklan secara profesional berasaskan data, kami tidak menjamin angka jualan tertentu secara tidak realistik.
          </p>
        </div>
      )
    }
  };

  const current = content[type];
  const Icon = current.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative space-y-6 border border-slate-100 max-h-[85vh] overflow-y-auto">
        
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-green-100 text-green-700 flex items-center justify-center">
            <Icon className="w-5 h-5" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">{current.title}</h3>
        </div>

        <div>{current.body}</div>

        <div className="pt-4 border-t border-slate-100 text-right">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs sm:text-sm transition-colors"
          >
            Faham & Tutup
          </button>
        </div>

      </div>
    </div>
  );
};
