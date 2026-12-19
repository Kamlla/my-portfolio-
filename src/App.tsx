import {useCallback, useEffect, useState} from 'react';
import {AboutServicesSection} from './components/AboutServicesSection';
import {ContactFooterSection} from './components/ContactFooterSection';
import {HeroSection} from './components/HeroSection';
import {Navbar} from './components/Navbar';
import {PricingTestimonialsSection} from './components/PricingTestimonialsSection';
import {SkillsPortfolioSection} from './components/SkillsPortfolioSection';
import {WhyProcessSection} from './components/WhyProcessSection';
import {DEFAULT_CONTACT_DETAILS, DEFAULT_PRICING_PACKAGES} from './data/portfolioData';
import type {ContactDetails, PricingPackage, ProjectItem} from './types/portfolio';

const STORAGE_THEME = 'ks_theme';
const STORAGE_PRICES = 'ks_pricing_v1';
const STORAGE_CONTACT = 'ks_contact_v1';

function loadInitialTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(STORAGE_THEME);
    if (saved === 'dark' || saved === 'light') return saved;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // ignore storage errors
  }
  return 'light';
}

function loadInitialPrices(): PricingPackage[] {
  try {
    const raw = localStorage.getItem(STORAGE_PRICES);
    if (!raw) return DEFAULT_PRICING_PACKAGES;
    const savedMap = JSON.parse(raw) as Record<string, number>;
    return DEFAULT_PRICING_PACKAGES.map((pkg) => {
      const override = savedMap[pkg.id];
      return typeof override === 'number' && Number.isFinite(override) && override >= 0
        ? {...pkg, price: Math.round(override)}
        : pkg;
    });
  } catch {
    return DEFAULT_PRICING_PACKAGES;
  }
}

function loadInitialContactDetails(): ContactDetails {
  try {
    const raw = localStorage.getItem(STORAGE_CONTACT);
    if (!raw) return DEFAULT_CONTACT_DETAILS;
    const parsed = JSON.parse(raw) as Partial<ContactDetails>;
    return {...DEFAULT_CONTACT_DETAILS, ...parsed};
  } catch {
    return DEFAULT_CONTACT_DETAILS;
  }
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(loadInitialTheme);
  const [packages, setPackages] = useState<PricingPackage[]>(loadInitialPrices);
  const [contactDetails, setContactDetails] = useState<ContactDetails>(loadInitialContactDetails);
  const [preselectedProjectType, setPreselectedProjectType] = useState('');
  const [preselectedBudget, setPreselectedBudget] = useState('');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_THEME, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const scrollToContact = useCallback(() => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }, []);

  const handleUpdatePrice = useCallback((id: string, nextPrice: number) => {
    setPackages((prev) => {
      const updated = prev.map((pkg) => (pkg.id === id ? {...pkg, price: nextPrice} : pkg));
      try {
        const priceMap: Record<string, number> = {};
        for (const item of updated) {
          priceMap[item.id] = item.price;
        }
        localStorage.setItem(STORAGE_PRICES, JSON.stringify(priceMap));
      } catch {
        // ignore storage errors
      }
      return updated;
    });
  }, []);

  const handleResetPrices = useCallback(() => {
    setPackages(DEFAULT_PRICING_PACKAGES);
    try {
      localStorage.removeItem(STORAGE_PRICES);
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleUpdateContactDetails = useCallback((next: ContactDetails) => {
    setContactDetails(next);
    try {
      localStorage.setItem(STORAGE_CONTACT, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleResetContactDetails = useCallback(() => {
    setContactDetails(DEFAULT_CONTACT_DETAILS);
    try {
      localStorage.removeItem(STORAGE_CONTACT);
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleSelectPackage = useCallback(
    (pkg: PricingPackage) => {
      if (pkg.id === 'basic') {
        setPreselectedProjectType('Business Website');
        setPreselectedBudget('₹2,999 – ₹5,999');
      } else if (pkg.id === 'business') {
        setPreselectedProjectType('Business Website');
        setPreselectedBudget('₹5,999 – ₹9,999');
      } else {
        setPreselectedProjectType('E-commerce Website');
        setPreselectedBudget('₹10,000 – ₹25,000');
      }
      scrollToContact();
    },
    [scrollToContact],
  );

  const handleRequestSimilarProject = useCallback(
    (project: ProjectItem) => {
      const categoryToType: Record<ProjectItem['category'], string> = {
        'Business Websites': 'Business Website',
        'E-commerce Websites': 'E-commerce Website',
        'Personal Portfolios': 'Portfolio Website',
        'Landing Pages': 'Landing Page',
        'Restaurant Websites': 'Business Website',
        'Agency Websites': 'Business Website',
      };
      setPreselectedProjectType(categoryToType[project.category] || 'Other / Custom');
      scrollToContact();
    },
    [scrollToContact],
  );

  return (
    <div className="min-h-screen bg-[#FAFAFB] text-[#0B0F19] transition-colors duration-200 dark:bg-[#07090E] dark:text-[#F8FAFC]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#1D4ED8] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onNavigateHire={scrollToContact}
      />

      <main id="main-content">
        <HeroSection onHireClick={scrollToContact} />
        <AboutServicesSection />
        <SkillsPortfolioSection onRequestSimilar={handleRequestSimilarProject} />
        <WhyProcessSection />
        <PricingTestimonialsSection
          packages={packages}
          onUpdatePrice={handleUpdatePrice}
          onResetPrices={handleResetPrices}
          onSelectPackage={handleSelectPackage}
        />
        <ContactFooterSection
          contactDetails={contactDetails}
          onUpdateContactDetails={handleUpdateContactDetails}
          onResetContactDetails={handleResetContactDetails}
          preselectedProjectType={preselectedProjectType}
          preselectedBudget={preselectedBudget}
        />
      </main>
    </div>
  );
}
