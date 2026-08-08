import React, { useState } from 'react';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  ShieldCheck,
  Clock,
  Sparkles,
  Loader2
} from 'lucide-react';
import { ConsultationFormData } from '../types';
import { WHATSAPP_NUMBER } from '../data/contentData';

export const ConsultationFormSection: React.FC = () => {
  const [formData, setFormData] = useState<ConsultationFormData>({
    name: '',
    businessName: '',
    whatsapp: '',
    businessType: 'Klinik / Servis Tempatan',
    platform: 'Kedua-duanya',
    budget: 'RM1,000–RM3,000',
    mainProblem: '',
    campaignObjective: '',
    consent: true
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Sila masukkan nama penuh anda.';
    }

    if (!formData.businessName.trim()) {
      newErrors.businessName = 'Sila masukkan nama bisnes/syarikat anda.';
    }

    if (!formData.whatsapp.trim()) {
      newErrors.whatsapp = 'Sila masukkan nombor WhatsApp.';
    } else if (!/^[0-9+--\s]{8,15}$/.test(formData.whatsapp.trim())) {
      newErrors.whatsapp = 'Sila masukkan format nombor telefon yang sah (contoh: 0123456789).';
    }

    if (!formData.consent) {
      newErrors.consent = 'Sila tanda persetujuan untuk kami hubungi anda.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate API request processing
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  // Build pre-filled WhatsApp text from form data for instant handoff
  const generateWaText = () => {
    return `Halo Tumbuh Digital, saya telah mengisi borang permohonan konsultasi:
*Nama:* ${formData.name}
*Syarikat:* ${formData.businessName}
*WhatsApp:* ${formData.whatsapp}
*Jenis Bisnes:* ${formData.businessType}
*Platform Minat:* ${formData.platform}
*Anggaran Bajet:* ${formData.budget}
*Masalah Utama:* ${formData.mainProblem || 'Tiada'}
*Objektif Kempen:* ${formData.campaignObjective || 'Mendapatkan prospek WhatsApp'}`;
  };

  const directWaUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(generateWaText())}`;

  return (
    <section id="hubungi" className="py-16 lg:py-24 bg-white border-b border-slate-100 relative">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Context & Guarantees */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-green-100 text-green-800 text-xs sm:text-sm font-semibold">
              <Sparkles className="w-4 h-4 text-green-600" />
              <span>Sesi Konsultasi Percuma</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Mahukan Cadangan Strategi Untuk Bisnes Anda?
            </h2>

            <p className="text-base text-slate-600 leading-relaxed font-normal">
              Ceritakan sedikit tentang bisnes anda. Pasukan Tumbuh Digital akan menilai keperluan anda dan mencadangkan platform pengiklanan yang sesuai.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100">
                <ShieldCheck className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Perbincangan Bebas Risiko</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Tiada sebarang ikatan kontrak atau paksaan pembelian semasa sesi analisis awal.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100">
                <Clock className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Respon Pantas Waktu Operasi</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Pasukan kami akan menghubungi anda melalui WhatsApp dalam tempoh 24 jam waktu bekerja.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100">
                <MessageSquare className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Atau Terus WhatsApp Kami</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Ingin jawapan segera? Klik butang WhatsApp di bawah untuk perbualan langsung.</p>
                  <a
                    href="https://wa.me/60123456789?text=Halo%20Tumbuh%20Digital,%20saya%20nak%20bertanya%20mengenai%20servis%20pengiklanan."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-green-700 hover:underline mt-2"
                  >
                    <span>Terus WhatsApp Pegawai Strategi</span> &rarr;
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Form or Success Card */}
          <div className="lg:col-span-7 bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-md">
            
            {isSubmitted ? (
              /* Success Screen */
              <div className="text-center py-8 space-y-6 animate-in fade-in zoom-in-95 duration-300">
                <div className="w-16 h-16 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-slate-900">
                    Permohonan Konsultasi Diterima!
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Terima kasih, <strong>{formData.name}</strong>. Maklumat bisnes anda ({formData.businessName}) telah selamat didaftarkan.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-slate-200 text-left space-y-2 text-xs text-slate-600">
                  <p className="font-bold text-slate-800">Langkah Seterusnya:</p>
                  <p>1. Pegawai Tumbuh Digital akan menilai profil bisnes anda.</p>
                  <p>2. Kami akan menghantar mesej semakan ke nombor WhatsApp: <strong>{formData.whatsapp}</strong>.</p>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row gap-3">
                  <a
                    href={directWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold text-sm shadow-md shadow-green-600/20"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Teruskan Perbualan via WhatsApp Sekarang</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({
                        name: '',
                        businessName: '',
                        whatsapp: '',
                        businessType: 'Klinik / Servis Tempatan',
                        platform: 'Kedua-duanya',
                        budget: 'RM1,000–RM3,000',
                        mainProblem: '',
                        campaignObjective: '',
                        consent: true
                      });
                    }}
                    className="px-5 py-3.5 rounded-xl bg-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-300 transition-colors"
                  >
                    Hantar Borang Baru
                  </button>
                </div>

              </div>
            ) : (
              /* Actual Form */
              <form onSubmit={handleSubmit} className="space-y-5">
                
                <div className="border-b border-slate-200 pb-4">
                  <h3 className="text-xl font-bold text-slate-900">
                    Borang Permohonan Konsultasi
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Sila isi maklumat asas di bawah (* Wajib diisi).
                  </p>
                </div>

                {/* Name & Business Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Nama Penuh *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Contoh: Ahmad Razak"
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white focus:outline-none focus:ring-2 ${
                        errors.name ? 'border-red-500 focus:ring-red-200' : 'border-slate-300 focus:ring-green-500/30 focus:border-green-600'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-[11px] text-red-500 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Nama Bisnes / Syarikat *
                    </label>
                    <input
                      type="text"
                      value={formData.businessName}
                      onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                      placeholder="Contoh: Klinik Medisinar"
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white focus:outline-none focus:ring-2 ${
                        errors.businessName ? 'border-red-500 focus:ring-red-200' : 'border-slate-300 focus:ring-green-500/30 focus:border-green-600'
                      }`}
                    />
                    {errors.businessName && (
                      <p className="text-[11px] text-red-500 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.businessName}
                      </p>
                    )}
                  </div>
                </div>

                {/* WhatsApp & Business Type */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Nombor WhatsApp *
                    </label>
                    <input
                      type="tel"
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      placeholder="Contoh: 0123456789"
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white focus:outline-none focus:ring-2 ${
                        errors.whatsapp ? 'border-red-500 focus:ring-red-200' : 'border-slate-300 focus:ring-green-500/30 focus:border-green-600'
                      }`}
                    />
                    {errors.whatsapp && (
                      <p className="text-[11px] text-red-500 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.whatsapp}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Jenis Perniagaan
                    </label>
                    <select
                      value={formData.businessType}
                      onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-600"
                    >
                      <option value="Klinik / Servis Tempatan">Klinik / Pusat Rawatan / Servis Tempatan</option>
                      <option value="Pendidikan / Tadika">Pendidikan / Tadika / Pusat Tuisyen</option>
                      <option value="Hartanah / Pembina">Hartanah / Pemaju / Renovasi</option>
                      <option value="Automotif / Servis">Automotif / Servis Kereta</option>
                      <option value="Homestay / Pelancongan">Homestay / Pelancongan</option>
                      <option value="Servis Profesional">Servis Profesional (Peguam, Akauntan)</option>
                      <option value="E-dagang / Fesyen">E-dagang / Pakaian / Kecantikan</option>
                      <option value="Makanan & Minuman">Makanan & Minuman (F&B)</option>
                      <option value="Lain-lain">Lain-lain</option>
                    </select>
                  </div>
                </div>

                {/* Platform & Budget Selection */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Platform yang Diminati
                    </label>
                    <select
                      value={formData.platform}
                      onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-600"
                    >
                      <option value="Facebook Ads">Facebook & Instagram Ads</option>
                      <option value="Google Ads">Google Search & Display Ads</option>
                      <option value="Kedua-duanya">Kedua-duanya (Omnichannel)</option>
                      <option value="Belum pasti">Belum pasti (Perlukan Nasihat)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Anggaran Bajet Iklan Bulanan
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-600"
                    >
                      <option value="Bawah RM1,000">Bawah RM1,000</option>
                      <option value="RM1,000–RM3,000">RM1,000 – RM3,000</option>
                      <option value="RM3,001–RM5,000">RM3,001 – RM5,000</option>
                      <option value="Lebih RM5,000">Lebih RM5,000</option>
                    </select>
                  </div>
                </div>

                {/* Main Problem & Objective */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Masalah Utama Terkini (Jika ada)
                  </label>
                  <textarea
                    rows={2}
                    value={formData.mainProblem}
                    onChange={(e) => setFormData({ ...formData, mainProblem: e.target.value })}
                    placeholder="Contoh: Pernah jalankan iklan tapi kurang prospek WhatsApp..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Objektif Kempen Yang Diingini
                  </label>
                  <textarea
                    rows={2}
                    value={formData.campaignObjective}
                    onChange={(e) => setFormData({ ...formData, campaignObjective: e.target.value })}
                    placeholder="Contoh: Sasaran 100 prospek WhatsApp berkesualiti sebulan..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-600"
                  />
                </div>

                {/* Consent Checkbox */}
                <div className="pt-2">
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.consent}
                      onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                      className="mt-0.5 rounded border-slate-300 text-green-600 focus:ring-green-500"
                    />
                    <span className="text-xs text-slate-600 leading-tight">
                      Saya bersetuju untuk pihak Tumbuh Digital menghubungi saya melalui nombor WhatsApp yang diberikan untuk perbincangan konsultasi. *
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="text-[11px] text-red-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.consent}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-green-600 hover:bg-green-700 active:bg-green-800 text-white font-semibold text-base shadow-md shadow-green-600/20 transition-all disabled:opacity-70 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Sedang Mengirim Permohonan...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Hantar Permohonan Konsultasi</span>
                    </>
                  )}
                </button>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
