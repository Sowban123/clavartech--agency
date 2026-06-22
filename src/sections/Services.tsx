import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { services } from '../data/site';

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden py-28">
      <div className="absolute inset-x-0 top-16 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
      <div className="section-shell">
        <SectionHeader
          eyebrow="Services"
          title="The capabilities of a senior product team, without the agency fog."
          copy="ClavarTech blends brand thinking, interface craft, and production engineering so your digital presence feels expensive because it works beautifully."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.55, delay: index * 0.05 }}
                whileHover={{ y: -10, rotateX: 4 }}
                className="glass group rounded-lg p-5"
              >
                <div className="grid h-12 w-12 place-items-center rounded-md bg-primary/20 text-2xl text-accent transition group-hover:bg-primary group-hover:text-white">
                  <Icon />
                </div>
                <h3 className="mt-8 font-display text-xl font-black tracking-[-0.03em]">{service.title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink">{service.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
