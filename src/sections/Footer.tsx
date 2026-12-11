import { FiArrowUp } from 'react-icons/fi';
import { contact, navItems } from '../data/site';
import { Wordmark } from '../components/Wordmark';
import { scrollToTop } from '../lib/motion';

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-coal pt-20 md:pt-28">
      <div className="shell grid gap-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <img
            src="/brand/logo-dark.png"
            alt="ClavarTech: We build. We fix. We empower."
            width={533}
            height={360}
            loading="lazy"
            decoding="async"
            className="mb-12 h-auto w-44 md:w-52"
          />
          <p className="font-serif text-4xl italic leading-tight text-fg md:text-5xl">
            Have an idea?
            <br />
            <span className="text-accent-soft">Let’s make it real.</span>
          </p>
          <a
            href="/contact"
            className="group mt-8 inline-flex min-h-[48px] items-center gap-3 rounded-full bg-accent px-6 font-display font-semibold text-white transition-colors hover:bg-fg hover:text-bg"
          >
            <span className="roll">
              <span>Start a project</span>
              <span aria-hidden="true">Start a project</span>
            </span>
          </a>
        </div>

        <nav aria-label="Footer" className="md:col-span-2 md:col-start-7">
          <h2 className="label">Sitemap</h2>
          <ul className="mt-5 space-y-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="group inline-flex min-h-[36px] items-center text-fg/85 hover:text-fg">
                  <span className="roll">
                    <span>{item.label}</span>
                    <span aria-hidden="true" className="text-accent-soft">
                      {item.label}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="label">Contact</h2>
          <ul className="mt-5 space-y-1 text-fg/85">
            <li>
              <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[36px] items-center hover:text-accent-soft">
                Chat on WhatsApp
              </a>
            </li>
            <li>
              <a href={contact.instagramHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[36px] items-center hover:text-accent-soft">
                Instagram {contact.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="shell mt-20 flex flex-col gap-4 border-t border-line py-6 text-sm text-mute sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} ClavarTech. All rights reserved.</p>
        <button
          type="button"
          onClick={() => scrollToTop(true)}
          className="group inline-flex min-h-[44px] items-center gap-2 self-start hover:text-fg sm:self-auto"
        >
          Back to top
          <FiArrowUp aria-hidden="true" className="transition-transform duration-500 ease-expo group-hover:-translate-y-1" />
        </button>
      </div>

      <div className="shell">
        <Wordmark inView rest="12%" />
      </div>
    </footer>
  );
}
