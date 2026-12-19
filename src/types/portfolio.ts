export type ProjectCategory =
  | 'All'
  | 'Business Websites'
  | 'E-commerce Websites'
  | 'Personal Portfolios'
  | 'Landing Pages'
  | 'Restaurant Websites'
  | 'Agency Websites';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  deliverables: string[];
  sampleLabel: string;
  imageUrl?: string;
  imageAlt: string;
  previewType: 'image' | 'agency-mockup';
  demoHeadline: string;
  demoSubheadline: string;
  demoCta: string;
  demoAccent: string;
  demoSections: string[];
}

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  iconName:
    | 'building'
    | 'shopping-bag'
    | 'user-square'
    | 'layout'
    | 'globe'
    | 'refresh'
    | 'smartphone'
    | 'shield';
  spanWide?: boolean;
}

export interface SkillItem {
  name: string;
  focusArea: string;
  description: string;
  category: 'Core Web' | 'Frameworks & CMS' | 'Quality & Craft';
}

export interface BenefitItem {
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  outcome: string;
}

export interface PricingPackage {
  id: string;
  name: string;
  price: number;
  summary: string;
  features: string[];
  highlighted?: boolean;
  timelineNote: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorLabel: string;
  rolePlaceholder: string;
  projectType: string;
}

export interface ContactDetails {
  email: string;
  whatsappDisplay: string;
  whatsappNumber: string;
  linkedinUrl: string;
  linkedinLabel: string;
  instagramUrl: string;
  instagramLabel: string;
  locationLabel: string;
  availabilityNote: string;
}
