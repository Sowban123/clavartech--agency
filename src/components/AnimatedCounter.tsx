import { useEffect, useRef } from 'react';

type AnimatedCounterProps = {
  value: string;
  label: string;
  detail?: string;
};

export function AnimatedCounter({ value, label, detail }: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add('counter-visible');
          observer.disconnect();
        }
      },
      { rootMargin: '-80px' },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="glass counter-card rounded-lg p-5">
      <div className="font-display text-3xl font-black tracking-[-0.04em] text-white md:text-4xl">{value}</div>
      <p className="mt-2 text-sm font-semibold text-white">{label}</p>
      {detail ? <p className="mt-1 text-xs leading-5 text-ink">{detail}</p> : null}
    </div>
  );
}
