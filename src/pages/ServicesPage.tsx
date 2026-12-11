import { CtaSection } from '../components/CtaSection';
import { PageHero } from '../components/PageHero';
import { FAQ } from '../sections/FAQ';
import { Process } from '../sections/Process';
import { Services } from '../sections/Services';

export function ServicesPage() {
  return (
    <>
      <PageHero
        index="02"
        eyebrow="Services"
        lines={[['Everything you'], ['need to', { text: 'launch.', serif: true, accent: true }]]}
        copy="Websites, web and mobile applications, custom software, CRM & ERP and e-commerce, all designed and engineered under one roof."
        cta={{ label: 'Discuss your project', href: '/contact' }}
      />
      <div id="page-content">
        <Services showIntro={false} />
        <Process />
        <FAQ />
        <CtaSection />
      </div>
    </>
  );
}
