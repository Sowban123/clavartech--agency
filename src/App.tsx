import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Navbar } from './components/Navbar';
import { useLenis } from './hooks/useLenis';

const HomePage = lazy(() => import('./pages/HomePage').then((module) => ({ default: module.HomePage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((module) => ({ default: module.AboutPage })));
const ServicesPage = lazy(() => import('./pages/ServicesPage').then((module) => ({ default: module.ServicesPage })));
const PortfolioPage = lazy(() => import('./pages/PortfolioPage').then((module) => ({ default: module.PortfolioPage })));
const ProcessPage = lazy(() => import('./pages/ProcessPage').then((module) => ({ default: module.ProcessPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((module) => ({ default: module.ContactPage })));
const Footer = lazy(() => import('./sections/Footer').then((module) => ({ default: module.Footer })));

const routes = {
  '/': {
    title: 'ClavarTech | Premium Websites & Apps That Grow Your Business',
    description:
      'ClavarTech designs and builds premium websites, e-commerce stores, and custom applications for businesses that care about quality, speed, and conversion.',
    component: HomePage,
  },
  '/about': {
    title: 'About ClavarTech | Premium Software Agency',
    description: 'Meet ClavarTech, a focused software agency for premium websites, stores, and custom applications.',
    component: AboutPage,
  },
  '/services': {
    title: 'Services | ClavarTech',
    description: 'Explore ClavarTech services for business websites, e-commerce, custom applications, UI/UX, and support.',
    component: ServicesPage,
  },
  '/portfolio': {
    title: 'Portfolio | ClavarTech Case Studies',
    description: 'View ClavarTech case studies including Original Leather, HRMS, Techzone, and ShaadiPages.',
    component: PortfolioPage,
  },
  '/process': {
    title: 'Process | ClavarTech',
    description: 'See how ClavarTech takes projects from discovery and strategy through design, development, launch, and support.',
    component: ProcessPage,
  },
  '/contact': {
    title: 'Contact ClavarTech | Start Your Project',
    description: 'Contact ClavarTech to start a premium website, e-commerce, or custom application project.',
    component: ContactPage,
  },
};

type RoutePath = keyof typeof routes;

function normalizePath(pathname: string): RoutePath {
  const cleanPath = pathname.replace(/\/$/, '') || '/';
  return cleanPath in routes ? (cleanPath as RoutePath) : '/';
}

export default function App() {
  useLenis();
  const [currentPath, setCurrentPath] = useState<RoutePath>(() => normalizePath(window.location.pathname));
  const route = useMemo(() => routes[currentPath], [currentPath]);
  const Page = route.component;

  useEffect(() => {
    const onPopState = () => setCurrentPath(normalizePath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!link || link.target || link.origin !== window.location.origin) return;
      const nextPath = normalizePath(link.pathname);
      if (!(nextPath in routes)) return;

      event.preventDefault();
      if (nextPath !== currentPath) {
        window.history.pushState({}, '', nextPath);
        setCurrentPath(nextPath);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [currentPath]);

  return (
    <div className="noise min-h-screen overflow-hidden bg-background text-text">
      <Helmet>
        <title>{route.title}</title>
        <meta name="description" content={route.description} />
        <link rel="canonical" href={`https://clavartech.com${currentPath === '/' ? '' : currentPath}`} />
      </Helmet>
      <Navbar currentPath={currentPath} />
      <main>
        <Suspense fallback={<div className="section-shell py-24 text-center text-ink">Loading premium sections...</div>}>
          <Page />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}
