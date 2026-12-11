import type { AppProject, Fact, LiveProject, Service } from '../types/content';

/* ------------------------------------------------------------------ */
/* Contact details (single source of truth)                            */
/* ------------------------------------------------------------------ */
export const contact = {
  whatsappHref: 'https://wa.me/917904853464',
  instagramHandle: '@clavartech',
  instagramHref: 'https://www.instagram.com/clavartech',
  formspreeId: 'mbdvjgke',
};

export const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/portfolio' },
  { label: 'Process', href: '/process' },
  { label: 'Contact', href: '/contact' },
];

/* ------------------------------------------------------------------ */
/* Facts: only figures already published on the previous site          */
/* ------------------------------------------------------------------ */
export const facts: Fact[] = [
  { value: '10+', label: 'Projects delivered across websites, stores and applications' },
  { value: '30d', label: 'Launch support included with every build' },
  { value: '<24h', label: 'Response time for active support clients' },
];

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */
export const services: Service[] = [
  {
    title: 'Website Development',
    summary: 'Business and WordPress websites',
    description:
      'Fast, search-friendly business websites that build trust and turn visitors into enquiries, custom-built or on WordPress with easy content management.',
    deliverables: ['Custom & WordPress', 'SEO foundations', 'CMS setup'],
    motif: 'web',
  },
  {
    title: 'Web Applications',
    summary: 'Portals, dashboards, booking systems',
    description:
      'Browser-based products such as client portals, dashboards and booking platforms, engineered for real workflows and built to scale.',
    deliverables: ['React frontends', 'Django & Node APIs', 'Role-based access'],
    motif: 'webapp',
  },
  {
    title: 'Mobile Applications',
    summary: 'iOS & Android experiences',
    description:
      'Mobile apps that extend your product into your customers’ pockets, with touch-first interfaces, offline-aware flows and store-ready releases.',
    deliverables: ['Cross-platform builds', 'API integration', 'Store release'],
    motif: 'mobile',
  },
  {
    title: 'UI/UX Design',
    summary: 'Interfaces people understand instantly',
    description:
      'Research-led interface design: user flows, wireframes, prototypes and design systems that make complex products feel simple.',
    deliverables: ['Wireframes & prototypes', 'Design systems', 'Usability review'],
    motif: 'uiux',
  },
  {
    title: 'Custom Software',
    summary: 'Built around how your business works',
    description:
      'Bespoke software and automation that replaces spreadsheets and manual processes with reliable, maintainable systems.',
    deliverables: ['Process automation', 'Integrations', 'Internal tools'],
    motif: 'software',
  },
  {
    title: 'CRM & ERP Solutions',
    summary: 'Customers, people and operations in one place',
    description:
      'CRM, HR and ERP platforms that centralise records, automate workflows and give teams one clear source of truth.',
    deliverables: ['HR & leave management', 'Sales pipelines', 'Reporting'],
    motif: 'crm',
  },
  {
    title: 'E-commerce Development',
    summary: 'WooCommerce and custom stores',
    description:
      'Online stores with optimised product pages, secure checkout and admin tools your team can run day to day, on WooCommerce or fully custom.',
    deliverables: ['WooCommerce', 'Custom storefronts', 'Secure payments'],
    motif: 'commerce',
  },
];

/* ------------------------------------------------------------------ */
/* Live websites (screenshots in /public/assets/work)                  */
/* ------------------------------------------------------------------ */
export const liveProjects: LiveProject[] = [
  {
    title: 'HUS Robotics.ai',
    slug: 'husrobotics',
    url: 'https://husrobotics.ai/',
    domain: 'husrobotics.ai',
    category: 'Corporate website',
    client: 'HUS Robotics.ai develops intelligent robotic systems for real-world commercial environments: service, delivery, industrial and healthcare robots.',
    built: 'A cinematic, product-led company website that presents every robot line, the solutions and the industries served, with a bold editorial look.',
    highlights: ['Robot product catalogue', 'Solutions & industries pages', 'Video-led storytelling'],
    technologies: ['Next.js', 'React'],
  },
  {
    title: 'HUSKART',
    slug: 'huskart',
    url: 'https://huskart.com/',
    domain: 'huskart.com',
    category: 'E-commerce store',
    client: 'HUSKART sells leather goods crafted in Ambur, Tamil Nadu: bags, laptop bags, travel bags and accessories for men and women.',
    built: 'A premium online store with a fast custom storefront on a WooCommerce backend, with live prices and availability, collections and categories.',
    highlights: ['Live prices & availability', 'Collections & categories', 'Wishlist, account & cart'],
    technologies: ['React', 'Vite', 'WooCommerce', 'WordPress'],
  },
  {
    title: 'HUS Global Trading',
    slug: 'husgt',
    url: 'https://husgt.com/',
    domain: 'husgt.com',
    category: 'Corporate website',
    client: 'HUS Global Trading manages China product sourcing, procurement, quality inspection, freight forwarding, customs clearance and global logistics.',
    built: 'A clear, trust-building B2B website that explains the full sourcing-to-delivery service, with an interactive global routes map and a quote request flow.',
    highlights: ['Interactive global routes map', 'Request-a-quote flow', 'Products & services catalogue'],
    technologies: ['Next.js', 'React'],
  },
  {
    title: 'Rainer International',
    slug: 'rainerintl',
    url: 'https://rainerintl.com/',
    domain: 'rainerintl.com',
    category: 'E-commerce store',
    client: 'Rainer International is a multi-category online store for clothes, accessories, jewellery, electronics, gifts, toys and home appliances.',
    built: 'A marketplace-style storefront on a WooCommerce backend, with category navigation, product search, a deals zone and full customer accounts.',
    highlights: ['Category navigation & search', 'Special deals zone', 'Orders, wishlist & account'],
    technologies: ['React', 'Vite', 'WooCommerce', 'WordPress'],
  },
];

