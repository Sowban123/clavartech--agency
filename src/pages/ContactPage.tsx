import { lazy, Suspense } from 'react';
import { PageIntro } from '../components/PageIntro';

const Contact = lazy(() => import('../sections/Contact').then((module) => ({ default: module.Contact })));
const FAQ = lazy(() => import('../sections/FAQ').then((module) => ({ default: module.FAQ })));

export function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="Tell us about the product you want customers to trust."
        copy="Share the business goal, timeline, budget range, and the kind of digital experience you want ClavarTech to create."
      />
      <Suspense fallback={<div className="section-shell py-24 text-center text-ink">Loading...</div>}>
        <Contact />
        <FAQ />
      </Suspense>
    </>
  );
}
