import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { EASE } from '../lib/motion';
import { Logo } from './Logo';

/**
 * First-visit loader: a counter that tracks real readiness (fonts + window load),
 * then the panel lifts away. Shown once per session; skipped for reduced motion.
 */
export function Preloader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    // Time-based (not frame-based) so a throttled tab or slow device can't stall it.
    const MIN = 1000; // never flash: show for at least this long
    const MAX = 3500; // never block: give up waiting for assets after this long
    const FINISH = 350; // run-out from current value to 100
    const started = performance.now();
    let readyAt: number | null = null;
    let from = 0;
    let done = false;

    const loaded = new Promise<void>((resolve) => {
      if (document.readyState === 'complete') resolve();
      else window.addEventListener('load', () => resolve(), { once: true });
    });
    Promise.all([document.fonts?.ready, loaded]).then(() => {
      readyAt ??= performance.now();
    });

    const ease = (t: number) => 1 - Math.pow(1 - t, 3);

    const id = window.setInterval(() => {
      if (done) return;
      const now = performance.now();
      const elapsed = now - started;
      if (readyAt === null && elapsed > MAX) readyAt = now;

      let value: number;
      if (readyAt !== null && elapsed >= MIN) {
        const finishStart = Math.max(readyAt, started + MIN);
        const t = Math.min(1, (now - finishStart) / FINISH);
        value = from + (100 - from) * ease(t);
      } else {
        // Approach 90% over ~1.4s while waiting
        value = 90 * ease(Math.min(1, elapsed / 1400));
        from = value;
      }

      setProgress(Math.round(value));
      if (value >= 99.9) {
        done = true;
        window.clearInterval(id);
        window.setTimeout(() => setLeaving(true), 120);
      }
    }, 30);

    return () => window.clearInterval(id);
  }, []);

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label={`Loading ClavarTech, ${progress}%`}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-coal p-5 sm:p-8 lg:p-12"
      initial={{ y: 0 }}
      animate={leaving ? { y: '-100%' } : { y: 0 }}
      transition={{ duration: 1, ease: EASE }}
      onAnimationComplete={() => leaving && onDone()}
    >
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-mute">
        <Logo />
        <span>Digital product studio</span>
      </div>
      <div className="flex items-end justify-between gap-6">
        <p className="max-w-xs font-serif text-2xl italic leading-tight text-fg/80 md:text-3xl">
          Engineering digital experiences that move business forward.
        </p>
        <span className="font-display text-[clamp(5rem,18vw,14rem)] font-semibold leading-[0.8] tracking-tightest text-fg tabular-nums">
          {progress}
          <span className="text-accent">%</span>
        </span>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-1 bg-line">
        <div className="h-full origin-left bg-accent" style={{ transform: `scaleX(${progress / 100})` }} />
      </div>
    </motion.div>
  );
}
