# Klaudsense Design System (v0.3)

## Personality
Trustworthy, modern, calm-confident. Enterprise-safe, not stuffy.

## Color
| Token | Light | Dark |
|---|---|---|
| --blue (primary) | #216CFD | #216CFD |
| --violet (secondary) | #6F34FD | #6F34FD |
| --grad | linear-gradient(135deg, #216CFD, #6F34FD) | same |
| --bg | #FFFFFF | #0B1020 |
| --surface | #F6F8FF | #0F1630 |
| --card | #FFFFFF | #111A33 |
| --ink | #0B1020 | #F5F7FF |
| --muted | #5B6580 | #A9B2CC |
| --line | #E3E8F5 | #243055 |
| --link | #1A56D6 | #8FB2FF |

Product block gradients (white text on all):
- Klaudsense Assist: #216CFD -> #6F34FD
- Cloud Services: #0B3FB0 -> #216CFD
- Cyber Security: #3B1FA8 -> #6F34FD
- AI Applications: #5B2BE0 -> #A23BEA

Contrast: white on #216CFD is about 4.5:1, so use bold or large text on blue.

## Theme
Moon/sun icon button (no text). Default follows the system setting; manual choice
is stored in localStorage. Logo swaps automatically (dark-text on light, white on dark).

## Typography (self-hosted, no CDN)
- **Clash Grotesk** (display; base font of the Klaudsense logo): hero, section titles,
  product names, any large or standout text. Weights 500, 600, 700.
- **Inter** (body and UI): descriptions, buttons such as "Book a demo", nav, forms,
  captions, small text. Weights 400, 500, 600.
- Files: `public/fonts/*.woff2`, declared in `src/styles/fonts.css`, `font-display: swap`.
- Tokens: `--font-display`, `--font-body`, each with a system fallback stack.
- Sentence case, left-aligned.

## Shape and spacing
Radius 24px product boxes and slider, 20px picker, 999px pills. Max width 1200px.
Section padding 96px desktop / 64px mobile.

## Components
- Buttons: primary gradient pill; secondary outlined pill; white pill on colored panels.
- Hero chat demo: user bubbles blue, bot bubbles on --surface, source line under answers.
- Product slider: scroll-snap, two halves (text left, illustration right), arrows + dots.
- Product blocks (What We Do): colored name panel 1.6fr vs points panel 1fr,
  alternating sides, dots colored per product.
- Booking picker: day chips, slot chips (taken slots struck through), selected state uses gradient.

## Logo
Files: white wordmark (dark backgrounds), dark-text wordmark (light backgrounds; the
prototype uses a generated version, replace with the official file). Gradient swoosh
and dot are never recolored. Favicon: swoosh + dot only.

## Imagery
Slider uses placeholder line illustrations (cloud, shield, network). Replace with real
photography or branded art when available.
