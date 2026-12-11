import { motion } from 'framer-motion';
import type { ComponentProps } from 'react';
import { EASE } from '../lib/motion';
import { MagneticButton } from './MagneticButton';
import { SectionLabel, SplitReveal } from './Reveal';

type PageHeroProps = {
  index: string;
  eyebrow: string;
  lines: ComponentProps<typeof SplitReveal>['lines'];
  copy: string;
  cta?: { label: string; href: string };
};

/** Editorial opening for inner pages: label, oversized headline, copy and a rotating studio badge. */
export function PageHero({ index, eyebrow, lines, copy, cta }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-line pb-16 pt-36 md:pb-24 md:pt-48">
      <div aria-hidden="true" className="grain pointer-events-none absolute inset-0" />
      <div className="shell relative">
        <SectionLabel index={index}>{eyebrow}</SectionLabel>
        <SplitReveal as="h1" immediate delay={0.1} className="display-xl mt-8 max-w-[14ch]" lines={lines} />

        <div className="mt-14 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.5 }}
            className="max-w-lg"
          >
            <p className="text-lg leading-relaxed text-mute md:text-xl">{copy}</p>
            {cta ? (
              <div className="mt-8">
                <MagneticButton href={cta.href}>{cta.label}</MagneticButton>
              </div>
            ) : null}
          </motion.div>

          <motion.a
            href="#page-content"
            aria-label="Scroll to content"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.6 }}
            className="group relative hidden h-36 w-36 shrink-0 place-items-center md:grid"
          >
            <svg viewBox="0 0 100 100" className="absolute inset-0 animate-spinslow text-mute" aria-hidden="true">
              <defs>
                <path id="badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
              </defs>
              <text className="fill-current text-[8px] uppercase">
                <textPath href="#badge-circle" textLength="236" lengthAdjust="spacing">
                  ClavarTech · Scroll down ·
                </textPath>
              </text>
            </svg>
            <span className="grid h-12 w-12 place-items-center rounded-full bg-accent text-white transition-transform duration-500 ease-expo group-hover:translate-y-1">
              ↓
            </span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
