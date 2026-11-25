# Klaudsense website

Marketing site for **Klaudsense** (PT. Klaudsense Era Solusi). Built with Astro
(static output), Tailwind CSS v4, and small vanilla TypeScript scripts for interactive
components (chat preview, product showcase, logomark journey, vertical timeline,
partner conveyor, theme toggle, booking picker, mobile menu).

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
```

Other scripts:

- `npm run build`: type-checks (`astro check`) then builds static output to `dist/`
- `npm run preview`: serves the built `dist/` locally

## Structure

- `src/pages/index.astro`: Home (Hero + chat preview, Product showcase, Logomark
  journey approach, Why Klaudsense, Partner conveyor, Leadership photo stack, Contact +
  booking picker)
- `src/pages/what-we-do.astro`: What We Do (three alternating product blocks, How we
  do it timeline, closing CTA banner)
- `src/components/`: `Navbar`, `ThemeToggle`, `Footer`, `Logo`, `Hero`, `ChatDemo`,
  `ProductSlider`, `LogomarkJourney`, `WhyKlaudsense`, `PartnerConveyor`, `Leadership`,
  `Contact`, `BookingPicker`, `ProductBlock`, `HowWeDoIt`
- `src/content/products/*.md`: one markdown file per core offering (`ai-applications`,
  `cloud`, `cyber-security`), driving both Home and What We Do
- `src/lib/booking.ts`: booking seam (`getAvailability()` and `submitBooking()`), using
  sample WIB availability until `PUBLIC_BOOKING_ENDPOINT` is set
- `src/styles/global.css` (Tailwind v4 theme + light/dark CSS variables + base styles)
  and `src/styles/fonts.css` (self-hosted `@font-face` declarations)

Source of truth: `AGENTS.md`, `docs/PRODUCT.md`, `docs/SITEMAP.md`, and `docs/DESIGN.md`.

## Before going live

1. **Booking endpoint**: set `PUBLIC_BOOKING_ENDPOINT` in your hosting environment (see
   `.env.example`) to connect the live Google Apps Script calendar web app.
2. **Partner logos**: replace the `[Partner logo]` placeholders in
   `src/components/PartnerConveyor.astro` once partner approval is confirmed.
3. **Leadership photos**: replace the `[Photo]` placeholders in
   `src/components/Leadership.astro` with real leadership and event photography.
