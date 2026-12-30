# Klaudsense Design System (v0.4)

## Personality & Liveliness Dial
Trustworthy, modern, calm-confident. Enterprise-safe, not stuffy.
- Dial: `ENERGY 2 / RHYTHM 3 / MOTION 2`

## Color
Defined once in `src/styles/global.css` under `:root` and `:root[data-theme="dark"]`
(never OS-bound Tailwind `dark:` classes).

| Token | Light | Dark (`data-theme="dark"`) |
|---|---|---|
| `--blue` | `#216CFD` | `#216CFD` |
| `--violet` | `#6F34FD` | `#6F34FD` |
| `--grad` | `linear-gradient(135deg, #216CFD, #6F34FD)` | same |
| `--bg` | `#FFFFFF` | `#0B1020` |
| `--surface` | `#F6F8FF` | `#0F1630` |
| `--surface-low` | `#F3F3FF` | `#121B38` |
| `--surface-container` | `#EBEDFF` | `#162042` |
| `--surface-high` | `#E3E7FE` | `#1C2951` |
| `--card` | `#FFFFFF` | `#111A33` |
| `--ink` | `#0B1020` | `#F5F7FF` |
| `--muted` | `#5B6580` | `#A9B2CC` |
| `--line` | `#E3E8F5` | `#243055` |
| `--link` | `#1A56D6` | `#8FB2FF` |
| `--primary-text` | `#0054D4` | `#8FB2FF` |
| `--secondary-text` | `#5700E2` | `#CDBDFF` |
| `--badge-blue-bg` / `fg` | `#DAE1FF` / `#003FA4` | `#162856` / `#C4D4FF` |
| `--badge-violet-bg` / `fg` | `#E8DEFF` / `#4F00D0` | `#261B58` / `#E2D6FF` |
| `--logomark-dim` | `#C7CEE6` | `#2A365C` |

Product block gradients (`#FFFFFF` text on all, verified >= 4.5:1 WCAG AA):
- AI Applications for Business (flagship): `#5B2BE0 -> #A23BEA`
- Cloud Services: `#0B3FB0 -> #216CFD`
- Cyber Security: `#3B1FA8 -> #6F34FD`

## Theme
Moon/sun icon button (no text, 44x44px). Default follows the system setting; manual
choice is stored in `localStorage` and applied to `<html data-theme="...">` before first
paint. Logo swaps via plain CSS (`logo-light.svg` on light, `logo-dark.svg` on dark).

## Typography & Alignment (self-hosted, no CDN)
- **Clash Grotesk** (`--font-display`): hero, section titles, product names, large
  standout text. Weights 500, 600, 700.
- **Inter** (`--font-body`): descriptions, buttons ("Let’s talk"), nav, forms,
  captions, small UI text. Weights 400, 500, 600.
- Files: `public/fonts/*.woff2`, declared in `src/styles/fonts.css`, `font-display: swap`.
- Centered section titles are allowed where the Stitch layout specifies them; all body
  and card text stays left-aligned.
- Sentence case everywhere. **No** eyebrow pills or small uppercase category labels.

## Shape and spacing
- Deliberate radius hierarchy: `999px` buttons and chips, `24px`–`28px` feature/product
  cards, `16px`–`20px` inner sub-cards, `12px` form inputs/selects/textareas.
- Max width `1200px` (`32px` desktop horizontal padding, `16px` mobile).
- Section padding `96px` desktop / `64px` mobile. Minimum interactive tap target `44px`.

## Components
- **Buttons**: primary gradient pill (`.btn.p`), secondary surface pill (`.btn.s`),
  white pill on gradient banners (`.btn.on-color`).
- **Hero chat preview** (`ChatDemo.astro`): titled "Your AI Assistant (Soon)", sample
  enterprise Q&A with document source badges.
- **Foundation story** (`FoundationStory.astro` + `FoundationDiagram.astro`, Home post-hero):
  46/54 desktop sticky split (`--pin-length: 260svh`, `--nav-offset: calc(80px + env(safe-area-inset-top, 0px))`,
  `BEATS = [0, 0.32, 0.64]`, lock at `0.82`). Active beat uses `--ink`; `past` (`--k: 1`)
  and `upcoming` (`--k: 0`) use `--muted`, with key phrases clipped via `--k` in `#216CFD -> #6F34FD`
  (`#7AA8FF -> #C5A6FF` in dark mode). Right `480x560` SVG stacks cracked Legacy blocks,
  Cloud slab (`#216CFD -> #0B3FB0`), AI ghost/filled slab (`#5B2BE0 -> #A23BEA`), and `3px`
  Security perimeter (`#6F34FD`, `#B49BFF` in dark mode). Falls back to static 3-beat stacked snapshots `< 900px`, `<= 620px`
  height, `prefers-reduced-motion: reduce`, and `<noscript>`.
- **Product showcase** (`ProductSlider.astro`): center-stage peek carousel with
  cross-fading backdrop, active card elevated, capability scope visual panel on right.
- **Logomark journey** (`LogomarkJourney.astro`, Home only): uses
  `public/brand/Klaudsense_Logomark.svg` masked in dim vs. `#216CFD -> #6F34FD`
  gradient layers, lighting progressively across steps 1 to 4 with non-overlapping
  popovers on desktop and a vertical curved path on mobile.
