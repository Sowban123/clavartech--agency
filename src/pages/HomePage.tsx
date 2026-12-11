import { Contact } from '../sections/Contact';
import { Hero } from '../sections/Hero';
import { Intro } from '../sections/Intro';
import { Process } from '../sections/Process';
import { Services } from '../sections/Services';
import { Why } from '../sections/Why';
import { Work } from '../sections/Work';

export function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <Services />
      <Work />
      <Why />
      <Process />
      <Contact />
    </>
  );
}
