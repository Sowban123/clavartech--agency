import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { EASE } from '../lib/motion';

type Segment = string | { text: string; serif?: boolean; accent?: boolean };

type SplitRevealProps = {
  /** Lines of the heading. Each line is a list of segments (plain or styled). */
  lines: Segment[][];
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  delay?: number;
  /** Reveal on mount (hero) instead of when scrolled into view. */
  immediate?: boolean;
  stagger?: number;
  /** With `immediate`, hold the animation until this is true. */
  play?: boolean;
};

/**
 * Editorial heading reveal: each word slides up out of a clipping mask.
 * Screen readers get the plain sentence via aria-label; the animated words are hidden.
 */
export function SplitReveal({
  lines,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  immediate = false,
  stagger = 0.06,
  play = true,
}: SplitRevealProps) {
  const plain = lines
    .map((line) => line.map((seg) => (typeof seg === 'string' ? seg : seg.text)).join(' '))
    .join(' ');

  let wordIndex = 0;
  const trigger = immediate
    ? { initial: 'hidden', animate: play ? 'show' : 'hidden' }
    : { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-12% 0px' } };

  return (
    <Tag className={className} aria-label={plain}>
      <motion.span aria-hidden="true" className="block" {...trigger}>
        {lines.map((line, li) => (
          <span key={li} className="block">
            {line.flatMap((seg, si) => {
              const text = typeof seg === 'string' ? seg : seg.text;
              const style = typeof seg === 'string' ? '' : `${seg.serif ? 'serif-accent' : ''} ${seg.accent ? 'text-accent' : ''}`;
              return text
                .split(' ')
                .filter(Boolean)
                .map((word, wi) => {
                  const i = wordIndex++;
                  return (
                    <span key={`${si}-${wi}`} className="inline-block overflow-hidden pb-[0.08em] align-top">
                      <motion.span
                        className={`inline-block will-change-transform ${style}`}
                        variants={{
                          hidden: { y: '110%' },
                          show: { y: '0%', transition: { duration: 1, ease: EASE, delay: delay + i * stagger } },
                        }}
                      >
                        {word}
                        {' '}
                      </motion.span>
                    </span>
                  );
                });
            })}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

type FadeUpProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'li';
};

// Explicit elements (not motion[as]): a dynamic motion component creates a union type
// that makes the TypeScript checker crawl.
export function FadeUp({ children, className = '', delay = 0, as = 'div' }: FadeUpProps) {
  const props = {
    className,
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-10% 0px' },
    transition: { duration: 0.9, ease: EASE, delay },
  };
  return as === 'li' ? <motion.li {...props}>{children}</motion.li> : <motion.div {...props}>{children}</motion.div>;
}

/** "(01)  Label" marker used at the top of every section. */
export function SectionLabel({ index, children, className = '' }: { index: string; children: ReactNode; className?: string }) {
  return (
    <p className={`label ${className}`}>
      <span className="text-accent-soft">({index})</span>
      <span className="h-px w-8 bg-line" aria-hidden="true" />
      {children}
    </p>
  );
}
