export interface ServiceItem {
  id: string;
  icon: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
}

export interface ProblemItem {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export interface PlatformFeature {
  title: string;
  suitableFor: string[];
  ctaText: string;
  badge: string;
}

export interface AdvantageItem {
  icon: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  details: string;
}

export interface IndustryItem {
  icon: string;
  name: string;
}

export interface PricingPackage {
  id: string;
  name: string;
  tagline: string;
  isPopular?: boolean;
  features: string[];
  priceLabel: string;
  waMessage: string;
}

export interface CaseStudy {
  id: string;
  industry: string;
  objective: string;
  platforms: string[];
  duration: string;
  totalLeads: string;
  costPerLead: string;
  summary: string;
  roas?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  role: string;
  avatar: string;
  rating: number;
  comment: string;
}

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
  category: string;
}

export interface ConsultationFormData {
  name: string;
  businessName: string;
  whatsapp: string;
  businessType: string;
  platform: string;
  budget: string;
  mainProblem: string;
  campaignObjective: string;
  consent: boolean;
}
