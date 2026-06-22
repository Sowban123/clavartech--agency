import { FiMail } from 'react-icons/fi';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';


export function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="section-shell flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
       <div>
  <a href="/" className="inline-block">
    <img
      src="image2.png"
      alt="ClavarTech"
      className="h-14 w-auto object-contain"
    />
  </a>

  <p className="mt-3 max-w-lg text-sm leading-6 text-ink">
    Premium websites, e-commerce stores, and custom applications for businesses that care about quality.
  </p>
</div>
        <div className="flex items-center gap-3">
  <a
    href="mailto:mohammedsowban008@gmail.com"
    className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-ink transition hover:border-accent hover:text-white"
  >
    <FiMail />
  </a>

  <a
    href="https://www.instagram.com/clavartech?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
    target="_blank"
    rel="noopener noreferrer"
    className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-ink transition hover:border-accent hover:text-white"
  >
    <FaInstagram />
  </a>

  <a
    href="https://wa.me/7904853464"
    target="_blank"
    rel="noopener noreferrer"
    className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-ink transition hover:border-accent hover:text-white"
  >
    <FaWhatsapp />
  </a>
</div>
      </div>
      <div className="section-shell mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-ink sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 ClavarTech. All rights reserved.</p>
        <p>Built for speed, clarity, and trust.</p>
      </div>
    </footer>
  );
}
