import { motion } from 'framer-motion';
import { FiSend } from 'react-icons/fi';
import { useForm, ValidationError } from '@formspree/react';
import { SectionHeader } from '../components/SectionHeader';

const fields = [
  { label: 'Name', type: 'text', name: 'name' },
  { label: 'Email', type: 'email', name: 'email' },
  { label: 'Phone', type: 'tel', name: 'phone' },
];

export function Contact() {
  const [state, handleSubmit] = useForm('mbdvjgke');

  return (
    <section id="contact" className="relative py-28">
      <div className="absolute inset-x-0 top-0 h-64 bg-radial" />
      <div className="section-shell relative">
        <SectionHeader
          eyebrow="Contact"
          title="Tell us what you want to build."
          copy="Share the project, the business goal, and the kind of experience you want customers to remember."
          align="center"
        />
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass mx-auto grid max-w-4xl gap-4 rounded-lg p-5 md:grid-cols-2 md:p-8"
        >
          {state.succeeded ? (
            <div className="md:col-span-2 py-12 text-center">
              <p className="text-2xl font-bold text-white mb-2">✓ Message received.</p>
              <p className="text-sm text-ink">We'll review your brief and be in touch within 1–2 business days.</p>
            </div>
          ) : (
            <>
              {fields.map((field) => (
                <label key={field.label} className="block">
                  <span className="mb-2 block text-sm font-semibold text-ink">{field.label}</span>
                  <input
                    type={field.type}
                    name={field.name}
                    placeholder={field.label}
                    required={field.name !== 'phone'}
                    className="w-full rounded-md border border-white/10 bg-background/70 px-4 py-3 text-white outline-none transition placeholder:text-ink/50 focus:border-accent"
                  />
                  <ValidationError field={field.name} errors={state.errors} className="mt-1 text-xs text-red-400" />
                </label>
              ))}

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-ink">Project Type</span>
                <select
                  name="project_type"
                  className="w-full rounded-md border border-white/10 bg-background/70 px-4 py-3 text-white outline-none transition focus:border-accent"
                >
                  <option>Business Website</option>
                  <option>E-Commerce Store</option>
                  <option>Custom Web Application</option>
                  <option>UI/UX Design</option>
                  <option>Maintenance & Support</option>
                </select>
              </label>

              <label className="block md:col-span-2">
                <span className="mb-2 block text-sm font-semibold text-ink">Budget</span>
                <select
                  name="budget"
                  className="w-full rounded-md border border-white/10 bg-background/70 px-4 py-3 text-white outline-none transition focus:border-accent"
                >
                   <option>Under ₹15000</option>
                  <option> ₹15000-₹25,000</option>
                  <option>₹25,000 – ₹75,000</option>
                  <option>₹75,000 – ₹1,50,000</option>
                  <option>₹1,50,000+</option>
                </select>
              </label>

              <label className="block md:col-span-2">
                <span className="mb-2 block text-sm font-semibold text-ink">Message</span>
                <textarea
                  name="message"
                  rows={5}
                  required
                  placeholder="What are you building, and what should it achieve?"
                  className="w-full resize-none rounded-md border border-white/10 bg-background/70 px-4 py-3 text-white outline-none transition placeholder:text-ink/50 focus:border-accent"
                />
                <ValidationError field="message" errors={state.errors} className="mt-1 text-xs text-red-400" />
              </label>

              <ValidationError errors={state.errors} className="md:col-span-2 text-center text-sm text-red-400" />

              <button
                type="submit"
                disabled={state.submitting}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-white shadow-glow transition hover:bg-secondary md:col-span-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {state.submitting ? 'Sending…' : <> Send Project Brief <FiSend /></>}
              </button>
            </>
          )}
        </motion.form>
      </div>
    </section>
  );
}