import { motion } from 'framer-motion';
import { useLayoutEffect, useRef } from 'react';
import { EASE } from '../lib/motion';

const LETTERS = 'CLAVARTECH'.split('');

type WordmarkProps = {
  /** Animate letters in on mount (true) or when scrolled into view (false). */
  play?: boolean;
  inView?: boolean;
  /** Final resting offset of the letters (e.g. '12%' to sink them below the edge). */
  rest?: string;
  delay?: number;
  className?: string;
};

/**
 * Giant CLAVAR/TECH wordmark that always spans its container exactly:
 * the font size is derived from the measured width, so it never clips or falls short.
 */
export function Wordmark({ play = true, inView = false, rest = '0%', delay = 0, className = '' }: WordmarkProps) {
  const box = useRef<HTMLDivElement | null>(null);
  const probe = useRef<HTMLSpanElement | null>(null);

  useLayoutEffect(() => {
    const el = box.current;
    const p = probe.current;
    if (!el || !p) return;
    const fit = () => {
      // probe is rendered at 100px; scale so the natural word width equals the container width
      const natural = p.getBoundingClientRect().width;
      if (natural > 0) el.style.fontSize = `${(el.clientWidth / natural) * 99}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    ro.observe(p); // re-fit when the web font swaps in
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, []);

  const motionProps = (i: number) =>
    inView
      ? {
          initial: { y: '105%' },
          whileInView: { y: rest },
          viewport: { once: true },
          transition: { duration: 1.2, ease: EASE, delay: delay + i * 0.04 },
        }
      : {
          initial: { y: '105%' },
          animate: { y: play ? rest : '105%' },
          transition: { duration: 1.2, ease: EASE, delay: delay + i * 0.045 },
        };

  return (
    <div className={`relative ${className}`} aria-hidden="true">
      {/* invisible measuring copy at a fixed 100px */}
      <span
        ref={probe}
        className="pointer-events-none invisible absolute left-0 top-0 whitespace-nowrap font-display font-bold tracking-[-0.06em]"
        style={{ fontSize: 100 }}
      >
        CLAVARTEC<span style={{ letterSpacing: 0 }}>H</span>
      </span>
      <div
        ref={box}
        className="flex select-none justify-between font-display font-bold leading-[0.78] tracking-[-0.06em]"
        // clip vertically only (letters rise from below); never clip glyphs at the sides
        style={{ fontSize: '14vw', overflowX: 'visible', overflowY: 'clip' }}
      >
        {LETTERS.map((ch, i) => (
          <motion.span
            key={i}
            className={i >= 6 ? 'text-accent' : 'text-fg'}
            // negative tracking would push the last glyph's ink past its box (and the clip edge)
            style={i === LETTERS.length - 1 ? { letterSpacing: 0 } : undefined}
            {...motionProps(i)}
          >
            {ch}
          </motion.span>
        ))}
      </div>
    </div>
  );
}
