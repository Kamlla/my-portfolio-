import type {
  BenefitItem,
  ContactDetails,
  PricingPackage,
  ProcessStep,
  ProjectCategory,
  ProjectItem,
  ServiceItem,
  SkillItem,
  TestimonialItem,
} from '../types/portfolio';

export const HERO_WORKSPACE_IMAGE =
  '/src/assets/images/hero_developer_workspace_1797649730726.jpg';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Business Websites',
  'E-commerce Websites',
  'Personal Portfolios',
  'Landing Pages',
  'Restaurant Websites',
  'Agency Websites',
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'Business Website Development',
    description:
      'Structured multi-page websites that clearly present your services, build immediate trust, and make it easy for prospective clients to get in touch.',
    iconName: 'building',
    spanWide: true,
  },
  {
    index: '02',
    title: 'E-commerce Website Development',
    description:
      'Organized product catalogs, clear navigation, smooth mobile shopping flows, and checkout-ready storefronts tailored to your brand.',
    iconName: 'shopping-bag',
  },
  {
    index: '03',
    title: 'Portfolio Website Development',
    description:
      'Clean, media-first showcases for freelancers, designers, photographers, and founders who want their work to speak with clarity.',
    iconName: 'user-square',
  },
  {
    index: '04',
    title: 'Landing Page Design',
    description:
      'Focused single-page layouts built around one clear offer, concise messaging, and friction-free lead capture forms.',
    iconName: 'layout',
  },
  {
    index: '05',
    title: 'WordPress Website Development',
    description:
      'Custom-styled WordPress sites designed so you can easily edit text, publish updates, and manage pages without technical headaches.',
    iconName: 'globe',
  },
  {
    index: '06',
    title: 'Website Redesign and Optimization',
    description:
      'Refresh outdated websites with modern visual hierarchy, cleaner code, improved mobile usability, and faster page loading.',
    iconName: 'refresh',
    spanWide: true,
  },
  {
    index: '07',
    title: 'Responsive Website Development',
    description:
      'Fluid layouts tested across phones, tablets, laptops, and wide desktop screens so every visitor gets a consistent experience.',
    iconName: 'smartphone',
  },
  {
    index: '08',
    title: 'Website Maintenance and Support',
    description:
      'Ongoing updates, content edits, layout fixes, and routine checks to keep your website running smoothly after launch.',
    iconName: 'shield',
  },
];

