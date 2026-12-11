import { AnimatePresence, motion } from 'framer-motion';
import { useId, useState } from 'react';
import { SectionLabel, SplitReveal } from '../components/Reveal';
import { faqs } from '../data/site';
import { EASE } from '../lib/motion';

export function FAQ() {
  const [active, setActive] = useState(0);
  const base = useId();

  return (
    <section className="section border-t border-line">
      <div className="shell grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionLabel index="?">FAQ</SectionLabel>
          <SplitReveal className="display-md mt-8" lines={[['Straight'], [{ text: 'answers.', serif: true }]]} />
        </div>
        <div className="border-t border-line lg:col-span-7 lg:col-start-6">
          {faqs.map((faq, i) => {
            const open = active === i;
            return (
              <div key={faq.question} className="border-b border-line">
                <h3>
                  <button
                    id={`${base}-q${i}`}
                    type="button"
                    aria-expanded={open}
                    aria-controls={`${base}-a${i}`}
                    onClick={() => setActive(open ? -1 : i)}
                    className="group flex min-h-[72px] w-full items-center justify-between gap-6 py-6 text-left font-display text-xl font-semibold tracking-[-0.02em] md:text-2xl"
                  >
                    <span className="transition-colors group-hover:text-accent-soft">{faq.question}</span>
                    <span
                      aria-hidden="true"
                      className={`relative grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-colors duration-500 ${
                        open ? 'border-accent bg-accent text-white' : 'border-line'
                      }`}
                    >
                      <span className="absolute h-px w-3.5 bg-current" />
                      <span className={`absolute h-3.5 w-px bg-current transition-transform duration-500 ease-expo ${open ? 'scale-y-0' : ''}`} />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {open ? (
                    <motion.div
                      id={`${base}-a${i}`}
                      role="region"
                      aria-labelledby={`${base}-q${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-xl pb-8 leading-relaxed text-mute">{faq.answer}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
