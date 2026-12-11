import { motion } from 'framer-motion';
import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { MagneticButton } from '../components/MagneticButton';
import { SplitReveal } from '../components/Reveal';
import { Wordmark } from '../components/Wordmark';
import { EASE, prefersReducedMotion } from '../lib/motion';
import { useIntroDone } from '../lib/intro';

const HeroScene = lazy(() => import('../components/HeroScene').then((m) => ({ default: m.HeroScene })));

/** If WebGL is unavailable the hero simply renders without the sculpture. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function Hero() {
  const play = useIntroDone();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [scene, setScene] = useState<null | { mobile: boolean }>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = window.setTimeout(() => setScene({ mobile: window.matchMedia('(max-width: 767px)').matches }), 150);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let leaving = false;
    const io = new IntersectionObserver(([entry]) => !leaving && setInView(entry.isIntersecting), { rootMargin: '100px' });
    io.observe(el);
    // Freeze the WebGL loop as soon as a page transition begins.
    const onNavigate = () => {
      leaving = true;
      setInView(false);
    };
    window.addEventListener('ct:navigate', onNavigate);
    return () => {
      io.disconnect();
      window.removeEventListener('ct:navigate', onNavigate);
    };
  }, []);

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: play ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    transition: { duration: 1, ease: EASE, delay },
  });

  return (
    <section ref={sectionRef} id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden">
      {/* Atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[22%] h-[60vmin] w-[60vmin] -translate-x-1/2 rounded-full bg-accent/[0.07] blur-[120px] md:left-[68%]" />
        <div className="grain absolute inset-0" />
      </div>

      {/* 3D sculpture */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[56px] h-[56svh] md:pointer-events-auto md:inset-0 md:top-0 md:h-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: play ? 1 : 0 }}
        transition={{ duration: 1.8, ease: EASE, delay: 0.2 }}
      >
        {scene ? (
          <SceneBoundary>
            <Suspense fallback={null}>
              <HeroScene active={inView} mobile={scene.mobile} />
            </Suspense>
          </SceneBoundary>
        ) : null}
      </motion.div>

      <div className="shell pointer-events-none relative z-10 flex flex-1 flex-col pt-[104px]">
        {/* Meta row */}
        <motion.div {...fade(0.1)} className="flex items-start justify-between gap-6 text-xs uppercase tracking-[0.18em] text-mute">
          <p>
            <span className="text-accent-soft">●</span>&nbsp; Digital product studio
          </p>
          <p className="hidden text-right md:block">
            Websites — Applications
            <br />
            Software — E-commerce
          </p>
        </motion.div>

        {/* Headline: pushed down on mobile so the sculpture owns the top */}
        <div className="mt-[34svh] md:mt-auto md:pt-16">
          <SplitReveal
            as="h1"
            immediate
            play={play}
            delay={0.15}
            className="display-lg max-w-[13ch] text-fg"
            lines={[
              ['We engineer'],
              [{ text: 'digital', serif: true, accent: true }, 'experiences'],
              ['that move business.'],
            ]}
          />
        </div>

        {/* Copy + CTAs + scroll cue */}
        <div className="mt-10 flex flex-col gap-10 md:mt-12 md:flex-row md:items-end md:justify-between">
          <motion.div {...fade(0.55)} className="pointer-events-auto max-w-md">
            <p className="text-lg leading-relaxed text-mute">
              ClavarTech designs and builds websites, web & mobile applications and custom software for businesses that care
              about quality, speed and results.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <MagneticButton href="/contact">Start a project</MagneticButton>
              <MagneticButton href="/portfolio" variant="ghost" icon={false}>
                See our work
              </MagneticButton>
            </div>
          </motion.div>

          <motion.a
            {...fade(0.75)}
            href="#intro"
            className="pointer-events-auto group hidden items-center gap-4 self-end text-xs uppercase tracking-[0.18em] text-mute transition-colors hover:text-fg md:flex"
          >
            <span>Scroll to explore</span>
            <span className="relative h-14 w-px overflow-hidden bg-line" aria-hidden="true">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-scrollcue bg-accent" />
            </span>
          </motion.a>
        </div>

        {/* Giant wordmark */}
        <Wordmark play={play} delay={0.35} className="mt-10 pb-2 md:mt-14" />
      </div>
    </section>
  );
}
