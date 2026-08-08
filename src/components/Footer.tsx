import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { Logo } from './Logo';
import {
  WHATSAPP_DISPLAY,
  EMAIL_ADDRESS,
  LOCATION_ADDRESS,
  OPERATING_HOURS,
  getWhatsAppLink
} from '../data/contentData';

interface FooterProps {
  onOpenLegal: (type: 'privacy' | 'terms' | 'adpolicy') => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegal }) => {
  const navLinks = [
    { name: 'Utama', href: '#hero' },
    { name: 'Servis', href: '#servis' },
    { name: 'Cara Kerja', href: '#cara-kerja' },
    { name: 'Pakej', href: '#pakej' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Hubungi', href: '#hubungi' }
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-900">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <a href="#hero" className="inline-block group">
              <Logo variant="dark" size="lg" />
            </a>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Tumbuh Digital membantu perniagaan mendapatkan lebih banyak peluang melalui pengurusan Facebook Ads dan Google Ads yang terancang.
            </p>

            <div className="pt-2 text-xs text-slate-400 space-y-1">
              <p className="font-semibold text-slate-300">Pendaftaran Syarikat:</p>
              <p>Tumbuh Digital Media Sdn. Bhd. (202601098765-X)</p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Navigasi Utama</h4>
            <ul className="space-y-2 text-sm">
              {navLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="hover:text-green-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Maklumat Hubungan</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                <span>WhatsApp: <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="text-white hover:text-green-400 font-medium">{WHATSAPP_DISPLAY}</a></span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                <span>E-mel: <a href={`mailto:${EMAIL_ADDRESS}`} className="text-white hover:text-green-400 font-medium">{EMAIL_ADDRESS}</a></span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                <span>Lokasi: {LOCATION_ADDRESS}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                <span>Waktu Operasi: {OPERATING_HOURS}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar: Legal & Copyright */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 Tumbuh Digital. Hak cipta terpelihara.</p>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-green-400 transition-colors"
            >
              Polisi Privasi
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-green-400 transition-colors"
            >
              Terma Perkhidmatan
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => onOpenLegal('adpolicy')}
              className="hover:text-green-400 transition-colors"
            >
              Polisi Pengiklanan
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
