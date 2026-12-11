import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react';
import { useRef } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { prefersReducedMotion } from '../lib/motion';

type MagneticButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: 'primary' | 'ghost';
  icon?: boolean;
};

/**
 * Pill CTA with a magnetic pull (fine pointers only) and a rolling label.
 * The arrow chip fills on hover; all motion is transform-only.
 */
export function MagneticButton({ children, variant = 'primary', icon = true, className = '', ...props }: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const inner = useRef<HTMLSpanElement | null>(null);

  const onMove = (event: MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el || !window.matchMedia('(pointer: fine)').matches || prefersReducedMotion()) return;
    const r = el.getBoundingClientRect();
    const x = event.clientX - r.left - r.width / 2;
    const y = event.clientY - r.top - r.height / 2;
    el.style.transform = `translate3d(${x * 0.22}px, ${y * 0.32}px, 0)`;
    if (inner.current) inner.current.style.transform = `translate3d(${x * 0.1}px, ${y * 0.14}px, 0)`;
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = '';
    if (inner.current) inner.current.style.transform = '';
  };

  const base =
    variant === 'primary'
      ? 'bg-accent text-white hover:bg-fg hover:text-bg'
      : 'border border-line text-fg hover:border-fg';

  const chip = variant === 'primary' ? 'bg-bg text-accent-soft' : 'bg-fg text-bg';

  return (
    <a
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`group inline-flex min-h-[56px] items-center justify-between gap-4 rounded-full py-2 pl-7 pr-2 font-display text-[0.95rem] font-semibold transition-[transform,background-color,border-color,color] duration-500 ease-expo ${
        icon ? '' : 'pr-7'
      } ${base} ${className}`}
      {...props}
    >
      <span ref={inner} className="roll transition-transform duration-500 ease-expo">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
      {icon ? (
        <span
          aria-hidden="true"
          className={`grid h-10 w-10 place-items-center rounded-full transition-transform duration-500 ease-expo group-hover:rotate-45 ${chip}`}
        >
          <FiArrowUpRight />
        </span>
      ) : null}
    </a>
  );
}
