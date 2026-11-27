# AGENTS.md: Klaudsense website

Marketing website for **Klaudsense** (PT. Klaudsense Era Solusi), a vendor-neutral
technology advisory partner for cloud, cybersecurity, and AI. Goal of the site: make
business visitors understand what we do and **Let’s talk** (request a callback).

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
- `docs/SITEMAP.md`: pages, sections, navigation, callback contact flow
- `docs/DESIGN.md`: colors, surface tokens, components, theme behavior
- `docs/design/stitch/`: desktop light visual references (`screen.png` + `DESIGN.stitch.md`)
- `docs/prototype/index.html`: legacy prototype reference

Precedence: `AGENTS.md` and `docs/PRODUCT.md` win on brand rules and facts. `docs/DESIGN.md`
(incorporating Stitch visual tokens) governs layout and styling. If something is not
covered, ask instead of inventing it.

## Quality skill (`antislop`)
- Apply the `antislop` skills in `.agents/skills/` (`antislop`, `antislop-ui`,
  `antislop-copywriting`, `antislop-human`, `antislop-layoutmobile`, `antislop-code`)
  **during** implementation, then run an audit pass at the end against the changed UI
  and copy, listing any issues before fixing them.
- Precedence: `AGENTS.md` and `docs/` decide brand facts and required copy; the
  `antislop` skill decides stylistic and craft quality.

## Stack
- Astro (static output), Tailwind CSS v4, TypeScript only where it helps.
- Interactivity (hero chat preview, product showcase, logomark journey, timeline,
  partner conveyor, theme toggle, callback form) uses small vanilla TypeScript/JS
  scripts. Do not introduce React or other UI frameworks unless asked.
- Routes: `/` (Home) and `/what-we-do`. No `/team` page.
- Product content lives in `src/content/products/` (one markdown file per product), not
  hardcoded in templates.
- Deploy target: static hosting (Cloudflare Pages or Netlify), domain `klaudsense.co.id`.

## Typography and alignment (important)
- **Clash Grotesk**: display font, the base of the Klaudsense logo. Use for the hero,
  section titles, product names, and large or standout text.
- **Inter**: body and UI font. Use for descriptions, buttons (for example "Let’s talk"),
  nav links, form fields, captions, and any small text that should not stand out.
- Self-host both from `public/fonts/` as `.woff2`. Declare them with `@font-face` in
  `src/styles/fonts.css`. Do not load fonts or icon sets from Google Fonts or any CDN.
- Use `font-display: swap`. Preload Clash Grotesk 700 and Inter 400.
- Expose them as CSS variables and Tailwind tokens: `--font-display` (Clash Grotesk)
  and `--font-body` (Inter), each with a system fallback stack. Never hardcode font
  names in components; use `--font-display` / `--font-body` or `font-display` / `font-body`.
- Weights: Clash Grotesk 500, 600, 700. Inter 400, 500, 600.
- Alignment and casing: centered section titles are allowed where the design specifies
  them, while all body and card text stays left-aligned. Keep sentence case everywhere.
  Do **not** use eyebrow pills or small uppercase category labels.

## Design rules
- Brand colors: blue `#216CFD`, violet `#6F34FD`, gradient 135deg blue to violet.
  Full token table (light and dark) is in `docs/DESIGN.md`. Define them once as CSS
  variables and Tailwind theme values in `src/styles/global.css`.
- Light and dark mode: follow the system setting by default, allow manual override
  through the navbar icon button (moon/sun icon only, never text), store the choice in
  localStorage, and set `data-theme` on `<html>` before first paint to avoid a flash.
  Style dark mode via `:root[data-theme="dark"]`, never OS-bound `dark:` utilities.
- Logo: use the dark-text wordmark (`public/brand/logo-light.svg`) on light backgrounds
  and the white wordmark (`public/brand/logo-dark.svg`) on dark ones, swapped via
  `:root[data-theme="dark"]`. Never recolor the swoosh and dot.
- Cards and product boxes use rounded corners (20px to 28px), while form inputs use
  12px radius so controls remain visually distinct from pill buttons. Illustrations use
  clean inline SVGs; never use stock imagery.

## Content rules
- Language: English only.
- The primary call to action is **"Let’s talk"** everywhere. Never "Book a consultation".
- Flagship offering is **AI Applications for Business** (singular "Business"), listed
  first, followed by **Cloud Services** and **Cyber Security**. Do not reference
  "Klaudsense Assist"; the hero chat preview is titled **"Your AI Assistant (Soon)"**.
- Positioning is vendor neutral and outcome focused. Do not claim exclusive AWS
  partnership, certifications, SLAs, trial terms, client names, event names, metrics,
  or testimonials that are not in `docs/PRODUCT.md`.
- Mark any placeholder clearly (`[Partner logo]`, `[Photo]`).
- Use typographic apostrophes and quotes in visible text (’ “ ”), and avoid em dashes.

## Contact flow (Let’s talk callback request)
- Visitors submit a callback request (optional preferred day and WIB time window) or open
  WhatsApp directly; the earlier day-and-hour picker is switched off behind a feature
  flag (`FEATURES.booking = false`).
- All callback request logic lives in one module (`src/lib/contact.ts`) with
  `submitCallbackRequest(payload)`. Requests create Google Calendar follow-up events via
  a Google Apps Script web app.
- The endpoint URL comes from an environment variable (`PUBLIC_CONTACT_ENDPOINT`).
  Never hardcode URLs, keys, or calendar IDs in the repository.
- Times are shown in WIB (Asia/Jakarta, UTC+7).

## Quality bar
- Responsive from 360px wide up. Mobile navigation must work below 900px.
- Accessible: semantic HTML, visible focus states, WCAG AA color contrast, 44px minimum
  tap targets, labels on icon-only buttons and form fields, alt text, and full support
  for `prefers-reduced-motion`.
- Fast: no unnecessary JavaScript, sized media elements, fonts preloaded as above.

## How to work
- Before saying a task is done, run `npm run build` and fix any errors.
- Make small, reviewable changes. Ask before large restructures.
- When you are unsure about company facts, wording, or design intent, ask the owner.
