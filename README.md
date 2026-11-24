# Klaudsense website

Marketing site for **Klaudsense** (PT. Klaudsense Era Solusi). Built with Astro
(static output), Tailwind CSS v4, and small vanilla TypeScript scripts for the
interactive bits (chat demo, product slider, theme toggle, booking picker, mobile menu).

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
```

Other scripts:

- `npm run build` — type-checks (`astro check`) then builds static output to `dist/`
- `npm run preview` — serves the built `dist/` locally

## Structure

- `src/pages/index.astro` — Home: hero + chat demo, product slider, Why Klaudsense,
  Our Approach, About Us, Contact (booking picker)
- `src/pages/what-we-do.astro` — What We Do: four alternating product blocks + closing CTA
- `src/components/` — Navbar, ThemeToggle, Footer, Logo, Hero, ChatDemo, ProductSlider,
  ProductBlock, WhyKlaudsense, Approach, About, Contact, BookingPicker
- `src/content/products/*.md` — one markdown file per product (frontmatter only); this
  drives both the What We Do blocks and the home slider, nothing is hardcoded in templates
- `src/lib/booking.ts` — the booking seam: `getAvailability()` and `submitBooking()`.
  Sample data today; swaps to a Google Apps Script endpoint via `PUBLIC_BOOKING_ENDPOINT`
- `src/styles/global.css` (Tailwind import + design tokens + component styles),
  `src/styles/fonts.css` (@font-face declarations)

Source of truth for content and design: `docs/PRODUCT.md`, `docs/SITEMAP.md`,
`docs/DESIGN.md`, and `docs/prototype/index.html`.

## Before going live (TODO)

1. **Fonts** — drop the real `.woff2` files into `public/fonts/` with these exact names
   (declared in `src/styles/fonts.css`): `clash-grotesk-500.woff2`, `clash-grotesk-600.woff2`,
   `clash-grotesk-700.woff2`, `inter-400.woff2`, `inter-500.woff2`, `inter-600.woff2`.
   Get Clash Grotesk from Fontshare and Inter from rsms.me/inter (both free); do not load
   from a CDN. Until added, the site falls back to system fonts and the build prints 6
   harmless “didn’t resolve at build time” warnings (they go away once the files exist).
2. **Logo** — `public/brand/` is empty; `src/components/Logo.astro` is a clearly-marked
   placeholder. Add `logo-light.svg` (dark text, for light backgrounds) and
   `logo-dark.svg` (white, for dark backgrounds), switched by theme. The gradient
   swoosh/dot are never recolored.
3. **Booking endpoint** — set `PUBLIC_BOOKING_ENDPOINT` in your hosting/CI environment.
   See `.env.example`. Until then `src/lib/booking.ts` uses sample data.
4. **Imagery** — the slider illustrations are placeholders (line art).
