import { CtaSection } from '../components/CtaSection';
import { PageHero } from '../components/PageHero';
import { Intro } from '../sections/Intro';
import { Process } from '../sections/Process';
import { Why } from '../sections/Why';

export function AboutPage() {
  return (
    <>
      <PageHero
        index="01"
        eyebrow="About"
        lines={[['A studio for'], [{ text: 'ambitious', serif: true, accent: true }, 'businesses.']]}
        copy="We work like a senior product team: sharp strategy, polished design, clean engineering and calm execution from first idea to launch."
        cta={{ label: 'Work with us', href: '/contact' }}
      />
      <div id="page-content">
        <Intro />
        <Why />
        <Process />
        <CtaSection />
      </div>
    </>
  );
}
