import type { ComponentType, ReactNode } from 'react';
import { useLayoutEffect, useRef, useState } from 'react';
import type { AppVisualKind } from '../types/content';

/**
 * Code-drawn illustrations for applications that have no public URL.
 * Drawn on a fixed 800 x 550 canvas and scaled uniformly like an image, so the composition
 * is identical at every screen size. Each app gets its own accent colour.
 */

function Chrome({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 border-b border-white/[0.07] px-4 py-3">
      <span className="flex gap-1.5" aria-hidden="true">
        <i className="h-2 w-2 rounded-full bg-white/20" />
        <i className="h-2 w-2 rounded-full bg-white/20" />
        <i className="h-2 w-2 rounded-full bg-white/20" />
      </span>
      <span className="mx-auto rounded-full bg-white/[0.06] px-4 py-1 text-[10px] tracking-wide text-white/50">{label}</span>
    </div>
  );
}

const bar = (w: string, extra = '') => <i className={`block h-2 rounded-full bg-white/15 ${extra}`} style={{ width: w }} />;

function Sidebar({ name, color, items }: { name: string; color: string; items: string[] }) {
  return (
    <div className="space-y-2.5 border-r border-white/[0.06] p-4">
      <span className="mb-4 block font-display text-sm font-bold" style={{ color }}>
        {name}
      </span>
      {items.map((item, i) => (
        <span key={item} className={`block rounded-md px-2 py-1 text-[10px] ${i === 0 ? 'bg-white/10 text-white' : 'text-white/45'}`}>
          {item}
        </span>
      ))}
    </div>
  );
}

