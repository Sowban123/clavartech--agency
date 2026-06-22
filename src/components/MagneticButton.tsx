import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { useRef } from 'react';

type MagneticButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: 'primary' | 'ghost';
};

export function MagneticButton({ children, variant = 'primary', className = '', ...props }: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement | null>(null);

  const onMouseMove = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const element = ref.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    element.style.transform = `translate(${x * 0.16}px, ${y * 0.22}px)`;
  };

  const onMouseLeave = () => {
    if (ref.current) ref.current.style.transform = 'translate(0, 0)';
  };

  const styles =
    variant === 'primary'
      ? 'bg-primary text-white shadow-glow hover:bg-secondary'
      : 'border border-white/15 bg-white/5 text-white hover:bg-white/10';

  return (
    <a
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={`magnetic inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-bold transition ${styles} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
