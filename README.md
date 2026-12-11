# ClavarTech: Digital Product Studio Website

Marketing site for **ClavarTech**, built with React + Vite.

## Stack

- React 19, TypeScript, Vite
- Tailwind CSS (design tokens in `tailwind.config.js`)
- Three.js + React Three Fiber + Drei for the hero sculpture (lazy-loaded)
- GSAP + ScrollTrigger (scroll-scrubbed text, pinned horizontal process)
- Framer Motion (text reveals, page transitions, menu)
- Lenis smooth scrolling (synced to GSAP's ticker)
- Formspree for the contact form

## Design system: "Studio Noir"

| Token | Value | Use |
| --- | --- | --- |
| `bg` / `coal` / `coal2` | `#0A0A0A` / `#121212` / `#1A1A1A` | Page and surfaces |
| `line` | `#262626` | Borders and dividers |
| `fg` | `#F2F1EC` | Primary text |
| `mute` | `#A1A19A` | Secondary text (7:1 on `bg`) |
| `accent` | `#0068F0` | Logo blue: fills, borders, large type (white text on it) |
| `accent-soft` | `#4C9AFF` | Small blue text on the dark background |

Type: **Inter Tight** (display), **Instrument Serif** italic (editorial accents), **Inter** (body).

## Getting started

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

`vercel.json` rewrites every route to `index.html`, so deep links such as `/about` work on Vercel.

## Project structure

```text
src/
  App.tsx            routing, page transitions, preloader, SEO
  data/site.ts       all copy: contact details, services, case studies, process, FAQ
  lib/               motion helpers (GSAP/Lenis), intro context
  components/        HeroScene (3D), Navbar, Reveal, MagneticButton, Wordmark,
                     ProjectVisual (code-drawn case-study art), ServiceMotif, PageHero, ...
  sections/          Hero, Intro, Services, Work, Why, Process, Contact, FAQ, Footer
  pages/             Home, About, Services, Portfolio, Process, Contact
```

To change text, contact details, services or case studies, edit `src/data/site.ts`.

## Motion and accessibility

- Everything respects `prefers-reduced-motion`. The 3D scene, smooth scrolling, parallax and the pinned
  scroll are skipped, and content renders in its final state.
- The WebGL loop pauses when the hero is off-screen or a page transition starts.
- Keyboard: skip link, visible focus rings, and a mobile menu that closes with Escape (focus returns to the menu button).
