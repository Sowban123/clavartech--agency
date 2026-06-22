import { lazy, Suspense, useEffect, useState } from 'react';
import { FiArrowUpRight, FiCheckCircle } from 'react-icons/fi';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { MagneticButton } from '../components/MagneticButton';
import { heroStats } from '../data/site';

const HeroScene = lazy(() => import('../components/HeroScene').then((module) => ({ default: module.HeroScene })));

export function Hero() {
  const [showScene, setShowScene] = useState(false);

  useEffect(() => {
    const loadScene = () => setShowScene(true);
    const timer = window.setTimeout(loadScene, 1000);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section id="top" className="relative min-h-screen overflow-hidden bg-mesh pt-28">
      <div className="absolute inset-0 opacity-45">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_38%,rgba(56,189,248,0.28),transparent_24rem),radial-gradient(circle_at_84%_18%,rgba(37,99,235,0.34),transparent_18rem)]" />
        <div className="absolute right-[8%] top-[22%] h-72 w-72 rounded-full border border-accent/20 bg-primary/10 blur-[1px]" />
        <div className="absolute right-[14%] top-[28%] h-44 w-44 rounded-full border border-white/10 bg-accent/10" />
        {showScene ? (
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        ) : null}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#050816_0%,rgba(5,8,22,0.94)_38%,rgba(5,8,22,0.42)_100%)]" />
      <div className="section-shell relative z-20 grid min-h-[calc(100vh-7rem)] items-center gap-12 pb-16 lg:grid-cols-[1.03fr_0.97fr]">
        <div className="max-w-3xl">
          <div className="hero-fade mb-6 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-4 py-2 text-sm text-ink backdrop-blur-xl">
            <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_20px_rgba(56,189,248,0.9)]" />
            Premium digital products for ambitious businesses
          </div>
          <h1 className="font-display text-5xl font-black uppercase leading-[0.92] tracking-[-0.055em] text-white sm:text-6xl lg:text-8xl">
            {['Websites', '& Apps', 'That Grow', 'Your Business'].map((word) => (
              <span key={word} className="hero-line block pb-1">
                {word}
              </span>
            ))}
          </h1>
          <p className="hero-fade mt-7 max-w-2xl text-lg leading-8 text-ink md:text-xl">
            We design and build modern websites, e-commerce stores and custom applications that help businesses grow online.
          </p>
          <div className="hero-fade mt-8 flex flex-col gap-4 sm:flex-row">
            <MagneticButton href="/contact">
              Start Your Project <FiArrowUpRight className="ml-2" />
            </MagneticButton>
            <MagneticButton href="/portfolio" variant="ghost">
              View Portfolio
            </MagneticButton>
          </div>
          <div className="hero-fade mt-8 flex flex-wrap gap-3 text-sm text-ink">
            {['Strategy-led', 'Production code', 'Conversion focused'].map((badge) => (
              <span key={badge} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2">
                <FiCheckCircle className="text-accent" /> {badge}
              </span>
            ))}
          </div>
        </div>
        <div className="relative min-h-[520px] lg:min-h-[660px]">
          <div className="absolute right-0 top-8 w-72 rounded-lg border border-white/10 bg-white/[0.07] p-4 backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[0.24em] text-accent">Live build system</p>
            <div className="mt-4 space-y-3">
              {['Brand intelligence', 'UX motion pass', 'Performance budget'].map((item, index) => (
                <div key={item} className="flex items-center justify-between rounded-md bg-white/[0.06] px-3 py-2 text-sm">
                  <span>{item}</span>
                  <span className="text-accent">{92 + index * 2}%</span>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute bottom-8 left-0 grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-3">
            {heroStats.map((stat) => (
              <AnimatedCounter key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
