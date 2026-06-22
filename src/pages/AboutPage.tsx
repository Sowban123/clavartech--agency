import { lazy, Suspense } from 'react';
import { CtaBand } from '../components/CtaBand';
import { PageIntro } from '../components/PageIntro';

const Process = lazy(() => import('../sections/Process').then((module) => ({ default: module.Process })));
const Story = lazy(() => import('../sections/Story').then((module) => ({ default: module.Story })));
const Trust = lazy(() => import('../sections/Trust').then((module) => ({ default: module.Trust })));

export function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About ClavarTech"
        title="A focused software agency for premium digital products."
        copy="We work like a senior product team: sharp strategy, polished design, clean engineering, and calm execution from first idea to launch."
        primaryLabel="See Our Process"
        primaryHref="/process"
        secondaryLabel="View Work"
        secondaryHref="/portfolio"
      />
      <Suspense fallback={<div className="section-shell py-24 text-center text-ink">Loading...</div>}>
        <Story />
        <Process />
        <Trust />
        <CtaBand />
      </Suspense>
    </>
  );
}
