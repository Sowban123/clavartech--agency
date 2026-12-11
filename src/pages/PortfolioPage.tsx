import { CtaSection } from '../components/CtaSection';
import { PageHero } from '../components/PageHero';
import { Work } from '../sections/Work';

export function PortfolioPage() {
  return (
    <>
      <PageHero
        index="03"
        eyebrow="Selected work"
        lines={[['Products built'], ['to', { text: 'perform.', serif: true, accent: true }]]}
        copy="Live websites and online stores for companies in robotics, global trade and retail, plus the HR, CRM, retail and quick-commerce software we have built."
        cta={{ label: 'Start your project', href: '/contact' }}
      />
      <div id="page-content">
        <Work showIntro={false} />
        <CtaSection />
      </div>
    </>
  );
}
