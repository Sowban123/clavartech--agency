import { lazy, Suspense } from 'react';
import { CtaBand } from '../components/CtaBand';
import { PageIntro } from '../components/PageIntro';

const Process = lazy(() => import('../sections/Process').then((module) => ({ default: module.Process })));
const TechStack = lazy(() => import('../sections/TechStack').then((module) => ({ default: module.TechStack })));
const FAQ = lazy(() => import('../sections/FAQ').then((module) => ({ default: module.FAQ })));

export function ProcessPage() {
  return (
    <>
      <PageIntro
        eyebrow="Process"
        title="A clear delivery system from discovery to launch."
        copy="No vague agency theater. We keep the work moving through practical milestones, weekly clarity, and production-ready execution."
        primaryLabel="Book a Call"
        primaryHref="/contact"
        secondaryLabel="See Services"
        secondaryHref="/services"
      />
      <Suspense fallback={<div className="section-shell py-24 text-center text-ink">Loading...</div>}>
        <Process />
        <TechStack />
        <FAQ />
        <CtaBand />
      </Suspense>
    </>
  );
}
