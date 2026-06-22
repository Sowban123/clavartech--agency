import { motion } from 'framer-motion';

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  copy?: string;
  align?: 'left' | 'center';
};

export function SectionHeader({ eyebrow, title, copy, align = 'left' }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={align === 'center' ? 'mx-auto mb-14 max-w-3xl text-center' : 'mb-12 max-w-3xl'}
    >
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-accent">{eyebrow}</p>
      <h2 className="font-display text-4xl font-black tracking-[-0.04em] text-white md:text-6xl">{title}</h2>
      {copy ? <p className="mt-5 text-lg leading-8 text-ink">{copy}</p> : null}
    </motion.div>
  );
}
