import { contact } from '../data/site';
import { MagneticButton } from './MagneticButton';
import { SectionLabel, SplitReveal } from './Reveal';

/** Closing call to action for inner pages. */
export function CtaSection() {
  return (
    <section className="section relative overflow-hidden border-t border-line">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[50vw] w-[50vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.06] blur-[140px]" />
      <div className="shell relative text-center">
        <SectionLabel index="→" className="justify-center">
          Next step
        </SectionLabel>
        <SplitReveal
          className="display-xl mx-auto mt-8"
          lines={[['Have a project'], [{ text: 'in mind?', serif: true, accent: true }]]}
        />
        <p className="mx-auto mt-8 max-w-lg text-lg leading-relaxed text-mute">
          Share the goal and the timeline. You’ll hear back within 1–2 business days.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <MagneticButton href="/contact">Start a project</MagneticButton>
          <MagneticButton href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" variant="ghost" icon={false}>
            WhatsApp us
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
