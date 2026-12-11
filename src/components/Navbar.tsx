import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { contact, navItems } from '../data/site';
import { EASE, startScroll, stopScroll } from '../lib/motion';
import { Logo } from './Logo';

type NavbarProps = { currentPath: string };

export function Navbar({ currentPath }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const menuButton = useRef<HTMLButtonElement | null>(null);

  // Transparent at the top, solid once scrolled; hides on scroll down, returns on scroll up.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 24);
      setHidden(y > 400 && y > lastY.current);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [currentPath]);

  useEffect(() => {
    if (!open) return;
    stopScroll();
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      startScroll();
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500 ease-expo ${
          hidden && !open ? '-translate-y-full' : 'translate-y-0'
        } ${solid && !open ? 'border-b border-line bg-bg/80 backdrop-blur-xl' : 'border-b border-transparent bg-transparent'}`}
      >
        <nav aria-label="Main" className="shell flex h-[76px] items-center justify-between gap-6">
          <a href="/" aria-label="ClavarTech home" className="relative z-10">
            <Logo />
          </a>

          <ul className="hidden items-center gap-9 lg:flex">
            {navItems.slice(1, 5).map((item) => {
              const active = currentPath === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className="group relative py-2 text-sm font-medium text-fg"
                  >
                    <span className="roll">
                      <span>{item.label}</span>
                      <span aria-hidden="true">{item.label}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`absolute -bottom-0.5 left-0 h-px bg-accent transition-all duration-500 ease-expo ${
                        active ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="relative z-10 flex items-center gap-3">
            <a
              href="/contact"
              className="group hidden min-h-[44px] items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-fg hover:text-bg sm:inline-flex"
            >
              <span className="roll">
                <span>Let’s talk</span>
                <span aria-hidden="true">Let’s talk</span>
              </span>
            </a>
            <button
              ref={menuButton}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="site-menu"
              className="group inline-flex min-h-[44px] items-center gap-3 rounded-full border border-line px-4 text-sm font-medium text-fg transition-colors hover:border-fg lg:hidden"
            >
              <span>{open ? 'Close' : 'Menu'}</span>
              <span className="relative flex h-2.5 w-5 flex-col justify-between" aria-hidden="true">
                <span
                  className={`h-px w-full bg-fg transition-transform duration-500 ease-expo ${open ? 'translate-y-[4.5px] rotate-45' : ''}`}
                />
                <span
                  className={`h-px w-full bg-fg transition-transform duration-500 ease-expo ${open ? '-translate-y-[4.5px] -rotate-45' : ''}`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Full-screen menu (mobile / tablet) */}
      <AnimatePresence>
        {open ? (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-40 flex flex-col bg-coal pt-[76px] lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)', transition: { duration: 0.8, ease: EASE } }}
            exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.6, ease: EASE, delay: 0.1 } }}
          >
            <nav aria-label="Mobile" className="shell flex flex-1 flex-col justify-center">
              <ul>
                {navItems.map((item, i) => {
                  const active = currentPath === item.href;
                  return (
                    <li key={item.href} className="overflow-hidden border-b border-line">
                      <motion.a
                        href={item.href}
                        aria-current={active ? 'page' : undefined}
                        initial={{ y: '100%' }}
                        animate={{ y: '0%', transition: { duration: 0.9, ease: EASE, delay: 0.2 + i * 0.05 } }}
                        exit={{ y: '100%', transition: { duration: 0.4, ease: EASE } }}
                        className="flex items-baseline justify-between py-3 font-display text-[clamp(2.4rem,11vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.04em]"
                      >
                        <span className={active ? 'serif-accent text-accent-soft' : ''}>{item.label}</span>
                        <span className="font-sans text-xs font-medium tracking-normal text-mute">0{i + 1}</span>
                      </motion.a>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <motion.div
              className="shell flex flex-col gap-2 pb-10 pt-6 text-sm text-mute sm:flex-row sm:justify-between"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.5 } }}
              exit={{ opacity: 0 }}
            >
              <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
                Chat on WhatsApp
              </a>
              <a href={contact.instagramHref} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
                Instagram {contact.instagramHandle}
              </a>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
