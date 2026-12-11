import { useEffect, useRef, useState } from 'react';
import { SectionLabel, SplitReveal } from '../components/Reveal';
import { processSteps } from '../data/site';
import { gsap } from '../lib/motion';

const HORIZONTAL_QUERY = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)';

/**
 * Desktop: the section pins and the five phases travel horizontally with a progress rail.
 * Mobile / reduced motion: a vertical timeline whose line draws as you scroll.
 */
export function Process() {
  const section = useRef<HTMLElement | null>(null);
  const track = useRef<HTMLOListElement | null>(null);
  const rail = useRef<HTMLDivElement | null>(null);
  const [horizontal, setHorizontal] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(HORIZONTAL_QUERY);
    const update = () => setHorizontal(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const el = section.current;
    const list = track.current;
    if (!el || !list) return;

    const ctx = gsap.context(() => {
      if (horizontal) {
        const distance = () => list.scrollWidth - window.innerWidth;
        gsap.to(list, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        gsap.fromTo(
          rail.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top top', end: () => `+=${distance()}`, scrub: 0.8, invalidateOnRefresh: true },
          },
        );
      } else if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.fromTo(
          rail.current,
          { scaleY: 0 },
          { scaleY: 1, ease: 'none', scrollTrigger: { trigger: list, start: 'top 70%', end: 'bottom 70%', scrub: true } },
        );
      }
    }, el);

    return () => ctx.revert();
  }, [horizontal]);

  return (
    <section ref={section} id="process" className={`relative overflow-hidden ${horizontal ? 'flex h-screen flex-col justify-center' : 'section'}`}>
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel index="05">Process</SectionLabel>
          </div>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end lg:col-span-9">
            <SplitReveal className="display-lg" lines={[['From first call'], ['to', { text: 'launch day.', serif: true }]]} />
            <p className="max-w-sm leading-relaxed text-mute">
              Five clear phases with weekly check-ins, so you always know what is happening and what comes next.
            </p>
          </div>
        </div>
      </div>

      {horizontal ? (
        <div className="relative mt-14">
          <ol ref={track} className="flex w-max gap-6 pl-12 pr-[12vw] will-change-transform">
            {processSteps.map((step) => (
              <li
                key={step.number}
                className="group relative flex h-[46vh] min-h-[360px] w-[34vw] max-w-[560px] flex-col justify-between rounded-[20px] border border-line bg-coal p-8 transition-colors duration-500 hover:border-accent/60"
              >
                <span className="text-outline font-display text-[9rem] font-semibold leading-[0.8] tracking-[-0.06em] transition-colors duration-500 group-hover:text-accent-soft">
                  {step.number}
                </span>
                <div>
                  <h3 className="font-display text-4xl font-semibold tracking-[-0.04em]">{step.title}</h3>
                  <p className="mt-3 max-w-sm leading-relaxed text-mute">{step.copy}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {step.outputs.map((o) => (
                      <li key={o} className="chip">
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
          <div className="shell mt-10">
            <div className="h-px w-full bg-line">
              <div ref={rail} className="h-px w-full origin-left bg-accent" />
            </div>
          </div>
        </div>
      ) : (
        <div className="shell mt-14">
          <div className="relative ml-2">
          <div ref={rail} aria-hidden="true" className="absolute left-0 top-0 z-[1] h-full w-px origin-top bg-accent" />
          <ol ref={track} className="relative border-l border-line">
            {processSteps.map((step) => (
              <li key={step.number} className="relative pb-14 pl-10 last:pb-0 md:pl-16">
                <span className="absolute -left-[7px] top-2 z-[2] h-3.5 w-3.5 rounded-full border-2 border-bg bg-accent" aria-hidden="true" />
                <span className="font-display text-sm font-medium text-accent-soft">{step.number}</span>
                <h3 className="mt-2 font-display text-4xl font-semibold tracking-[-0.04em] md:text-5xl">{step.title}</h3>
                <p className="mt-3 max-w-lg leading-relaxed text-mute">{step.copy}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {step.outputs.map((o) => (
                    <li key={o} className="chip">
                      {o}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          </div>
        </div>
      )}
    </section>
  );
}