/* ------------------------------------------------------------------ */
/* Applications (internal / client software, no public URL)            */
/* ------------------------------------------------------------------ */
export const appProjects: AppProject[] = [
  {
    title: 'HRMS',
    category: 'HR management system',
    visual: 'hrms',
    description:
      'A web-based HR management system that replaces spreadsheets and manual processes for employee records and HR operations.',
    features: ['Employee management', 'Leave tracking', 'Reporting', 'Role-based access'],
    technologies: ['React', 'Django', 'PostgreSQL', 'Python'],
  },
  {
    title: 'CRM',
    category: 'Customer relationship management',
    visual: 'crm',
    description: 'A CRM application that keeps customers, leads and sales activity in one place for the whole team.',
    features: ['Customers & leads', 'Sales pipeline', 'Follow-ups', 'Reports'],
  },
  {
    title: 'Retail',
    category: 'Retail management application',
    visual: 'retail',
    description: 'A retail application for day-to-day store operations, from billing at the counter to stock and sales.',
    features: ['Billing', 'Inventory', 'Sales overview'],
  },
  {
    title: 'Quick Commerce',
    category: 'Quick-commerce app',
    visual: 'quickcommerce',
    description: 'A quick-commerce ordering app for fast local delivery of everyday products, built for browsing and checkout on mobile.',
    features: ['Product catalogue', 'Cart & checkout', 'Order tracking'],
  },
];

/* ------------------------------------------------------------------ */
/* Why ClavarTech                                                      */
/* ------------------------------------------------------------------ */
export const principles = [
  {
    title: 'Our approach',
    copy: 'We start with the business problem, not the technology. Every screen and feature has to earn its place by moving a real goal forward.',
  },
  {
    title: 'Development philosophy',
    copy: 'Clean, readable, documented code on proven tools such as React, Django and PostgreSQL, so your product stays easy to extend long after launch.',
  },
  {
    title: 'Quality & reliability',
    copy: 'Responsive testing, performance budgets, secure defaults and a 30-day launch support window. Shipping is the start of the job, not the end.',
  },
  {
    title: 'Business-focused technology',
    copy: 'We recommend what fits your budget and timeline, whether that is WordPress, a custom build or an integration, and explain the trade-offs plainly.',
  },
];

export const stack = ['React', 'Python', 'Django', 'PostgreSQL', 'JavaScript', 'WordPress', 'WooCommerce', 'Node.js', 'GitHub'];

/* ------------------------------------------------------------------ */
/* Process                                                             */
/* ------------------------------------------------------------------ */
export const processSteps = [
  {
    number: '01',
    title: 'Discovery',
    copy: 'We map the business, audience, product goals, risks, and launch constraints.',
    outputs: ['Goals & audience', 'Scope & risks', 'Success measures'],
  },
  {
    number: '02',
    title: 'Strategy',
    copy: 'We shape the offer, conversion path, architecture, and delivery plan.',
    outputs: ['Sitemap & user flows', 'Technical architecture', 'Milestone plan'],
  },
  {
    number: '03',
    title: 'Design',
    copy: 'We craft the interface system with motion, responsive states, and real content.',
    outputs: ['Wireframes', 'Visual design', 'Interactive prototype'],
  },
  {
    number: '04',
    title: 'Development',
    copy: 'We build fast, scalable production code with clean components and testing discipline.',
    outputs: ['Frontend & backend', 'Integrations', 'QA across devices'],
  },
  {
    number: '05',
    title: 'Launch',
    copy: 'We optimize, deploy, monitor, and support the product after it goes live.',
    outputs: ['Deployment', 'Performance & SEO checks', '30-day support'],
  },
];

export const faqs = [
  {
    question: 'How long does a website take?',
    answer:
      'Most websites take 3 to 6 weeks depending on content, integrations, animation depth, and feedback cycles. Applications are scoped individually.',
  },
  {
    question: 'Can you build custom web and mobile applications?',
    answer: 'Yes. We build dashboards, portals, booking systems, HR and CRM tools, automation platforms, and internal software.',
  },
  {
    question: 'Do you support after launch?',
    answer:
      'Every project includes launch support, and ongoing care plans are available for performance, security, updates, and new features.',
  },
  {
    question: 'Can you redesign an existing website?',
    answer:
      'Absolutely. We audit the current experience, preserve what works, and rebuild the brand, UX, performance, and conversion flow.',
  },
];
