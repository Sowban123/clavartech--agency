import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { FiArrowUpRight, FiCheck } from 'react-icons/fi';
import { ProjectVisual } from '../components/ProjectVisual';
import { FadeUp, SectionLabel, SplitReveal } from '../components/Reveal';
import { appProjects, liveProjects } from '../data/site';
import { EASE } from '../lib/motion';
import type { AppProject, LiveProject } from '../types/content';

/* ------------------------------------------------------------------ */
/* Live website showcase: real homepage screenshot in a browser frame   */
/* ------------------------------------------------------------------ */
function LiveShowcase({ project, index }: { project: LiveProject; index: number }) {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);
  const flip = index % 2 === 1;
  const total = String(liveProjects.length).padStart(2, '0');

  return (
    <article ref={ref} className="grid items-center gap-10 border-t border-line py-16 md:py-24 lg:grid-cols-12 lg:gap-16">
      <motion.a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit ${project.title} (${project.domain}), opens in a new tab`}
        className={`group relative block overflow-hidden rounded-[20px] border border-line bg-coal lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}
        initial={{ clipPath: 'inset(10% 6% 10% 6% round 20px)', opacity: 0 }}
        whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 20px)', opacity: 1 }}
        viewport={{ once: true, margin: '-15% 0px' }}
        transition={{ duration: 1.4, ease: EASE }}
      >
        {/* browser chrome with the real domain */}
        <div className="flex items-center gap-3 border-b border-line bg-coal2 px-4 py-3">
          <span className="flex gap-1.5" aria-hidden="true">
            <i className="h-2.5 w-2.5 rounded-full bg-fg/20" />
            <i className="h-2.5 w-2.5 rounded-full bg-fg/20" />
            <i className="h-2.5 w-2.5 rounded-full bg-fg/20" />
          </span>
          <span className="mx-auto truncate rounded-full bg-bg/60 px-4 py-1 text-xs text-mute">{project.domain}</span>
          <FiArrowUpRight aria-hidden="true" className="text-mute transition-[transform,color] duration-500 ease-expo group-hover:rotate-45 group-hover:text-accent-soft" />
        </div>
        <div className="aspect-[16/10] overflow-hidden">
          <motion.div style={{ y }} className="relative -top-[5%] h-[110%]">
            <img
              src={`/assets/work/${project.slug}-1440.webp`}
              srcSet={`/assets/work/${project.slug}-800.webp 800w, /assets/work/${project.slug}-1440.webp 1440w`}
              sizes="(min-width: 1024px) 58vw, 100vw"
              alt={`${project.title} homepage`}
              width={1440}
              height={900}
              loading={index === 0 ? 'eager' : 'lazy'}
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-[1200ms] ease-expo group-hover:scale-[1.03]"
            />
          </motion.div>
        </div>
        {/* hover label */}
        <span className="pointer-events-none absolute bottom-5 right-5 inline-flex translate-y-3 items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white opacity-0 transition-all duration-500 ease-expo group-hover:translate-y-0 group-hover:opacity-100">
          Visit site <FiArrowUpRight aria-hidden="true" />
        </span>
      </motion.a>

      <div className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
        <p className="flex items-center gap-3 font-display text-sm font-medium text-mute">
          <span>
            <span className="text-accent-soft">{String(index + 1).padStart(2, '0')}</span> / {total}
          </span>
          <span className="h-px w-6 bg-line" aria-hidden="true" />
          <span>{project.category}</span>
        </p>
        <SplitReveal as="h3" className="display-lg mt-4" lines={[[project.title]]} />

        <dl className="mt-8 space-y-6">
          <div>
            <dt className="label">The client</dt>
            <dd className="mt-2 leading-relaxed text-mute">{project.client}</dd>
          </div>
          <div>
            <dt className="label">What we built</dt>
            <dd className="mt-2 leading-relaxed text-fg/90">{project.built}</dd>
          </div>
        </dl>

        <ul className="mt-8 grid gap-2 border-t border-line pt-6" aria-label="Highlights">
          {project.highlights.map((h) => (
            <li key={h} className="flex items-center gap-3 font-medium text-fg">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent text-[11px] text-white">
                <FiCheck aria-hidden="true" />
              </span>
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <ul className="flex flex-wrap gap-2" aria-label="Technologies">
            {project.technologies.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-[44px] items-center gap-2 font-display text-sm font-semibold text-fg"
          >
            <span className="relative">
              Visit {project.domain}
              <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left bg-accent transition-transform duration-500 ease-expo group-hover:scale-x-0" />
            </span>
            <FiArrowUpRight aria-hidden="true" className="text-accent-soft transition-transform duration-500 group-hover:rotate-45" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Application card: code-drawn illustration                            */
/* ------------------------------------------------------------------ */
function AppCard({ app, index }: { app: AppProject; index: number }) {
  return (
    <FadeUp as="li" delay={(index % 2) * 0.08} className="group flex flex-col">
      <div className="overflow-hidden rounded-[20px] border border-line bg-coal transition-colors duration-500 group-hover:border-mute/40">
        <div className="transition-transform duration-[1200ms] ease-expo group-hover:scale-[1.03]">
          <ProjectVisual kind={app.visual} title={app.title} />
        </div>
      </div>
      <div className="mt-6 flex items-baseline justify-between gap-4">
        <h4 className="font-display text-3xl font-semibold tracking-[-0.03em] md:text-4xl">{app.title}</h4>
        <span className="text-sm text-mute">{app.category}</span>
      </div>
      <p className="mt-3 max-w-lg leading-relaxed text-mute">{app.description}</p>
      <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${app.title} features`}>
        {app.features.map((f) => (
          <li key={f} className="chip border-accent/30 text-fg/90">
            {f}
          </li>
        ))}
        {app.technologies?.map((t) => (
          <li key={t} className="chip">
            {t}
          </li>
        ))}
      </ul>
    </FadeUp>
  );
}

export function Work({ showIntro = true }: { showIntro?: boolean }) {
  return (
    <section id="work" className="section relative">
      <div className="shell">
        {showIntro ? (
          <div className="mb-8 grid gap-10 md:mb-12 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <SectionLabel index="03">Selected work</SectionLabel>
            </div>
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end lg:col-span-9">
              <SplitReveal className="display-lg" lines={[['Work that'], [{ text: 'earns trust.', serif: true }]]} />
              <p className="max-w-sm leading-relaxed text-mute">
                Live websites and online stores, plus the business applications we have engineered for our clients.
              </p>
            </div>
          </div>
        ) : null}

        {/* Live websites */}
        <div className="flex items-center justify-between border-t border-line pt-6 text-xs uppercase tracking-[0.18em] text-mute">
          <span>Live websites</span>
          <span>{String(liveProjects.length).padStart(2, '0')} projects</span>
        </div>
        {liveProjects.map((project, i) => (
          <LiveShowcase key={project.slug} project={project} index={i} />
        ))}

        {/* Applications */}
        <div className="mt-8 border-t border-line pt-16 md:pt-24">
          <div className="mb-12 grid gap-6 md:mb-16 lg:grid-cols-12">
            <p className="label lg:col-span-3">
              <span className="text-accent-soft">(+)</span>
              <span className="h-px w-8 bg-line" aria-hidden="true" />
              Applications
            </p>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end lg:col-span-9">
              <SplitReveal
                as="h3"
                className="display-md"
                lines={[['Software that runs'], [{ text: 'the business.', serif: true, accent: true }]]}
              />
              <p className="max-w-sm leading-relaxed text-mute">
                HR, CRM, retail and quick-commerce applications we have designed and developed.
              </p>
            </div>
          </div>
          <ul className="grid gap-x-8 gap-y-16 md:grid-cols-2">
            {appProjects.map((app, i) => (
              <AppCard key={app.title} app={app} index={i} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
