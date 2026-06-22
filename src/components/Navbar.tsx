import { useState } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { navItems } from '../data/site';


type NavbarProps = {
  currentPath: string;
};

export function Navbar({ currentPath }: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav-enter fixed left-0 right-0 top-0 z-50 px-4 py-4">
      <div className="relative mx-auto w-full max-w-6xl">
        <nav className="flex items-center justify-between rounded-full border border-white/10 bg-background/72 px-4 py-3 shadow-card backdrop-blur-2xl">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3">
            <img
              src="image2.png"
              alt="ClavarTech"
              className="h-8 w-auto object-contain sm:h-10 md:h-12"
            />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-7 text-sm font-medium text-ink lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`transition hover:text-white ${
                  currentPath === item.href ? 'text-white' : ''
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <a
            href="/contact"
            className="hidden items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-background transition hover:bg-secondary hover:text-white lg:inline-flex"
          >
            Book a call <FiArrowUpRight />
          </a>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="group relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 transition hover:border-white/20 lg:hidden"
          >
            <span className="relative flex h-3.5 w-4 flex-col justify-between">
              <span
                className={`h-px w-full rounded-full bg-ink transition-all duration-300 ease-out group-hover:bg-white ${
                  open ? 'translate-y-[6.5px] rotate-45' : ''
                }`}
              />
              <span
                className={`h-px w-full rounded-full bg-ink transition-all duration-200 ease-out group-hover:bg-white ${
                  open ? 'scale-x-0 opacity-0' : ''
                }`}
              />
              <span
                className={`h-px w-full rounded-full bg-ink transition-all duration-300 ease-out group-hover:bg-white ${
                  open ? '-translate-y-[6.5px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </nav>

        {/* Mobile Navigation Panel — absolute overlay, doesn't push page content */}
        <div
          className={`absolute left-0 right-0 top-full mt-2 origin-top overflow-hidden rounded-3xl border border-white/10 bg-background/95 shadow-card backdrop-blur-2xl transition-all duration-200 ease-out lg:hidden ${
            open
              ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
              : 'pointer-events-none -translate-y-2 scale-95 opacity-0'
          }`}
        >
          <div className="flex flex-col gap-1 p-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-3 py-2 text-sm font-medium text-ink transition hover:bg-white/5 hover:text-white ${
                  currentPath === item.href ? 'text-white' : ''
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-background transition hover:bg-secondary hover:text-white"
            >
              Book a call <FiArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}