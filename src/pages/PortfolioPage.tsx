import { lazy, Suspense } from 'react';
import { CtaBand } from '../components/CtaBand';
import { PageIntro } from '../components/PageIntro';

const Portfolio = lazy(() => import('../sections/Portfolio').then((module) => ({ default: module.Portfolio })));
const Story = lazy(() => import('../sections/Story').then((module) => ({ default: module.Story })));
const Testimonials = lazy(() => import('../sections/Testimonials').then((module) => ({ default: module.Testimonials })));

export function PortfolioPage() {
  return (
    <>
      <PageIntro
        eyebrow="Portfolio"
        title="Premium case studies with real business outcomes."
        copy="A closer look at digital products shaped around conversion, speed, interface quality, and long-term maintainability."
        primaryLabel="Discuss Your Build"
        primaryHref="/contact"
        secondaryLabel="Our Services"
        secondaryHref="/services"
      />
      <Suspense fallback={<div className="section-shell py-24 text-center text-ink">Loading...</div>}>
        <Portfolio />
        <Story />
        <Testimonials />
        <CtaBand />
      </Suspense>
    </>
  );
}
