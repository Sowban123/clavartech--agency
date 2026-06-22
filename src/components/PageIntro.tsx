import { MagneticButton } from './MagneticButton';

type PageIntroProps = {
  eyebrow: string;
  title: string;
  copy: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function PageIntro({
  eyebrow,
  title,
  copy,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: PageIntroProps) {
  return (
    <section className="relative overflow-hidden pt-36 pb-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(37,99,235,0.28),transparent_28rem)]" />
      <div className="section-shell relative">
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.28em] text-accent">{eyebrow}</p>
        <h1 className="max-w-5xl font-display text-5xl font-black leading-[0.92] tracking-[-0.06em] text-white md:text-7xl">
          {title}
        </h1>
        <p className="mt-7 max-w-3xl text-lg leading-8 text-ink md:text-xl">{copy}</p>
        {(primaryLabel || secondaryLabel) && (
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            {primaryLabel && primaryHref ? <MagneticButton href={primaryHref}>{primaryLabel}</MagneticButton> : null}
            {secondaryLabel && secondaryHref ? (
              <MagneticButton href={secondaryHref} variant="ghost">
                {secondaryLabel}
              </MagneticButton>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
