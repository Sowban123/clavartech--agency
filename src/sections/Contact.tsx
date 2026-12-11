import { useForm, ValidationError } from '@formspree/react';
import { FiArrowUpRight, FiCheck } from 'react-icons/fi';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { FadeUp, SectionLabel, SplitReveal } from '../components/Reveal';
import { contact, services } from '../data/site';

const budgets = ['Under ₹15,000', '₹15,000 – ₹25,000', '₹25,000 – ₹75,000', '₹75,000 – ₹1,50,000', '₹1,50,000+'];

export function Contact({ asPage = false }: { asPage?: boolean }) {
  const [state, handleSubmit] = useForm(contact.formspreeId);

  return (
    <section id="contact" className={`relative overflow-hidden ${asPage ? 'pb-24 pt-36 md:pb-36 md:pt-44' : 'section border-t border-line'}`}>
      <div aria-hidden="true" className="pointer-events-none absolute -right-[20vw] top-0 h-[60vw] w-[60vw] rounded-full bg-accent/[0.05] blur-[140px]" />
      <div className="shell relative">
        <SectionLabel index={asPage ? '—' : '06'}>Contact</SectionLabel>
        <SplitReveal
          as={asPage ? 'h1' : 'h2'}
          immediate={asPage}
          className="display-xl mt-8"
          lines={[["Let’s build"], [{ text: 'something', serif: true, accent: true }], ['remarkable.']]}
        />

        <div className="mt-16 grid gap-16 md:mt-24 lg:grid-cols-12">
          {/* Direct channels */}
          <FadeUp className="lg:col-span-5">
            <p className="max-w-md text-lg leading-relaxed text-mute">
              Tell us about the product, the business goal and the timeline. We read every brief and reply within 1–2
              business days.
            </p>

            <a
              href={contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 inline-flex max-w-full items-center gap-3 font-display text-[clamp(1.4rem,2.4vw,2rem)] font-semibold tracking-[-0.02em] text-fg"
            >
              <FaWhatsapp aria-hidden="true" className="shrink-0 text-accent-soft" />
              <span className="relative whitespace-nowrap">
                Chat on WhatsApp
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left bg-accent transition-transform duration-700 ease-expo group-hover:scale-x-0" />
              </span>
              <FiArrowUpRight aria-hidden="true" className="shrink-0 text-accent-soft transition-transform duration-500 group-hover:rotate-45" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={contact.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-3 rounded-full border border-line px-5 text-sm font-medium transition-colors hover:border-accent hover:text-accent-soft"
              >
                <FaInstagram aria-hidden="true" className="text-lg" /> Instagram {contact.instagramHandle}
              </a>
            </div>

            <ol className="mt-14 space-y-5 border-t border-line pt-8">
              {[
                'We review your brief and reply within 1–2 business days.',
                'A short call to understand goals, scope and timeline.',
                'You receive a clear proposal with milestones and pricing.',
              ].map((step, i) => (
                <li key={step} className="flex gap-5">
                  <span className="font-display text-sm font-medium text-accent-soft">0{i + 1}</span>
                  <span className="leading-relaxed text-mute">{step}</span>
                </li>
              ))}
            </ol>
          </FadeUp>

          {/* Form */}
          <FadeUp delay={0.1} className="lg:col-span-7">
            <div className="rounded-[24px] border border-line bg-coal p-6 sm:p-10">
              {state.succeeded ? (
                <div role="status" className="flex min-h-[480px] flex-col items-start justify-center">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-accent text-2xl text-white">
                    <FiCheck aria-hidden="true" />
                  </span>
                  <p className="mt-8 font-display text-4xl font-semibold tracking-[-0.03em]">Brief received.</p>
                  <p className="mt-3 max-w-sm text-mute">Thank you. We’ll review it and be in touch within 1–2 business days.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
                  <Field id="name" label="Your name" autoComplete="name" required />
                  <Field id="email" label="Email" type="email" autoComplete="email" required errors={state.errors} />
                  <Field id="phone" label="Phone" type="tel" autoComplete="tel" optional />
                  <div>
                    <label htmlFor="f-project" className="label">
                      Service
                    </label>
                    <select id="f-project" name="project_type" className="field cursor-pointer bg-coal">
                      {services.map((s) => (
                        <option key={s.title}>{s.title}</option>
                      ))}
                      <option>Maintenance &amp; Support</option>
                      <option>Not sure yet</option>
                    </select>
                  </div>

                  <fieldset className="sm:col-span-2">
                    <legend className="label">Budget</legend>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {budgets.map((b, i) => (
                        <label key={b} className="cursor-pointer">
                          <input type="radio" name="budget" value={b} defaultChecked={i === 1} className="peer sr-only" />
                          <span className="inline-flex min-h-[44px] items-center rounded-full border border-line px-4 text-sm text-mute transition-colors hover:border-fg hover:text-fg peer-checked:border-accent peer-checked:bg-accent peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
                            {b}
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="sm:col-span-2">
                    <label htmlFor="f-message" className="label">
                      Project details
                    </label>
                    <textarea
                      id="f-message"
                      name="message"
                      rows={4}
                      required
                      placeholder="What are you building, and what should it achieve?"
                      className="field resize-y"
                    />
                    <ValidationError field="message" errors={state.errors} className="mt-2 text-sm text-red-400" />
                  </div>

                  <ValidationError errors={state.errors} className="text-sm text-red-400 sm:col-span-2" />

                  <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-mute">Required fields are marked *</p>
                    <button
                      type="submit"
                      disabled={state.submitting}
                      aria-busy={state.submitting}
                      className="group inline-flex min-h-[56px] items-center justify-between gap-4 rounded-full bg-accent py-2 pl-7 pr-2 font-display font-semibold text-white transition-colors duration-500 hover:bg-fg hover:text-bg disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {state.submitting ? 'Sending…' : 'Send brief'}
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-bg text-accent-soft transition-transform duration-500 ease-expo group-hover:rotate-45">
                        {state.submitting ? (
                          <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-accent/30 border-t-accent" />
                        ) : (
                          <FiArrowUpRight aria-hidden="true" />
                        )}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

type FieldProps = {
  id: string;
  label: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  optional?: boolean;
  errors?: Parameters<typeof ValidationError>[0]['errors'];
};

function Field({ id, label, type = 'text', autoComplete, required, optional, errors }: FieldProps) {
  return (
    <div>
      <label htmlFor={`f-${id}`} className="label">
        {label}
        {required ? <span className="text-accent-soft"> *</span> : null}
        {optional ? <span className="normal-case tracking-normal"> (optional)</span> : null}
      </label>
      <input id={`f-${id}`} name={id} type={type} autoComplete={autoComplete} required={required} className="field" />
      {errors ? <ValidationError field={id} errors={errors} className="mt-2 text-sm text-red-400" /> : null}
    </div>
  );
}
