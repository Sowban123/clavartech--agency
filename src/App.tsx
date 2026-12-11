import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { ComponentType } from 'react';
import { Helmet } from 'react-helmet-async';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { contact } from './data/site';
import { useLenis } from './hooks/useLenis';
import { IntroContext } from './lib/intro';
import { EASE, prefersReducedMotion, scrollToTop, ScrollTrigger } from './lib/motion';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ProcessPage } from './pages/ProcessPage';
import { ServicesPage } from './pages/ServicesPage';
import { Footer } from './sections/Footer';

type RouteDef = {
  title: string;
  description: string;
  name: string;
  component: ComponentType;
};

const routes = {
  '/': {
    name: 'Home',
    title: 'ClavarTech | Websites, Apps & Software That Move Business',
    description:
      'ClavarTech is a digital product studio designing and building websites, web & mobile applications, custom software, CRM/ERP and e-commerce for businesses that care about quality.',
    component: HomePage,
  },
  '/about': {
    name: 'About',
    title: 'About ClavarTech | Digital Product Studio',
    description: 'Meet ClavarTech, a focused studio for premium websites, applications and custom software.',
    component: AboutPage,
  },
  '/services': {
    name: 'Services',
    title: 'Services | ClavarTech',
    description:
      'Website development, web and mobile applications, UI/UX design, custom software, CRM & ERP solutions and e-commerce development.',
    component: ServicesPage,
  },
  '/portfolio': {
    name: 'Work',
    title: 'Work | ClavarTech Case Studies',
    description:
      'Work by ClavarTech: HUS Robotics.ai, HUSKART, HUS Global Trading and Rainer International, plus HRMS, CRM, retail and quick-commerce applications.',
    component: PortfolioPage,
  },
  '/process': {
    name: 'Process',
    title: 'Process | ClavarTech',
    description: 'How ClavarTech takes projects from discovery and strategy through design, development, launch and support.',
    component: ProcessPage,
  },
  '/contact': {
    name: 'Contact',
    title: 'Contact ClavarTech | Start Your Project',
    description: 'Start a website, application or software project with ClavarTech. Email, WhatsApp or send a brief.',
    component: ContactPage,
  },
} satisfies Record<string, RouteDef>;

type RoutePath = keyof typeof routes;

function normalizePath(pathname: string): RoutePath {
  const clean = pathname.replace(/\/$/, '') || '/';
  return clean in routes ? (clean as RoutePath) : '/';
}

const organizationLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'ClavarTech',
  url: 'https://clavartech.com',
  logo: 'https://clavartech.com/brand/icon-512.png',
  sameAs: [contact.instagramHref],
  description: routes['/'].description,
});

export default function App() {
  useLenis();
  const [path, setPath] = useState<RoutePath>(() => normalizePath(window.location.pathname));
  const [introDone, setIntroDone] = useState(
    () => prefersReducedMotion() || sessionStorage.getItem('ct-intro') === '1',
  );
  const mainRef = useRef<HTMLElement | null>(null);
  const firstRender = useRef(true);
  const route = routes[path];
  const Page = route.component;

  const navigate = useCallback((next: RoutePath, push = true) => {
    if (push) window.history.pushState({}, '', next);
    // Let heavy views (the WebGL hero) pause before the transition starts.
    window.dispatchEvent(new Event('ct:navigate'));
    setPath(next);
  }, []);

  // Back / forward
  useEffect(() => {
    const onPop = () => navigate(normalizePath(window.location.pathname), false);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [navigate]);

  // Intercept internal links (keeps modifier-clicks, new tabs, downloads and same-page anchors native)
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as HTMLElement | null)?.closest('a[href]') as HTMLAnchorElement | null;
      if (!link || link.target || link.hasAttribute('download') || link.origin !== window.location.origin) return;
      const clean = link.pathname.replace(/\/$/, '') || '/';
      if (!(clean in routes)) return;
      const next = clean as RoutePath;
      if (next === path) {
        if (link.hash) return; // same-page anchor: let Lenis / the browser scroll
        event.preventDefault();
        scrollToTop(true);
        return;
      }
      event.preventDefault();
      navigate(next);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [path, navigate]);

  // After a page swap: recalc scroll triggers and move focus to the new content.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
      return;
    }
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
      mainRef.current?.focus({ preventScroll: true });
    }, 700);
    return () => window.clearTimeout(id);
  }, [path]);

  const finishIntro = () => {
    sessionStorage.setItem('ct-intro', '1');
    setIntroDone(true);
  };

  return (
    <IntroContext.Provider value={introDone}>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen overflow-x-clip bg-bg text-fg">
          <Helmet>
            <title>{route.title}</title>
            <meta name="description" content={route.description} />
            <meta property="og:title" content={route.title} />
            <meta property="og:description" content={route.description} />
            <link rel="canonical" href={`https://clavartech.com${path === '/' ? '' : path}`} />
            <script type="application/ld+json">{organizationLd}</script>
          </Helmet>

          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:font-semibold focus:text-white"
          >
            Skip to content
          </a>

          {!introDone ? <Preloader onDone={finishIntro} /> : null}

          <Navbar currentPath={path} />

          <AnimatePresence mode="wait" initial={false} onExitComplete={() => scrollToTop()}>
            <motion.div key={path}>
              {/* Page transition: a panel rises over the old page, then lifts off the new one */}
              <motion.div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 z-[90] bg-coal"
                initial={{ y: '100%' }}
                animate={{ y: '100%' }}
                exit={{ y: '0%', transition: { duration: 0.65, ease: EASE } }}
              />
              <motion.div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center bg-coal"
                initial={{ y: '0%' }}
                animate={{ y: '-100%', transition: { duration: 0.9, ease: EASE, delay: 0.35 } }}
              >
                <span className="font-display text-[clamp(3rem,10vw,9rem)] font-semibold tracking-tightest text-fg">
                  {route.name}
                  <span className="text-accent-soft">.</span>
                </span>
              </motion.div>

              <main id="main" ref={mainRef} tabIndex={-1} className="focus:outline-none">
                <Page />
              </main>
              <Footer />
            </motion.div>
          </AnimatePresence>
        </div>
      </MotionConfig>
    </IntroContext.Provider>
  );
}
