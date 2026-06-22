import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import { SectionHeader } from '../components/SectionHeader';
import { faqs } from '../data/site';

export function FAQ() {
  const [active, setActive] = useState(0);

  return (
    <section className="py-24">
      <div className="section-shell">
        <SectionHeader eyebrow="FAQ" title="Straight answers before we start." align="center" />
        <div className="mx-auto max-w-3xl space-y-3">
          {faqs.map((faq, index) => (
            <div key={faq.question} className="rounded-lg border border-white/10 bg-white/[0.04]">
              <button
                type="button"
                onClick={() => setActive(active === index ? -1 : index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-bold"
              >
                {faq.question}
                <FiPlus className={`shrink-0 text-accent transition ${active === index ? 'rotate-45' : ''}`} />
              </button>
              <AnimatePresence initial={false}>
                {active === index ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 leading-7 text-ink">{faq.answer}</p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
