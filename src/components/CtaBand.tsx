import { FiArrowUpRight } from 'react-icons/fi';
import { MagneticButton } from './MagneticButton';

export function CtaBand() {
  return (
    <section className="py-24">
      <div className="section-shell">
        <div className="glass overflow-hidden rounded-lg p-8 md:p-12">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-accent">Start smart</p>
              <h2 className="mt-4 font-display text-4xl font-black tracking-[-0.05em] md:text-6xl">
                Let’s build the product your business deserves.
              </h2>
              <p className="mt-5 max-w-2xl leading-8 text-ink">
                Bring the goal. We’ll shape the strategy, interface, engineering plan, launch path, and support system around it.
              </p>
            </div>
            <div className="flex lg:justify-end">
              <MagneticButton href="/contact">
                Start Your Project <FiArrowUpRight className="ml-2" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
