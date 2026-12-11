import { FadeUp, SectionLabel, SplitReveal } from '../components/Reveal';
import { principles } from '../data/site';

export function Why() {
  return (
    <section id="why" className="section relative bg-coal">
      <div className="shell grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionLabel index="04">Why ClavarTech</SectionLabel>
            <SplitReveal
              className="display-lg mt-8"
              lines={[['Technology'], ['with a'], [{ text: 'business mind.', serif: true, accent: true }]]}
            />
            <FadeUp>
              <blockquote className="mt-12 max-w-md border-l-2 border-accent pl-6 font-serif text-2xl italic leading-snug text-fg/90 md:text-3xl">
                We don’t build for the portfolio. We build for the business behind it.
              </blockquote>
            </FadeUp>
          </div>
        </div>

        <ol className="lg:col-span-6 lg:col-start-7">
          {principles.map((p, i) => (
            <FadeUp as="li" key={p.title} delay={0.05} className="group border-t border-line py-10 first:border-t-0 first:pt-0 md:py-14 lg:first:pt-2">
              <div className="flex items-baseline gap-6 md:gap-10">
                <span className="text-outline font-display text-6xl font-semibold leading-none tracking-[-0.05em] transition-colors duration-500 group-hover:text-accent-soft md:text-8xl">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] md:text-3xl">{p.title}</h3>
                  <p className="mt-4 max-w-lg leading-relaxed text-mute">{p.copy}</p>
                </div>
              </div>
            </FadeUp>
          ))}
        </ol>
      </div>
    </section>
  );
}