// Listed honestly as core technologies & capabilities without unconfirmed years or arbitrary percentages.
export const SKILLS: SkillItem[] = [
  {
    name: 'HTML5',
    focusArea: 'Semantic Markup',
    description: 'Accessible, well-structured page foundations that search engines and screen readers parse cleanly.',
    category: 'Core Web',
  },
  {
    name: 'CSS3',
    focusArea: 'Layout & Styling',
    description: 'Modern Flexbox, Grid, responsive typography, clean transitions, and light/dark theme styling.',
    category: 'Core Web',
  },
  {
    name: 'JavaScript',
    focusArea: 'Interactivity',
    description: 'Interactive navigation, filtering, dynamic UI state, form validation, and smooth user flows.',
    category: 'Core Web',
  },
  {
    name: 'React',
    focusArea: 'Component Architecture',
    description: 'Reusable, maintainable interface components for fast single-page web applications and portfolios.',
    category: 'Frameworks & CMS',
  },
  {
    name: 'Tailwind CSS',
    focusArea: 'Design Systems',
    description: 'Consistent spacing scales, responsive utilities, and crisp light/dark color palettes.',
    category: 'Frameworks & CMS',
  },
  {
    name: 'WordPress',
    focusArea: 'Content Management',
    description: 'Practical business websites and editable page setups tailored for non-technical site owners.',
    category: 'Frameworks & CMS',
  },
  {
    name: 'Responsive Web Design',
    focusArea: 'Mobile-First Layouts',
    description: 'Comfortable reading, clear tap targets, and zero horizontal overflow across device sizes.',
    category: 'Quality & Craft',
  },
  {
    name: 'UI/UX Design',
    focusArea: 'Clarity & Usability',
    description: 'Thoughtful visual hierarchy, clear calls to action, and intuitive navigation flows.',
    category: 'Quality & Craft',
  },
  {
    name: 'SEO Fundamentals',
    focusArea: 'Search Readiness',
    description: 'Clean headings, meta descriptions, OpenGraph cards, structured data, and descriptive image alt text.',
    category: 'Quality & Craft',
  },
  {
    name: 'Website Optimization',
    focusArea: 'Speed & Polish',
    description: 'Asset sizing, lean CSS/JS delivery, smooth loading behavior, and reduced layout shift.',
    category: 'Quality & Craft',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sample-business',
    title: 'Northbridge Advisory Concept',
    category: 'Business Websites',
    shortDescription:
      'Sample corporate consulting website showcasing structured service pages, clear inquiry paths, and responsive layout.',
    fullDescription:
      'This concept demonstrates how a growing advisory or B2B company can organize its core services, methodology, and inquiry call-to-action into a calm, authoritative web presence that works equally well on desktop and mobile.',
    technologies: ['React', 'Tailwind CSS', 'Responsive Design', 'SEO Setup'],
    deliverables: ['Home & Services layout', 'Structured consultation form', 'Mobile navigation', 'On-page SEO tags'],
    sampleLabel: 'Sample Project',
    imageUrl: '/src/assets/images/project_business_web_1797649730231.jpg',
    imageAlt: 'Laptop showing a clean business consulting sample website on a stone pedestal',
    previewType: 'image',
    demoHeadline: 'Strategic guidance for growing businesses.',
    demoSubheadline: 'Clear service documentation, transparent engagement steps, and a friction-free consultation booking form.',
    demoCta: 'Schedule a Call',
    demoAccent: '#1E3A8A',
    demoSections: ['Core Advisory Services', 'Industry Focus Areas', 'Three-Step Engagement Model', 'Consultation Request'],
  },
  {
    id: 'sample-ecommerce',
    title: 'Atelier Storefront Concept',
    category: 'E-commerce Websites',
    shortDescription:
      'Sample minimalist online store with organized product grids, category filtering, and tablet-friendly shopping flow.',
    fullDescription:
      'A clean storefront concept illustrating how independent apparel, decor, or specialty retail brands can showcase photography without visual clutter while keeping prices, categories, and cart actions effortless to scan.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS'],
    deliverables: ['Product grid layout', 'Category filter bar', 'Responsive tablet & mobile view', 'Quick-inquiry cart UI'],
    sampleLabel: 'Sample Project',
    imageUrl: '/src/assets/images/project_ecommerce_web_1797649730479.jpg',
    imageAlt: 'Desktop monitor and tablet displaying a minimalist e-commerce storefront concept',
    previewType: 'image',
    demoHeadline: 'Thoughtful essentials for everyday living.',
    demoSubheadline: 'Balanced catalog photography, clean pricing typography, and responsive browsing across phones and tablets.',
    demoCta: 'Browse Collection',
    demoAccent: '#18181B',
    demoSections: ['Featured Collection Grid', 'Category Navigation', 'Material & Sizing Guide', 'Shipping & Support Info'],
  },
  {
    id: 'sample-portfolio',
    title: 'Monograph Creative Portfolio',
    category: 'Personal Portfolios',
    shortDescription:
      'Sample typographic portfolio crafted for visual designers, photographers, and independent creatives.',
    fullDescription:
      'Built to let visual work take center stage, this sample layout combines confident editorial typography with a spacious monochrome grid and accessible project detail views.',
    technologies: ['React', 'Tailwind CSS', 'UI/UX Design', 'Optimization'],
    deliverables: ['Editorial hero section', 'Filterable gallery grid', 'Project detail modal', 'Direct contact links'],
    sampleLabel: 'Sample Project',
    imageUrl: '/src/assets/images/project_portfolio_web_1797649731064.jpg',
    imageAlt: 'Silver laptop on a dark desk displaying a minimalist typographic portfolio website',
    previewType: 'image',
    demoHeadline: 'Selected visual direction & editorial work.',
    demoSubheadline: 'A distraction-free monochrome gallery putting photography and craft at the center of attention.',
    demoCta: 'View Selected Work',
    demoAccent: '#111827',
    demoSections: ['Curated Gallery Grid', 'About the Practice', 'Exhibition & Press Index', 'Booking & Representation'],
  },
  {
    id: 'sample-landing',
    title: 'Flowline Product Launch Page',
    category: 'Landing Pages',
    shortDescription:
      'Sample conversion-focused startup landing page with crisp hierarchy, value sections, and lead capture CTA.',
    fullDescription:
      'Designed around one clear objective, this sample landing page shows how startups and solo founders can explain a product quickly, answer common objections, and guide visitors toward a single primary action.',
    technologies: ['React', 'Tailwind CSS', 'SEO Fundamentals', 'Performance'],
    deliverables: ['Above-the-fold hero CTA', 'Feature overview blocks', 'FAQ & trust structure', 'Validated lead form'],
    sampleLabel: 'Sample Project',
    imageUrl: '/src/assets/images/project_landing_page_1797649730672.jpg',
    imageAlt: 'Minimalist studio display showcasing a startup product landing page layout',
    previewType: 'image',
    demoHeadline: 'Organize team workflows without the clutter.',
    demoSubheadline: 'One focused page highlighting core capabilities, transparent pricing, and fast onboarding.',
    demoCta: 'Get Started',
    demoAccent: '#1D4ED8',
    demoSections: ['Clear Value Proposition', 'Three Core Workflows', 'Plan Comparison', 'Waitlist & Demo Form'],
  },
  {
    id: 'sample-restaurant',
    title: 'Harvest Table Dining Concept',
    category: 'Restaurant Websites',
    shortDescription:
      'Sample restaurant website featuring moody culinary framing, structured menus, and mobile reservation access.',
    fullDescription:
      'A hospitality-focused concept built for cafes, bistros, and fine dining spaces where guests primarily visit on mobile to check the menu, hours, location, and table reservation details.',
    technologies: ['HTML5', 'CSS3', 'WordPress', 'Responsive Design'],
    deliverables: ['Visual dining hero', 'Scannable menu layout', 'Location & hours section', 'Table reservation prompt'],
    sampleLabel: 'Sample Project',
    imageUrl: '/src/assets/images/project_restaurant_web_1797649731440.jpg',
    imageAlt: 'Desktop display and tablet showing an artisanal restaurant website concept',
    previewType: 'image',
    demoHeadline: 'Seasonal ingredients, prepared over open flame.',
    demoSubheadline: 'Effortless menu browsing on desktop and mobile with direct hours, directions, and reservation details.',
    demoCta: 'Reserve a Table',
    demoAccent: '#78350F',
    demoSections: ['Seasonal Dinner Menu', 'Chef Story & Sourcing', 'Opening Hours & Map', 'Private Dining Inquiry'],
  },
  {
    id: 'sample-agency',
    title: 'Meridian Digital Studio Concept',
    category: 'Agency Websites',
    shortDescription:
      'Sample creative and development agency website built with bold grid rhythm, service index, and brief intake flow.',
    fullDescription:
      'An interactive layout concept tailored for boutique agencies and digital teams who need a sharp presentation of capabilities, work cadence, and client project intake without heavy visual noise.',
    technologies: ['React', 'JavaScript', 'Tailwind CSS', 'UI/UX Design'],
    deliverables: ['Agency overview hero', 'Numbered capability list', 'Interactive project brief form', 'Theme-ready layout'],
    sampleLabel: 'Sample Project',
    imageAlt: 'Custom architectural web interface preview for a digital studio agency concept',
    previewType: 'agency-mockup',
    demoHeadline: 'Design and web engineering for modern brands.',
    demoSubheadline: 'Clear capabilities, structured discovery process, and direct project briefing for founders and marketing leads.',
    demoCta: 'Start a Project Brief',
    demoAccent: '#1D4ED8',
    demoSections: ['Studio Capabilities Index', 'Selected Concept Work', 'Collaboration Timeline', 'Project Brief Intake'],
  },
];

