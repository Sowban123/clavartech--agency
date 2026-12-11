import type { ServiceMotif as Kind } from '../types/content';

/**
 * A distinct line-drawn emblem for each service. Every motif has one moving part
 * that reacts to hover on the parent `.group` (transform/opacity only).
 */
const t = 'transition-transform duration-700 ease-expo [transform-box:fill-box] [transform-origin:center]';

export function ServiceMotif({ kind, className = '' }: { kind: Kind; className?: string }) {
  const common = {
    viewBox: '0 0 120 80',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true,
  };

  switch (kind) {
    case 'web':
      return (
        <svg {...common}>
          <rect x="14" y="10" width="92" height="60" rx="5" />
          <path d="M14 22h92" />
          <circle cx="22" cy="16" r="1.6" fill="currentColor" />
          <circle cx="28" cy="16" r="1.6" fill="currentColor" />
          <g className={`${t} origin-left group-hover:scale-x-[1.35]`} style={{ transformOrigin: 'left' }}>
            <path d="M24 34h40" strokeWidth="4" />
          </g>
          <path d="M24 44h56" />
          <path d="M24 52h44" />
          <rect x="24" y="58" width="18" height="6" rx="3" />
        </svg>
      );
    case 'webapp':
      return (
        <svg {...common}>
          <rect x="10" y="10" width="100" height="60" rx="5" />
          <path d="M34 10v60" />
          <path d="M17 20h10M17 28h10M17 36h10" />
          {[44, 58, 72, 86].map((x, i) => (
            <rect
              key={x}
              x={x}
              y={60 - (12 + i * 8)}
              width="8"
              height={12 + i * 8}
              className={`${t} group-hover:scale-y-125`}
              style={{ transformOrigin: 'bottom', transitionDelay: `${i * 60}ms` }}
            />
          ))}
          <path d="M42 60h60" />
        </svg>
      );
    case 'mobile':
      return (
        <svg {...common}>
          <g className={`${t} group-hover:-rotate-12`}>
            <rect x="44" y="6" width="32" height="68" rx="7" />
            <path d="M55 12h10" />
            <rect x="50" y="22" width="20" height="14" rx="2" />
            <path d="M50 44h20M50 51h14" />
            <circle cx="60" cy="64" r="2.5" />
          </g>
          <path d="M24 30c-4 4-4 16 0 20M96 30c4 4 4 16 0 20" />
        </svg>
      );
    case 'uiux':
      return (
        <svg {...common}>
          <path
            d="M14 62C30 10 70 10 106 30"
            strokeDasharray="140"
            className="transition-[stroke-dashoffset] duration-1000 ease-expo [stroke-dashoffset:0] group-hover:[stroke-dashoffset:140]"
          />
          <path d="M14 62C30 10 70 10 106 30" strokeOpacity="0.25" />
          <path d="M14 62l18-46M106 30l-30-18" strokeOpacity="0.5" />
          <rect x="10" y="58" width="8" height="8" fill="currentColor" />
          <rect x="102" y="26" width="8" height="8" fill="currentColor" />
          <circle cx="32" cy="16" r="3" />
          <circle cx="76" cy="12" r="3" />
        </svg>
      );
    case 'software':
      return (
        <svg {...common}>
          <g className={`${t} group-hover:-translate-x-2`}>
            <path d="M40 20L18 40l22 20" strokeWidth="2" />
          </g>
          <g className={`${t} group-hover:translate-x-2`}>
            <path d="M80 20l22 20-22 20" strokeWidth="2" />
          </g>
          <path d="M66 14L54 66" />
        </svg>
      );
    case 'crm':
      return (
        <svg {...common}>
          <path d="M60 40L22 16M60 40L98 16M60 40L22 64M60 40L98 64" strokeOpacity="0.6" />
          <circle cx="22" cy="16" r="6" />
          <circle cx="98" cy="16" r="6" />
          <circle cx="22" cy="64" r="6" />
          <circle cx="98" cy="64" r="6" />
          <g className={`${t} group-hover:rotate-90 group-hover:scale-125`}>
            <rect x="51" y="31" width="18" height="18" rx="3" fill="currentColor" />
          </g>
        </svg>
      );
    case 'commerce':
      return (
        <svg {...common}>
          <g className={`${t} group-hover:-translate-y-2`}>
            <path d="M34 28h52l-5 42H39z" />
            <path d="M48 28v-6a12 12 0 0 1 24 0v6" />
          </g>
          <g className={`${t} group-hover:rotate-12`}>
            <path d="M84 46l14 0 0 14-8 8-14-14z" fill="currentColor" fillOpacity="0.15" />
            <circle cx="92" cy="52" r="1.8" fill="currentColor" />
          </g>
        </svg>
      );
  }
}
