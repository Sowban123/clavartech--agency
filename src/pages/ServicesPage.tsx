import { lazy, Suspense } from 'react';
import { CtaBand } from '../components/CtaBand';
import { PageIntro } from '../components/PageIntro';

const Services = lazy(() => import('../sections/Services').then((module) => ({ default: module.Services })));
const TechStack = lazy(() => import('../sections/TechStack').then((module) => ({ default: module.TechStack })));
const Process = lazy(() => import('../sections/Process').then((module) => ({ default: module.Process })));
const FAQ = lazy(() => import('../sections/FAQ').then((module) => ({ default: module.FAQ })));

export function ServicesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Services"
        title="Websites, stores, and apps built with product-level care."
        copy="Choose ClavarTech when your business needs more than a pretty template: strategy, UX, engineering, launch support, and measurable growth."
        primaryLabel="Start Your Project"
        primaryHref="/contact"
        secondaryLabel="Explore Portfolio"
        secondaryHref="/portfolio"
      />
      <Suspense fallback={<div className="section-shell py-24 text-center text-ink">Loading...</div>}>
        <Services />
        <TechStack />
        <Process />
        <FAQ />
        <CtaBand />
      </Suspense>
    </>
  );
}
