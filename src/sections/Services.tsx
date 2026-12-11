import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { SectionLabel, SplitReveal } from '../components/Reveal';
import { ServiceMotif } from '../components/ServiceMotif';
import { services } from '../data/site';
import { EASE } from '../lib/motion';

export function Services({ showIntro = true }: { showIntro?: boolean }) {
  return (
    <section id="services" className="section relative">
      <div className="shell">
        {showIntro ? (
          <div className="mb-16 grid gap-10 md:mb-24 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <SectionLabel index="02">Services</SectionLabel>
            </div>
            <div className="lg:col-span-9">
              <SplitReveal
                className="display-lg"
                lines={[['Seven ways we'], ['build', { text: 'momentum.', serif: true }]]}
              />
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-mute">
                From a first website to business-critical software, every engagement gets the same senior attention to
                strategy, design and engineering.
              </p>
            </div>
          </div>
        ) : null}

        <ul className="border-t border-line">
          {services.map((service, i) => (
            <motion.li
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-8% 0px' }}
              transition={{ duration: 0.9, ease: EASE, delay: (i % 3) * 0.05 }}
              className="border-b border-line"
            >
              <a
                href="/contact"
                aria-label={`${service.title}: ${service.summary}. Start a project`}
                className="group relative grid grid-cols-12 items-center gap-x-4 gap-y-4 overflow-hidden py-8 md:py-10"
              >
                {/* Blue wipe on hover (desktop pointers) */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 hidden origin-bottom scale-y-0 bg-accent transition-transform duration-700 ease-expo group-hover:scale-y-100 md:block"
                />

                <span className="relative col-span-2 font-display text-sm font-medium text-mute transition-colors duration-500 md:col-span-1 md:group-hover:pl-4 md:group-hover:text-white">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <span className="relative col-span-8 md:col-span-5">
                  <span className="block font-display text-[clamp(1.9rem,4vw,3.6rem)] font-semibold leading-[1] tracking-[-0.04em] text-fg transition-[color,transform] duration-700 ease-expo md:group-hover:translate-x-3 md:group-hover:text-white">
                    {service.title}
                  </span>
                  <span className="mt-2 block text-sm text-mute transition-colors duration-500 md:group-hover:text-white/85">
                    {service.summary}
                  </span>
                </span>

                <ServiceMotif kind={service.motif} className="relative col-span-2 h-10 w-full text-accent-soft md:hidden" />

                <span className="relative col-span-12 col-start-1 md:col-span-4 md:col-start-7">
                  <span className="block max-w-md leading-relaxed text-mute transition-colors duration-500 md:group-hover:text-white/90">
                    {service.description}
                  </span>
                  <span className="mt-4 flex flex-wrap gap-2">
                    {service.deliverables.map((d) => (
                      <span
                        key={d}
                        className="chip transition-colors duration-500 md:group-hover:border-white/40 md:group-hover:text-white"
                      >
                        {d}
                      </span>
                    ))}
                  </span>
                </span>

                <span className="relative col-span-12 hidden items-center justify-end gap-4 md:col-span-2 md:flex">
                  <ServiceMotif
                    kind={service.motif}
                    className="h-16 w-24 text-accent-soft transition-colors duration-500 group-hover:text-white"
                  />
                  <FiArrowUpRight
                    aria-hidden="true"
                    className="shrink-0 text-2xl text-fg transition-[transform,color] duration-700 ease-expo group-hover:rotate-45 group-hover:text-white"
                  />
                </span>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
