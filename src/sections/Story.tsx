import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { SectionHeader } from '../components/SectionHeader';

export function Story() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [90, -90]);

  return (
    <section ref={ref} className="relative overflow-hidden py-32">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Case study"
          title="From first impression to finished system."
          copy="The best products do not shout. They make every interaction feel considered, fast, and inevitable."
          align="center"
        />
        <div className="grid gap-6 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
          <motion.div style={{ y }} className="glass rounded-lg p-8">
            <p className="text-sm uppercase tracking-[0.24em] text-accent">Apple-style narrative</p>
            <h3 className="mt-6 font-display text-4xl font-black tracking-[-0.05em] md:text-6xl">
              Design that earns trust before the first click.
            </h3>
            <p className="mt-6 leading-8 text-ink">
              We tighten the offer, remove friction, and build interfaces with the polish users associate with category leaders.
              The motion is quiet, the hierarchy is clear, and the engineering keeps everything feeling instant.
            </p>
          </motion.div>
          <div className="relative min-h-[520px] overflow-hidden rounded-lg border border-white/10 bg-cards">
            <img
              src="/assets/case-studies/original-leather.png"
              alt="Original Leather premium commerce case study visual"
              className="absolute inset-0 h-full w-full object-cover opacity-90"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 grid gap-3 sm:grid-cols-3">
              {['Strategy', 'Interface', 'Engineering'].map((item) => (
                <div key={item} className="rounded-md border border-white/10 bg-background/70 p-4 backdrop-blur-xl">
                  <p className="text-xs uppercase tracking-[0.2em] text-accent">{item}</p>
                  <p className="mt-2 text-sm text-white">Built to convert without losing the premium feel.</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