- **Product stack cards** (`ProductCard.astro`, `/what-we-do`): sticky stacking
  `24px`-radius gradient cards with alternating `7fr / 5fr` layout, interactive
  capability chips, reserved-height `aria-live="polite"` detail panel, and animated
  4:3 inline SVGs.
- **How we do it** (`HowWeDoIt.astro`, `/what-we-do` only): 4-step vertical timeline
  with scroll-linked gradient rail and key outcome boxes.
- **Leadership** (`Leadership.astro`): horizontally scattered 3-card overlapping stack
  (`aspect-ratio: 3 / 4` portrait frames lifting on hover) paired with editorial
  headline and summary over `public/images/people/people-background.webp` and a theme-aware
  contrast scrim.
- **Partner conveyor** (`PartnerConveyor.astro`): container-bounded, edge-masked marquee
  of `[Partner logo]` slots with hover/focus pause, a 44x44px icon-only Pause/Play
  button on the right, and a reduced-motion fallback.
- **Callback request form** (`CallbackForm.astro`, gated over `BookingPicker.astro` via
  `FEATURES.booking = false`): `12px`-radius inputs/selects/textarea (`min-height: 46px`),
  44px-min pill radio chips (`fieldset`/`legend`) for channel, WIB day, and WIB time window
  (checked state uses `--grad` with `#FFFFFF` text, focus ring uses `3px solid var(--link)`),
  consent checkbox, inline `aria-describedby` errors, `aria-live` status banner, WhatsApp
  secondary button, and accessible confirmation view.

## Product stack card (`ProductCard.astro` + `what-we-do.astro`)
- **Card geometry & shadow:** `border-radius: 24px`, `height: min(78svh, 640px)` when
  stacked, `padding: clamp(22px, 4.2svh, 48px)` desktop / `clamp(16px, 2.4svh, 26px)`
  mobile, `gap: clamp(20px, 3vw, 44px)` desktop / `clamp(12px, 1.8svh, 20px)` mobile,
  stack row gap `clamp(28px, 4svh, 48px)` (`24px` at `max-width: 768px`), and
  `box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.3), 0 24px 48px -12px rgba(11, 16, 32, 0.28)`.
- **Gradient endpoints (`135deg`, white `#FFFFFF` text):**
  - AI Applications for Business: `#5B2BE0` to `#A23BEA` (illustration right)
  - Cloud Services: `#0B3FB0` to `#216CFD` (illustration left on desktop)
  - Cyber Security: `#3B1FA8` to `#6F34FD` (illustration right)
- **Translucent surfaces:** detail panel uses `rgba(11, 16, 32, 0.18)` with
  `1px solid rgba(255, 255, 255, 0.22)` (`border-radius: 16px`,
  `padding: clamp(12px, 2svh, 20px) clamp(14px, 2vw, 22px)` desktop / `10px 14px` mobile);
  illustration frame uses `rgba(255, 255, 255, 0.08)` with
  `1px solid rgba(255, 255, 255, 0.18)` (`border-radius: 20px`, `4 / 3` desktop,
  `clamp(88px, 15svh, 148px)` height on mobile).
- **Chips & progress badge:** `44px`-min pill buttons (`border-radius: 999px`); unselected
  chips use `rgba(11, 16, 32, 0.18)` fill and `1.5px solid rgba(255, 255, 255, 0.45)`
  border (`rgba(11, 16, 32, 0.28)` / `#FFFFFF` hover); selected chips use `#FFFFFF` fill
  with `var(--card-accent)` text (`font-weight: 600`), cross-fading panel copy over `150ms`.
  Progress badge (`1 / 3`..`3 / 3`, `aria-hidden="true"`) uses `rgba(11, 16, 32, 0.22)`
  fill and `1px solid rgba(255, 255, 255, 0.24)` at top-right (`clamp(16px, 2.6svh, 28px)`).
- **Motion, stacking & fallbacks:** sticky cascade offsets `14px`, `28px`, `42px` below
  the navbar (`80px` desktop, `73px` mobile) plus `env(safe-area-inset-top, 0px)`; scroll
  progress `--p` (`0..1`) scales receding cards to `0.94`, fades `.card-dim` (`#0B1020`) up
  to `0.24` opacity, and shifts illustrations `-18px` desktop / `-8px` mobile. Six small
  `rgba(255, 255, 255, 0.18)` perimeter shapes drift on `13s` to `23s` `ease-in-out`
  `alternate` loops, paused off screen and when covered. On fine pointers, chips lift `-2px`
  on hover and `Let’s talk` runs a `400ms` one-cycle `±3deg` wiggle on hover/`:focus-visible`.
  Short viewports (`< 640px` desktop, `< 760px` mobile, or overflowing content),
  `prefers-reduced-motion: reduce`, and `<noscript>` drop sticky stacking and animations to
  show a static vertical card list (with all summaries expanded when JS is off).

## Logo & Imagery
- Brand files in `public/brand/`: `logo-light.svg` (dark wordmark), `logo-dark.svg`
  (white wordmark), `Klaudsense_Logomark.svg` (swoosh + dot), and `public/favicon.svg`.
- Placeholders are explicitly labeled (`[Partner logo]`, `[Photo]`). No stock imagery.
