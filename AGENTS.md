# AGENTS.md: Klaudsense website

Marketing website for **Klaudsense** (PT. Klaudsense Era Solusi), a vendor-neutral
technology advisory partner for cloud, cybersecurity, and AI. Goal of the site: make
business visitors understand what we do and **Book a demo**.

## About the owner (adapt your explanations)
- The owner is a backend engineer with no frontend background.
- When you introduce a frontend concept (component, island, utility class, CSS
  variable), explain it in one or two sentences, using backend analogies where useful.
- Prefer simple, readable, boring code. Small changes. After each change, say what
  you changed and which files.
- Do not add dependencies, frameworks, or build tooling without asking first.

## Source of truth
Read these before working on content or UI:
- `docs/PRODUCT.md`: company facts, offerings, voice, content rules
- `docs/SITEMAP.md`: pages, sections, navigation, booking flow
- `docs/DESIGN.md`: colors, components, theme behavior
- `docs/prototype/index.html`: visual and behavioral reference of the approved prototype

If the prototype and the docs disagree, the docs win. If something is not covered,
ask instead of inventing it.

## Stack
- Astro (static output), Tailwind CSS, TypeScript only where it helps.
- Interactivity (hero chat demo, product slider, theme toggle, booking picker) uses
  small vanilla TypeScript/JS scripts. Do not introduce React or other UI frameworks
  unless asked.
- Routes: `/` (Home) and `/what-we-do`. No `/team` page.
- Product content lives in `src/content/` (one markdown file per product), not
  hardcoded in templates.
- Deploy target: static hosting (Cloudflare Pages or Netlify), domain `klaudsense.co.id`.

## Typography (important)
- **Clash Grotesk**: display font, the base of the Klaudsense logo. Use for the hero,
  section titles, product names, and any large or standout text.
- **Inter**: body and UI font. Use for descriptions, buttons (for example "Book a demo"),
  nav links, form fields, captions, and any small text that should not stand out.
- Self-host both from `public/fonts/` as `.woff2`. Declare them with `@font-face` in
  `src/styles/fonts.css`. Do not load fonts from Google Fonts or any CDN.
- Use `font-display: swap`. Preload Clash Grotesk (the weight used in the hero) and
  Inter regular.
- Expose them as CSS variables and Tailwind tokens: `--font-display` (Clash Grotesk)
  and `--font-body` (Inter), each with a system fallback stack. Never hardcode font
  names in components; use `font-display` / `font-body` utilities.
- Weights: Clash Grotesk 500, 600, 700. Inter 400, 500, 600.
- The prototype used Plus Jakarta Sans as a stand-in. Do not carry it over.

## Design rules
- Brand colors: blue `#216CFD`, violet `#6F34FD`, gradient 135deg blue to violet.
  Full token table (light and dark) is in `docs/DESIGN.md`. Define them once as CSS
  variables and Tailwind theme values.
- Light and dark mode: follow the system setting by default, allow manual override
  through the navbar icon button (moon/sun icon only, never text), store the choice in
  localStorage, and set `data-theme` on `<html>` before first paint to avoid a flash.
- Logo: use the white wordmark on dark backgrounds and the dark-text wordmark on light
  ones, switched by theme. Never recolor the gradient swoosh and dot. Files go in
  `public/brand/`.
- Text is left-aligned, sentence case. Cards and product boxes use large rounded
  corners (24px). No decorative stock imagery. Illustrations are simple line art.

## Content rules
- Language: English only.
- The primary call to action is **"Book a demo"** everywhere. Never "Book a consultation".
- Positioning is vendor neutral and outcome focused. Do not claim exclusive AWS
  partnership, certifications, trial terms, client names, metrics, or testimonials
  that are not in `docs/PRODUCT.md`.
- No fake testimonials or invented logos. Mark any placeholder clearly.
- Use typographic apostrophes and quotes in visible text (’ “ ”).

## Booking (Book a demo)
- The day and hour picker is front-end only today, using sample availability.
- All booking logic lives in one module (`src/lib/booking.ts`), with one function to
  fetch availability and one to submit a booking. Real data will come from a Google
  Apps Script web app.
- The endpoint URL comes from an environment variable (`PUBLIC_BOOKING_ENDPOINT`).
  Never hardcode URLs, keys, or calendar IDs in the repository.
- Times are shown in WIB (Asia/Jakarta, UTC+7).

## Quality bar
- Responsive from 360px wide up. Mobile navigation must work (hamburger below ~900px).
- Accessible: semantic HTML, visible focus states, color contrast AA, labels on
  icon-only buttons, alt text, respect `prefers-reduced-motion`.
- Fast: no unnecessary JavaScript, optimized images, fonts preloaded as above.

## How to work
- Before saying a task is done, run `npm run build` and fix any errors.
- Make small, reviewable changes. Ask before large restructures.
- When you are unsure about company facts, wording, or design intent, ask the owner.