export const WHY_CHOOSE_ME: BenefitItem[] = [
  {
    title: 'Modern and Professional Design',
    description: 'Clean visual hierarchy and balanced spacing that make your brand look credible from the first second.',
  },
  {
    title: 'Mobile-Friendly Websites',
    description: 'Layouts built to look sharp and feel effortless on phones, tablets, laptops, and large monitors.',
  },
  {
    title: 'Fast Loading Speed',
    description: 'Lean structure and right-sized assets help your pages load smoothly on everyday mobile connections.',
  },
  {
    title: 'SEO-Friendly Structure',
    description: 'Semantic HTML headings, descriptive metadata, and clean architecture designed for search visibility.',
  },
  {
    title: 'Affordable Pricing',
    description: 'Honest, transparent starting packages sized thoughtfully for independent businesses and startups.',
  },
  {
    title: 'On-Time Delivery',
    description: 'Clear milestones and realistic timelines so you always know what is being built and when it launches.',
  },
  {
    title: 'Client-Focused Solutions',
    description: 'Every page decision centers on your goals, your audience, and the actions you want visitors to take.',
  },
  {
    title: 'Reliable Support',
    description: 'Straightforward post-launch help for updates, adjustments, and keeping everything running smoothly.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Project Discussion',
    description: 'We connect via email, WhatsApp, or call to talk through your business, goals, and target timeline.',
    outcome: 'Shared vision & scope outline',
  },
  {
    number: '02',
    title: 'Understanding Client Requirements',
    description: 'We confirm the required pages, content, reference styles, features, and any third-party tools needed.',
    outcome: 'Clear page plan & quote',
  },
  {
    number: '03',
    title: 'Website Design',
    description: 'I shape the visual direction, typography, layout rhythm, and responsive page structure for your review.',
    outcome: 'Approved visual direction',
  },
  {
    number: '04',
    title: 'Website Development',
    description: 'The approved design is built into clean, responsive code with interactive controls and working forms.',
    outcome: 'Interactive staging site',
  },
  {
    number: '05',
    title: 'Testing and Optimization',
    description: 'Every link, form, breakpoint, heading, and image is checked for speed, accessibility, and polish.',
    outcome: 'Quality-checked launch candidate',
  },
  {
    number: '06',
    title: 'Final Delivery',
    description: 'Your website goes live with clean handoff guidance and optional ongoing maintenance support.',
    outcome: 'Published site & handover',
  },
];

