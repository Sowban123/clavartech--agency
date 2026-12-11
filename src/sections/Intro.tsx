import { useEffect, useRef } from 'react';
import { Marquee } from '../components/Marquee';
import { FadeUp, SectionLabel } from '../components/Reveal';
import { facts, stack } from '../data/site';
import { gsap, prefersReducedMotion } from '../lib/motion';

const STATEMENT =
  'ClavarTech is a digital product studio. We design and build websites, web and mobile applications and custom software, pairing clear strategy and considered interface design with solid engineering, so every product looks premium and works flawlessly.';

// Words rendered in the serif italic accent
const ACCENT = new Set(['studio.', 'considered', 'flawlessly.']);

export function Intro() {
  const textRef = useRef<HTMLParagraphElement | null>(null);

  // Words brighten as the paragraph scrolls through the viewport.
  useEffect(() => {
    const el = textRef.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('[data-word]'),
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 78%', end: 'bottom 48%', scrub: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="intro" className="section relative">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel index="01">The studio</SectionLabel>
          </div>
          <div className="lg:col-span-9">
            <p
              ref={textRef}
              className="font-display text-[clamp(1.75rem,3.6vw,3.4rem)] font-medium leading-[1.12] tracking-[-0.03em] text-fg"
            >
              {STATEMENT.split(' ').map((word, i) => (
                <span key={i} data-word className={ACCENT.has(word) ? 'serif-accent text-accent-soft' : ''}>
                  {word}{' '}
                </span>
              ))}
            </p>

            <dl className="mt-16 grid gap-px overflow-hidden border-y border-line sm:grid-cols-3 md:mt-24">
              {facts.map((fact, i) => (
                <FadeUp key={fact.value} delay={i * 0.08} className="py-8 sm:pr-8 sm:[&:not(:first-child)]:border-l sm:[&:not(:first-child)]:border-line sm:[&:not(:first-child)]:pl-8">
                  <dt className="sr-only">{fact.label}</dt>
                  <dd>
                    <span className="block font-display text-6xl font-semibold tracking-[-0.05em] text-fg md:text-7xl">
                      {fact.value}
                    </span>
                    <span className="mt-3 block max-w-[24ch] text-sm leading-relaxed text-mute">{fact.label}</span>
                  </dd>
                </FadeUp>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <div className="mt-24 border-y border-line py-8 md:mt-32">
        <p className="sr-only">Technologies we work with: {stack.join(', ')}.</p>
        <div aria-hidden="true">
          <Marquee
            items={stack}
            className="font-display text-4xl font-semibold tracking-[-0.04em] text-fg/90 md:text-6xl"
          />
        </div>
      </div>
    </section>
  );
}
