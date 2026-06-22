import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { processSteps } from '../data/site';

export function Process() {
  return (
    <section id="process" className="py-28">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Process"
          title="A launch system built for momentum."
          copy="Clear phases, decisive reviews, and production discipline keep the experience premium from first call to live product."
        />
        <div className="relative">
          <div className="absolute left-5 top-0 hidden h-full w-px bg-gradient-to-b from-primary via-accent to-transparent md:block" />
          <div className="space-y-5">
            {processSteps.map(([number, title, copy], index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.55, delay: index * 0.06 }}
                className="grid gap-4 rounded-lg border border-white/10 bg-cards/80 p-5 md:grid-cols-[5rem_1fr] md:bg-transparent"
              >
                <div className="relative z-10 grid h-11 w-11 place-items-center rounded-full bg-primary text-sm font-black shadow-glow">
                  {number}
                </div>
                <div className="glass rounded-lg p-6">
                  <h3 className="font-display text-2xl font-black tracking-[-0.03em]">{title}</h3>
                  <p className="mt-2 max-w-3xl leading-7 text-ink">{copy}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
