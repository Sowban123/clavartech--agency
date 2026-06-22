import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { stack } from '../data/site';

export function TechStack() {
  return (
    <section className="py-24">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Technology"
          title="Modern tools, chosen for speed and scale."
          copy="We use proven technologies that keep products maintainable, fast, and ready for the next version."
          align="center"
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stack.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                whileHover={{ y: -8, borderColor: 'rgba(56,189,248,0.65)' }}
                className="rounded-lg border border-white/10 bg-white/[0.045] p-5 text-center"
              >
                <Icon className="mx-auto text-3xl text-accent" />
                <p className="mt-4 font-bold">{item.name}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
