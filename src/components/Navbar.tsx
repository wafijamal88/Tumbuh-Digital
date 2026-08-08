import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, MessageSquare } from 'lucide-react';
import { getWhatsAppLink } from '../data/contentData';
import { Logo } from './Logo';

interface NavbarProps {
  onOpenConsultation?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultation }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Active section detection
      const sections = ['hero', 'servis', 'cara-kerja', 'pakej', 'portfolio', 'faq', 'hubungi'];
      const scrollPosition = window.scrollY + 120;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Utama', href: '#hero', id: 'hero' },
    { name: 'Servis', href: '#servis', id: 'servis' },
    { name: 'Cara Kerja', href: '#cara-kerja', id: 'cara-kerja' },
    { name: 'Pakej', href: '#pakej', id: 'pakej' },
    { name: 'Portfolio', href: '#portfolio', id: 'portfolio' },
    { name: 'FAQ', href: '#faq', id: 'faq' },
    { name: 'Hubungi', href: '#hubungi', id: 'hubungi' }
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100 py-3'
          : 'bg-white/80 backdrop-blur-sm py-4 border-b border-slate-100'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          className="group focus:outline-none focus:ring-2 focus:ring-green-600 rounded-lg p-1"
        >
          <Logo size="md" />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  isActive
                    ? 'text-green-600 bg-green-50 font-semibold'
                    : 'text-slate-600 hover:text-green-600 hover:bg-slate-50'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Action Button */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href={getWhatsAppLink('Halo Tumbuh Digital, saya nak sesi konsultasi percuma.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold text-sm shadow-md shadow-green-600/20 hover:shadow-lg hover:shadow-green-600/30 transition-all transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2"
          >
            <MessageSquare className="w-4 h-4 fill-white/20" />
            <span>Konsultasi Percuma</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Togol menu navigasi"
          className="lg:hidden p-2.5 rounded-xl text-slate-700 hover:text-green-600 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-green-600"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-2 animate-in fade-in slide-in-from-top-2 duration-200 shadow-xl">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-4 py-3 text-base font-medium rounded-xl transition-colors ${
                    isActive
                      ? 'text-green-600 bg-green-50 font-semibold'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-green-600'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </div>
          <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
            <a
              href={getWhatsAppLink('Halo Tumbuh Digital, saya nak sesi konsultasi percuma.')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-green-600 text-white font-semibold text-base shadow-md shadow-green-600/20 active:bg-green-700"
            >
              <MessageSquare className="w-5 h-5" />
              <span>Konsultasi Percuma via WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