export const DEFAULT_PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'basic',
    name: 'Basic Website',
    price: 2999,
    summary: 'Ideal for individuals, freelancers, and small local businesses establishing a clean online presence.',
    features: [
      'Up to 3 pages',
      'Responsive design',
      'Basic SEO setup',
      'Contact form',
    ],
    timelineNote: 'Estimated delivery depends on content readiness',
  },
  {
    id: 'business',
    name: 'Business Website',
    price: 5999,
    summary: 'Built for growing businesses and service providers ready to showcase offerings and generate leads.',
    features: [
      'Up to 6 pages',
      'Premium design',
      'Responsive layout',
      'SEO-friendly structure',
      'Contact form',
      'Social media integration',
    ],
    highlighted: true,
    timelineNote: 'Most requested starting package',
  },
  {
    id: 'premium',
    name: 'Premium Website',
    price: 9999,
    summary: 'Tailored for startups, stores, and ambitious brands needing expanded pages and custom functionality.',
    features: [
      'Up to 10 pages',
      'Premium UI/UX design',
      'Advanced functionality',
      'SEO setup',
      'Performance optimization',
      'Priority support',
    ],
    timelineNote: 'Custom scope confirmed before kickoff',
  },
];

export const PLACEHOLDER_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'placeholder-1',
    quote:
      'Replace this slot with a genuine quote describing how your new website helped clarify your business offerings and made reaching out easier for customers.',
    authorLabel: 'Client Name Placeholder',
    rolePlaceholder: 'Business Owner · Company Name',
    projectType: 'Business Website',
  },
  {
    id: 'placeholder-2',
    quote:
      'Replace this slot with verified client feedback about communication, design quality, mobile usability, and timely delivery during the project.',
    authorLabel: 'Client Name Placeholder',
    rolePlaceholder: 'Founder · Startup or Brand',
    projectType: 'Landing Page',
  },
  {
    id: 'placeholder-3',
    quote:
      'Replace this slot with an authentic review highlighting post-launch support, page speed, or how smoothly visitors browse products on mobile.',
    authorLabel: 'Client Name Placeholder',
    rolePlaceholder: 'Store Manager · Retail Brand',
    projectType: 'E-commerce Website',
  },
];

export const DEFAULT_CONTACT_DETAILS: ContactDetails = {
  email: 'kaisardar321@gmail.com',
  whatsappDisplay: '+91 76870 72167',
  whatsappNumber: '917687072167',
  linkedinUrl: 'https://linkedin.com/in/your-profile',
  linkedinLabel: 'linkedin.com/in/your-profile',
  instagramUrl: 'https://instagram.com/your-handle',
  instagramLabel: '@your-handle',
  locationLabel: 'Available for remote projects worldwide',
  availabilityNote: 'Accepting new freelance projects',
};

export const PROJECT_TYPE_OPTIONS = [
  'Business Website',
  'E-commerce Website',
  'Portfolio Website',
  'Landing Page',
  'WordPress Website',
  'Website Redesign & Optimization',
  'Responsive Website',
  'Maintenance & Support',
  'Other / Custom',
];

export const BUDGET_OPTIONS = [
  'Under ₹3,000',
  '₹2,999 – ₹5,999',
  '₹5,999 – ₹9,999',
  '₹10,000 – ₹25,000',
  '₹25,000+',
  'To Be Discussed',
];
