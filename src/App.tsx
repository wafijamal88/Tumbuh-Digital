import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustBar } from './components/TrustBar';
import { ProblemSection } from './components/ProblemSection';
import { IntroSection } from './components/IntroSection';
import { ServicesSection } from './components/ServicesSection';
import { PlatformComparison } from './components/PlatformComparison';
import { AdvantagesSection } from './components/AdvantagesSection';
import { WorkProcessSection } from './components/WorkProcessSection';
import { IndustrySection } from './components/IndustrySection';
import { PackagesSection } from './components/PackagesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ConsultationFormSection } from './components/ConsultationFormSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { FloatingButtons } from './components/FloatingButtons';
import { CookieBanner } from './components/CookieBanner';
import { LegalModal } from './components/LegalModal';

export default function App() {
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | 'adpolicy' | null>(null);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans overflow-x-hidden selection:bg-green-100 selection:text-green-900">
      {/* Sticky Top Header */}
      <Navbar />

      {/* Main Content Layout */}
      <main>
        {/* 1. Hero Section with Interactive Analytics Dashboard */}
        <Hero />

        {/* 2. Platform Trust Bar */}
        <TrustBar />

        {/* 3. Client Pain Points / Problems */}
        <ProblemSection />

        {/* 4. Intro: More Than Just Boost Button */}
        <IntroSection />

        {/* 5. 6 Core Digital Marketing Services */}
        <ServicesSection />

        {/* 6. Facebook Ads vs Google Ads Comparison & Discovery Quiz */}
        <PlatformComparison />

        {/* 7. Why Tumbuh Digital (Dark Blue Section) */}
        <AdvantagesSection />

        {/* 8. 6-Step Systematized Work Process */}
        <WorkProcessSection />

        {/* 9. 10 Business Sectors Served */}
        <IndustrySection />

        {/* 10. Pricing & Service Packages */}
        <PackagesSection />

        {/* 11. Sample Portfolio & Case Studies */}
        <PortfolioSection />

        {/* 12. Testimonials Section */}
        <TestimonialsSection />

        {/* 13. Consultation Prospect Form with Validation & WhatsApp handoff */}
        <ConsultationFormSection />

        {/* 14. Detailed FAQ Accordion */}
        <FaqSection />

        {/* 15. Closing Green Gradient CTA */}
        <FinalCtaSection />
      </main>

      {/* Footer with Contact & Legal */}
      <Footer onOpenLegal={(type) => setLegalModalType(type)} />

      {/* Sticky Floating Action Triggers */}
      <FloatingButtons />

      {/* Cookie Banner */}
      <CookieBanner />

      {/* Legal Modals */}
      <LegalModal type={legalModalType} onClose={() => setLegalModalType(null)} />
    </div>
  );
}
