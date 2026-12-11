import { CtaSection } from '../components/CtaSection';
import { PageHero } from '../components/PageHero';
import { FAQ } from '../sections/FAQ';
import { Process } from '../sections/Process';
import { Why } from '../sections/Why';

export function ProcessPage() {
  return (
    <>
      <PageHero
        index="05"
        eyebrow="Process"
        lines={[['A clear path'], ['from idea to', { text: 'launch.', serif: true, accent: true }]]}
        copy="No vague agency theatre. Practical milestones, weekly clarity and production-ready execution at every step."
        cta={{ label: 'Book a call', href: '/contact' }}
      />
      <div id="page-content">
        <Process />
        <Why />
        <FAQ />
        <CtaSection />
      </div>
    </>
  );
}
