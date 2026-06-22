import { AnimatedCounter } from '../components/AnimatedCounter';
import { SectionHeader } from '../components/SectionHeader';
import { trustMetrics } from '../data/site';

export function Trust() {
  return (
    <section id="results" className="py-24">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Trust"
          title="Proof that feels practical, not performative."
          copy="Our work is measured by business outcomes, delivery quality, and how confidently clients can grow after launch."
          align="center"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trustMetrics.map((metric) => (
            <AnimatedCounter key={metric.label} {...metric} />
          ))}
        </div>
      </div>
    </section>
  );
}