function Hrms() {
  const teal = '#5EEAD4';
  return (
    <div className="flex h-full flex-col bg-[#0E0F12] text-white">
      <Chrome label="HR dashboard" />
      <div className="grid flex-1 grid-cols-[19%_1fr]">
        <Sidebar name="HRMS" color={teal} items={['Dashboard', 'Employees', 'Leave', 'Reports', 'Roles']} />
        <div className="flex flex-col gap-3 p-4">
          <div className="grid grid-cols-3 gap-3">
            {['Employees', 'On leave', 'Requests'].map((k, i) => (
              <div key={k} className="rounded-xl bg-white/[0.04] p-3">
                <span className="block text-[9px] uppercase tracking-wider text-white/45">{k}</span>
                <span className="mt-2 block h-3 rounded-full" style={{ width: `${70 - i * 18}%`, background: i === 0 ? teal : 'rgba(255,255,255,0.25)' }} />
              </div>
            ))}
          </div>
          <div className="flex h-[30%] items-end gap-1.5 rounded-xl bg-white/[0.03] p-3">
            {[40, 62, 48, 75, 58, 82, 66, 90, 72, 60, 78, 85].map((h, i) => (
              <span key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: i === 7 ? teal : 'rgba(255,255,255,0.14)' }} />
            ))}
          </div>
          <div className="flex-1 space-y-2.5 rounded-xl bg-white/[0.03] p-3">
            {[0, 1, 2, 3].map((r) => (
              <div key={r} className="flex items-center gap-3">
                <span className="h-5 w-5 rounded-full bg-white/15" />
                {bar(`${30 + r * 7}%`)}
                <span
                  className="ml-auto rounded-full px-2 py-0.5 text-[9px] font-semibold text-black"
                  style={{ background: r % 3 === 1 ? '#FBBF24' : teal }}
                >
                  {r % 3 === 1 ? 'Pending' : 'Approved'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Crm() {
  const violet = '#A78BFA';
  const columns = [
    { name: 'New leads', cards: 3 },
    { name: 'Contacted', cards: 2 },
    { name: 'Proposal', cards: 2 },
    { name: 'Won', cards: 1 },
  ];
  return (
    <div className="flex h-full flex-col bg-[#100E15] text-white">
      <Chrome label="CRM: sales pipeline" />
      <div className="grid flex-1 grid-cols-[19%_1fr]">
        <Sidebar name="CRM" color={violet} items={['Pipeline', 'Customers', 'Leads', 'Follow-ups', 'Reports']} />
        <div className="flex flex-col p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-display text-base font-semibold">Pipeline</span>
            <span className="rounded-full px-3 py-1 text-[10px] font-semibold text-black" style={{ background: violet }}>
              + New lead
            </span>
          </div>
          <div className="grid flex-1 grid-cols-4 gap-3">
            {columns.map((col, ci) => (
              <div key={col.name} className="flex flex-col gap-2 rounded-xl bg-white/[0.03] p-2.5">
                <span className="flex items-center justify-between text-[10px] text-white/60">
                  {col.name}
                  <i className="h-1.5 w-1.5 rounded-full" style={{ background: ci === 3 ? '#4ADE80' : violet }} />
                </span>
                {Array.from({ length: col.cards }).map((_, i) => (
                  <div key={i} className="space-y-2 rounded-lg border border-white/[0.06] bg-white/[0.05] p-2.5">
                    <div className="flex items-center gap-2">
                      <span className="h-4 w-4 rounded-full bg-white/20" />
                      {bar(`${55 - i * 10}%`, 'bg-white/30')}
                    </div>
                    {bar('80%')}
                    <div className="flex justify-between">
                      {bar('30%')}
                      <span className="h-3 w-8 rounded-full" style={{ background: `${violet}55` }} />
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Retail() {
  const amber = '#FBBF24';
  return (
    <div className="flex h-full flex-col bg-[#12100C] text-white">
      <Chrome label="Retail: billing" />
      <div className="grid flex-1 grid-cols-[1fr_38%] gap-4 p-4">
        <div className="flex flex-col gap-3">
          <div className="flex gap-2">
            <span className="flex-1 rounded-lg bg-white/[0.06] px-3 py-2 text-[10px] text-white/40">Scan barcode or search product…</span>
            <span className="rounded-lg px-3 py-2 text-[10px] font-semibold text-black" style={{ background: amber }}>
              Add
            </span>
          </div>
          <div className="grid flex-1 grid-cols-4 gap-2.5">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="flex flex-col rounded-xl bg-white/[0.04] p-2">
                <div className="flex-1 rounded-lg" style={{ background: i % 3 === 0 ? `${amber}33` : 'rgba(255,255,255,0.07)' }} />
                <div className="mt-2 space-y-1.5">{bar('70%')}{bar('35%', 'bg-white/30')}</div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            {['Today’s sales', 'Bills', 'Low stock'].map((k, i) => (
              <div key={k} className="rounded-xl bg-white/[0.04] p-2.5">
                <span className="block text-[9px] uppercase tracking-wider text-white/45">{k}</span>
                <span className="mt-2 block h-2.5 rounded-full" style={{ width: `${65 - i * 15}%`, background: i === 0 ? amber : 'rgba(255,255,255,0.25)' }} />
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col rounded-xl border border-white/[0.07] bg-white/[0.03] p-3">
          <span className="font-display text-sm font-semibold">Current bill</span>
          <div className="mt-3 flex-1 space-y-2.5">
            {[0, 1, 2, 3, 4].map((r) => (
              <div key={r} className="flex items-center gap-2">
                {bar(`${40 + (r % 3) * 10}%`)}
                <span className="ml-auto text-[10px] text-white/50">×{(r % 3) + 1}</span>
                {bar('18%', 'bg-white/30')}
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-dashed border-white/15 pt-3">
            <span className="text-[10px] uppercase tracking-wider text-white/50">Total</span>
            <span className="h-3 w-16 rounded-full" style={{ background: amber }} />
          </div>
          <span className="mt-3 rounded-lg py-2 text-center text-[11px] font-semibold text-black" style={{ background: amber }}>
            Print bill
          </span>
        </div>
      </div>
    </div>
  );
}

function Phone({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative h-[480px] w-[236px] rounded-[34px] border border-white/15 bg-[#0B0D0A] p-2.5 shadow-2xl ${className}`}>
      <div className="h-full overflow-hidden rounded-[26px] bg-[#111410]">{children}</div>
      <span className="absolute left-1/2 top-4 h-4 w-20 -translate-x-1/2 rounded-full bg-black" />
    </div>
  );
}

function QuickCommerce() {
  const green = '#4ADE80';
  return (
    <div className="relative flex h-full items-center justify-center gap-8 overflow-hidden bg-[#0C110D]">
      <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl" style={{ background: `${green}22` }} />
      {/* Home / catalogue */}
      <Phone className="-rotate-6 translate-y-6">
        <div className="flex flex-col gap-2.5 p-3 pt-9 text-white">
          <span className="text-[9px] text-white/50">Delivering to · Home</span>
          <span className="font-display text-base font-bold leading-tight">
            Groceries in <span style={{ color: green }}>minutes</span>
          </span>
          <span className="rounded-lg bg-white/[0.07] px-2.5 py-1.5 text-[9px] text-white/40">Search products…</span>
          <div className="grid grid-cols-4 gap-1.5">
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i} className="aspect-square rounded-lg" style={{ background: i % 3 === 0 ? `${green}40` : 'rgba(255,255,255,0.08)' }} />
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="rounded-xl bg-white/[0.05] p-2">
                <div className="h-14 rounded-lg bg-white/[0.08]" />
                <div className="mt-1.5 space-y-1">{bar('70%')}</div>
                <span className="mt-1.5 block rounded-md py-0.5 text-center text-[8px] font-bold text-black" style={{ background: green }}>
                  ADD
                </span>
              </div>
            ))}
          </div>
        </div>
      </Phone>
      {/* Order tracking */}
      <Phone className="rotate-3 -translate-y-4">
        <div className="flex h-full flex-col p-3 pt-9 text-white">
          <span className="font-display text-sm font-bold">Your order</span>
          <div
            className="relative mt-2.5 h-40 rounded-xl"
            style={{ background: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.04) 0 6px, transparent 6px 14px), #151a15' }}
          >
            <svg viewBox="0 0 200 150" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <path d="M30 120 C 70 110, 80 60, 120 60 S 160 30, 175 25" fill="none" stroke={green} strokeWidth="3" strokeDasharray="6 5" />
              <circle cx="30" cy="120" r="6" fill="white" />
              <circle cx="175" cy="25" r="7" fill={green} />
            </svg>
          </div>
          <div className="mt-3 rounded-xl bg-white/[0.05] p-2.5">
            <span className="text-[9px] uppercase tracking-wider text-white/50">Arriving in</span>
            <span className="block font-display text-2xl font-bold" style={{ color: green }}>
              ··· min
            </span>
          </div>
          <div className="mt-3 space-y-2.5">
            {['Order placed', 'Packed', 'On the way'].map((step, i) => (
              <div key={step} className="flex items-center gap-2 text-[10px]">
                <span className="h-3 w-3 rounded-full" style={{ background: i < 2 ? green : 'rgba(255,255,255,0.2)' }} />
                <span className={i < 2 ? 'text-white' : 'text-white/45'}>{step}</span>
              </div>
            ))}
          </div>
        </div>
      </Phone>
    </div>
  );
}

const visuals: Record<AppVisualKind, ComponentType> = {
  hrms: Hrms,
  crm: Crm,
  retail: Retail,
  quickcommerce: QuickCommerce,
};

const DESIGN_W = 800;
const DESIGN_H = 550;

export function ProjectVisual({ kind, title }: { kind: AppVisualKind; title: string }) {
  const Visual = visuals[kind];
  const ref = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => setScale(el.clientWidth / DESIGN_W);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      role="img"
      aria-label={`Illustration of the ${title} application`}
      className="relative aspect-[800/550] w-full select-none overflow-hidden"
    >
      <div className="absolute left-0 top-0 origin-top-left" style={{ width: DESIGN_W, height: DESIGN_H, transform: `scale(${scale})` }}>
        <Visual />
      </div>
    </div>
  );
}
