import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {HERO_WORKSPACE_IMAGE} from '../data/portfolioData';
import {SafeImage} from './SafeImage';

interface HeroSectionProps {
  onHireClick: () => void;
}

const CAPABILITY_PILLARS = [
  {
    label: 'Responsive Layouts',
    detail: 'Desktop, tablet, and mobile ready',
  },
  {
    label: 'Clean UI & UX',
    detail: 'Clear visual hierarchy built to convert',
  },
  {
    label: 'SEO Fundamentals',
    detail: 'Structured metadata and semantic HTML',
  },
  {
    label: 'Transparent Pricing',
    detail: 'Packages starting at ₹2,999',
  },
];

const MARQUEE_ITEMS = [
  'Business Websites',
  'E-commerce Storefronts',
  'Personal Portfolios',
  'Landing Pages',
  'WordPress Sites',
  'Website Redesign',
  'Responsive Layouts',
  'SEO Foundations',
];

export function HeroSection({onHireClick}: HeroSectionProps) {
  return (
    <section id="top" className="hero-grid relative border-b border-[#E5E7EB] dark:border-[#1F2937]">
      <div className="mx-auto max-w-6xl px-5 pb-12 pt-12 sm:px-8 sm:pb-16 sm:pt-16 lg:pb-20 lg:pt-20">
        {/* Balanced 2-Column Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="mb-4 text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
              Freelance Website Developer · Available for new projects
            </p>

            <h1 className="font-display max-w-2xl text-[clamp(2.15rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#0B0F19] dark:text-[#F8FAFC]">
              Hi, I&rsquo;m Kailash Sardar &ndash; I Build Professional Websites That Grow Your Business.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#4B5563] sm:text-lg dark:text-[#94A3B8]">
              I help businesses, startups, and entrepreneurs build modern, responsive, and high-converting websites that turn visitors into customers.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#1D4ED8] px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] dark:bg-[#3B82F6] dark:text-[#07090E] dark:hover:bg-[#60A5FA]"
              >
                View My Projects
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onHireClick}
                className="inline-flex h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#D1D5DB] bg-white px-6 text-sm font-semibold text-[#0B0F19] transition-colors duration-150 hover:bg-[#F3F4F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] dark:border-[#334155] dark:bg-[#0F141E] dark:text-[#F8FAFC] dark:hover:bg-[#151C29]"
              >
                Hire Me
                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Developer Workspace Visual */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#E5E7EB]/40 sm:min-h-[360px] lg:min-h-[420px] dark:border-[#1F2937] dark:bg-[#0F141E]">
              <SafeImage
                src={HERO_WORKSPACE_IMAGE}
                alt="Clean minimalist web developer workspace desk with a laptop displaying a responsive website layout"
                fallbackTitle="Modern Web Development Studio"
                loading="eager"
                className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-5">
                <p className="text-xs font-medium text-white/85">
                  Modern web craft · Responsive across every screen
                </p>
                <p className="font-display mt-0.5 text-base font-semibold text-white">
                  Built for clarity, speed, and conversions
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Pillar Strip */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#E5E7EB] pt-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 dark:border-[#1F2937]">
          {CAPABILITY_PILLARS.map((pillar) => (
            <div key={pillar.label} className="space-y-1">
              <p className="font-display text-sm font-semibold text-[#0B0F19] dark:text-[#F8FAFC]">
                {pillar.label}
              </p>
              <p className="text-sm text-[#4B5563] tabular-nums dark:text-[#94A3B8]">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-t border-[#E5E7EB] bg-white/70 py-3.5 dark:border-[#1F2937] dark:bg-[#0F141E]/60"
      >
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap text-xs font-medium tracking-wide text-[#4B5563] dark:text-[#94A3B8]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
              <span>{item}</span>
              <span className="text-[#9CA3AF] dark:text-[#475569]">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
