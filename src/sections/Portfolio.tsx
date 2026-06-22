import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { SectionHeader } from '../components/SectionHeader';
import { caseStudies } from '../data/site';
import { useGsapReveal } from '../hooks/useGsapReveal';

export function Portfolio() {
  const scope = useGsapReveal<HTMLElement>();

  return (
    <section ref={scope} id="portfolio" className="relative py-28">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Selected work"
          title="Case studies with business gravity."
          copy="Every project is treated like a product launch: clear positioning, premium interface design, clean engineering, and measurable outcomes."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {caseStudies.map((project, index) => (
            <motion.article
              data-reveal
              key={project.title}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.25 }}
              className="group overflow-hidden rounded-lg border border-white/10 bg-cards shadow-card"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.cover}
                  alt={`${project.title} project interface preview`}
                  className="h-64 w-full object-cover transition duration-700 group-hover:scale-105"
                  loading={index < 2 ? 'eager' : 'lazy'}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/78 via-transparent to-transparent" />
                <div className="absolute left-5 top-5 rounded-full border border-white/12 bg-background/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-accent backdrop-blur-xl">
                  {project.category}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-3xl font-black tracking-[-0.04em]">{project.title}</h3>
                  <FiArrowUpRight className="mt-2 text-2xl text-accent transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
                <div className="mt-6 grid gap-4 text-sm leading-6 text-ink sm:grid-cols-2">
                  <p><span className="font-bold text-white">Problem:</span> {project.problem}</p>
                  <p><span className="font-bold text-white">Solution:</span> {project.solution}</p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="rounded-full bg-white/[0.06] px-3 py-1 text-xs font-semibold text-secondary">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {project.results.map((result) => (
                    <div key={result} className="rounded-md border border-white/10 bg-white/[0.04] p-3 text-xs font-semibold text-white">
                      {result}
                    </div>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
