import {
  Building2,
  Globe,
  LayoutTemplate,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  UserSquare2,
} from 'lucide-react';
import {SERVICES} from '../data/portfolioData';
import type {ServiceItem} from '../types/portfolio';

function ServiceIcon({name}: {name: ServiceItem['iconName']}) {
  const iconProps = {className: 'h-5 w-5', strokeWidth: 1.75, 'aria-hidden': true as const};
  switch (name) {
    case 'building':
      return <Building2 {...iconProps} />;
    case 'shopping-bag':
      return <ShoppingBag {...iconProps} />;
    case 'user-square':
      return <UserSquare2 {...iconProps} />;
    case 'layout':
      return <LayoutTemplate {...iconProps} />;
    case 'globe':
      return <Globe {...iconProps} />;
    case 'refresh':
      return <RefreshCw {...iconProps} />;
    case 'smartphone':
      return <Smartphone {...iconProps} />;
    case 'shield':
      return <ShieldCheck {...iconProps} />;
  }
}

const ABOUT_PILLARS = [
  {
    index: '01',
    title: 'Development Approach',
    description:
      'Every project starts by understanding your audience and business objective before writing a single line of code. Structure, readability, and clear calls to action guide every design decision.',
  },
  {
    index: '02',
    title: 'Commitment to Quality',
    description:
      'Clean semantic markup, balanced spacing, responsive layouts, and thoughtful performance optimization ensure your website feels reliable and refined on every modern device.',
  },
  {
    index: '03',
    title: 'Client Satisfaction Focus',
    description:
      'You receive straightforward communication, transparent progress updates, and dependable support from initial discussion through launch and future updates.',
  },
];

export function AboutServicesSection() {
  return (
    <>
      {/* About Me Section */}
      <section
        id="about"
        className="border-b border-[#E5E7EB] bg-white py-20 sm:py-24 dark:border-[#1F2937] dark:bg-[#0B0F17]"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                About Kailash Sardar
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#0B0F19] sm:text-4xl dark:text-[#F8FAFC]">
                About Me
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#4B5563] dark:text-[#94A3B8]">
                I&rsquo;m Kailash Sardar, a passionate freelance website developer. I specialize in creating modern, professional, responsive, and user-friendly websites. My goal is to help businesses establish a strong online presence through creative design and powerful web solutions.
              </p>
              <div className="mt-8 border-t border-[#E5E7EB] pt-6 text-sm text-[#4B5563] dark:border-[#1F2937] dark:text-[#94A3B8]">
                <p className="font-medium text-[#0B0F19] dark:text-[#F8FAFC]">
                  Working with businesses, startups, and independent founders
                </p>
                <p className="mt-1">
                  Whether you are launching your first website or replacing an outdated one, I focus on practical web experiences that earn visitor trust.
                </p>
              </div>
            </div>

            <div className="divide-y divide-[#E5E7EB] lg:col-span-7 dark:divide-[#1F2937]">
              {ABOUT_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="grid grid-cols-1 gap-2 py-7 first:pt-0 last:pb-0 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="font-mono text-xs font-medium text-[#6B7280] tabular-nums sm:col-span-2 sm:pt-1 dark:text-[#64748B]">
                    {pillar.index}.
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-lg font-semibold text-[#0B0F19] dark:text-[#F8FAFC]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 max-w-prose text-sm leading-relaxed text-[#4B5563] sm:text-[15px] dark:text-[#94A3B8]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section
        id="services"
        className="border-b border-[#E5E7EB] bg-[#FAFAFB] py-20 sm:py-24 dark:border-[#1F2937] dark:bg-[#07090E]"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
              Web Development Services
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#0B0F19] sm:text-4xl dark:text-[#F8FAFC]">
              My Services
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4B5563] dark:text-[#94A3B8]">
              Practical, tailored website solutions covering everything from first-time business websites to ongoing maintenance and speed improvements.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <article
                key={service.index}
                className={`group flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-6 transition-colors duration-200 hover:border-[#1D4ED8]/40 dark:border-[#1F2937] dark:bg-[#0F141E] dark:hover:border-[#3B82F6]/50 ${
                  service.spanWide ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1D4ED8] transition-colors duration-150 group-hover:bg-[#1D4ED8] group-hover:text-white dark:bg-[#172554]/70 dark:text-[#60A5FA] dark:group-hover:bg-[#3B82F6] dark:group-hover:text-[#07090E]">
                      <ServiceIcon name={service.iconName} />
                    </span>
                    <span className="font-mono text-xs font-medium text-[#6B7280] tabular-nums dark:text-[#64748B]">
                      {service.index}.
                    </span>
                  </div>

                  <h3 className="font-display mt-6 text-lg font-semibold tracking-tight text-[#0B0F19] dark:text-[#F8FAFC]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 max-w-prose text-sm leading-relaxed text-[#4B5563] dark:text-[#94A3B8]">
                    {service.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
