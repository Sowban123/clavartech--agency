import {
  FiBox,
  FiCode,
  FiCpu,
  FiDatabase,
  FiGithub,
  FiLayers,
  FiLayout,
  FiLifeBuoy,
  FiMonitor,
  FiPenTool,
  FiShoppingBag,
  FiZap,
  FiGlobe,
} from 'react-icons/fi';
import type { CaseStudy, Metric, Service } from '../types/content';

export const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Process', href: '/process' },
  { label: 'Contact', href: '/contact' },
];

export const heroStats: Metric[] = [
  { value: '10+', label: 'Premium builds', detail: 'websites, stores, and apps shipped' },
  { value: '92%', label: 'Lead quality lift', detail: 'average uplift after launch' },
  { value: '<24h', label: 'Response time', detail: 'for active support clients' },
];

export const caseStudies: CaseStudy[] = [
{
title: 'Original Leather',
category: 'WordPress E-Commerce',
cover: '/assets/case-studies/original-leather.png',
problem: 'A premium leather brand needed a modern online store that reflected the quality of its products while providing a smooth shopping experience.',
solution: 'Built a custom WooCommerce store with optimized product pages, secure payments, responsive layouts, and improved user experience.',
technologies: ['WordPress', 'WooCommerce', 'PHP', 'CSS'],
results: ['Responsive shopping experience', 'Secure checkout flow', 'SEO-friendly architecture'],
},
{
title: 'Techzone',
category: 'Custom E-Commerce',
cover: '/assets/case-studies/techzone.png',
problem: 'A technology retailer needed a faster and more flexible online shopping platform to showcase products and improve customer engagement.',
solution: 'Developed a custom e-commerce solution with advanced product management, responsive UI, and optimized browsing performance.',
technologies: ['React', 'Django', 'PostgreSQL', 'JavaScript'],
results: ['Custom shopping experience', 'Faster product browsing', 'Scalable architecture'],
},
{
title: 'MEERU CRETE',
category: 'Business Website',
cover: '/assets/case-studies/shaadipages.png',
problem: 'The company needed a professional online presence to showcase products, services, and generate customer inquiries.',
solution: 'Created a modern business website with product showcases, service sections, contact forms, and mobile-first design.',
technologies: ['Django', 'Bootstrap', 'JavaScript', 'PostgreSQL'],
results: ['Professional brand presence', 'Lead generation system', 'Mobile-first design'],
},
{
title: 'HRMS',
category: 'Web Application',
cover: '/assets/case-studies/hrms.png',
problem: 'Organizations were managing employee records and HR operations through manual processes and spreadsheets.',
solution: 'Built a web-based HR management system with employee management, leave tracking, reporting, and role-based access.',
technologies: ['React', 'Django', 'PostgreSQL', 'Python'],
results: ['Centralized HR operations', 'Automated workflows', 'Role-based access management'],
},
];


export const services: Service[] = [
  {
    title: 'Business Websites',
    description: 'Modern business websites designed to build trust, generate leads, and grow your brand online.',
    icon: FiMonitor,
  },
  {
    title: 'WordPress Websites',
    description: 'Professional WordPress websites with custom design, SEO optimization, and easy content management.',
    icon: FiGlobe,
  },
  {
    title: 'Custom E-Commerce',
    description: 'High-performance online stores built with modern technologies for scalability, speed, and conversion.',
    icon: FiShoppingBag,
  },
  {
    title: 'WordPress E-Commerce',
    description: 'WooCommerce stores with secure payments, product management, and easy administration.',
    icon: FiLayout,
  },
  {
    title: 'Custom Web Applications',
    description: 'Dashboards, portals, booking systems, HR tools, CRM platforms, and business automation software.',
    icon: FiCode,
  },
  {
    title: 'UI/UX Design',
    description: 'User-centered interfaces, design systems, wireframes, prototypes, and product experiences.',
    icon: FiPenTool,
  },
  {
    title: 'Maintenance & Support',
    description: 'Website maintenance, updates, security monitoring, backups, and ongoing technical support.',
    icon: FiLifeBuoy,
  },
];
export const stack = [
  { name: 'React', icon: FiCpu },
  { name: 'Python', icon: FiCode },
  { name: 'Django', icon: FiLayers },
  { name: 'PostgreSQL', icon: FiDatabase },
  { name: 'JavaScript', icon: FiZap },
  { name: 'WordPress', icon: FiLayout },
  { name: 'GitHub', icon: FiGithub },
  { name: 'Node.js', icon: FiBox },
];

export const processSteps = [
  ['01', 'Discovery', 'We map the business, audience, product goals, risks, and launch constraints.'],
  ['02', 'Strategy', 'We shape the offer, conversion path, architecture, and delivery plan.'],
  ['03', 'Design', 'We craft a premium interface system with motion, responsive states, and real content.'],
  ['04', 'Development', 'We build fast, scalable production code with clean components and testing discipline.'],
  ['05', 'Launch', 'We optimize, deploy, monitor, and support the product after it goes live.'],
] as const;

export const trustMetrics: Metric[] = [
  { value: '10+', label: 'Projects Completed', detail: 'Across websites, commerce, SaaS, and automation' },
  { value: '98%', label: 'Client Satisfaction', detail: 'Measured by post-launch delivery feedback' },
  { value: '<24h', label: 'Response Time', detail: 'For active retainers and launch support' },
  { value: '30d', label: 'Support', detail: 'Included launch care on every build' },
];

export const testimonials = [
  {
    quote:
      'The website looks professional, loads fast, and has helped us present our business more effectively online.',
    name: 'Business Owner',
    role: 'Business Website Client',
  },
  {
    quote:
      'The project was delivered on time with clear communication throughout the development process.',
    name: 'E-Commerce Client',
    role: 'Online Store Owner',
  },
  {
    quote:
      'From design to deployment, the experience was smooth and the final product exceeded our expectations.',
    name: 'Web Application Client',
    role: 'Operations Manager',
  },
];

export const faqs = [
  {
    question: 'How long does a premium website take?',
    answer: 'Most premium websites take 3 to 6 weeks depending on content, integrations, animation depth, and feedback cycles.',
  },
  {
    question: 'Can you build custom web applications?',
    answer: 'Yes. We build dashboards, portals, booking systems, HR tools, automation platforms, and internal software.',
  },
  {
    question: 'Do you support after launch?',
    answer: 'Every project includes launch support, and ongoing care plans are available for performance, security, and new features.',
  },
  {
    question: 'Can you redesign an existing website?',
    answer: 'Absolutely. We audit the current experience, preserve what works, and rebuild the brand, UX, performance, and conversion flow.',
  },
];
