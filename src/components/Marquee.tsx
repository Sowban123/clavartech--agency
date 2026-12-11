import type { ReactNode } from 'react';

/** Infinite ticker. Content is duplicated for a seamless loop; the copy is hidden from screen readers. */
export function Marquee({ items, className = '', separator }: { items: string[]; className?: string; separator?: ReactNode }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span className="px-6 md:px-10">{item}</span>
          {separator ?? <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />}
        </li>
      ))}
    </ul>
  );

  return (
    <div className={`relative flex overflow-hidden ${className}`}>
      <div className="marquee-track flex w-max animate-marquee">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
