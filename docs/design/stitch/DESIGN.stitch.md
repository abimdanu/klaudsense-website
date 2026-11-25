---
name: Klaudsense Direct
colors:
  surface: '#F6F8FF'
  surface-dim: '#d5d9f0'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3ff'
  surface-container: '#ebedff'
  surface-container-high: '#e3e7fe'
  surface-container-highest: '#dee1f9'
  on-surface: '#161b2b'
  on-surface-variant: '#424655'
  inverse-surface: '#2b3041'
  inverse-on-surface: '#eff0ff'
  outline: '#737687'
  outline-variant: '#c2c6d8'
  surface-tint: '#0054d6'
  primary: '#0054d4'
  on-primary: '#ffffff'
  primary-container: '#216cfd'
  on-primary-container: '#ffffff'
  inverse-primary: '#b3c5ff'
  secondary: '#5700e2'
  on-secondary: '#ffffff'
  secondary-container: '#7035fe'
  on-secondary-container: '#e9dfff'
  tertiary: '#8c1bd4'
  on-tertiary: '#ffffff'
  tertiary-container: '#a741ef'
  on-tertiary-container: '#ffffff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae1ff'
  primary-fixed-dim: '#b3c5ff'
  on-primary-fixed: '#001849'
  on-primary-fixed-variant: '#003fa4'
  secondary-fixed: '#e8deff'
  secondary-fixed-dim: '#cdbdff'
  on-secondary-fixed: '#20005f'
  on-secondary-fixed-variant: '#4f00d0'
  tertiary-fixed: '#f3daff'
  tertiary-fixed-dim: '#e2b6ff'
  on-tertiary-fixed: '#2f004d'
  on-tertiary-fixed-variant: '#6d00ab'
  background: '#faf8ff'
  on-background: '#161b2b'
  surface-variant: '#dee1f9'
  card: '#FFFFFF'
  ink: '#0B1020'
  muted: '#5B6580'
  line: '#E3E8F5'
  link: '#1A56D6'
  dark-bg: '#0B1020'
  dark-surface: '#0F1630'
  dark-card: '#111A33'
  dark-ink: '#F5F7FF'
  dark-muted: '#A9B2CC'
  dark-line: '#243055'
  dark-link: '#8FB2FF'
  grad-cloud-start: '#0B3FB0'
  grad-cyber-start: '#3B1FA8'
  grad-ai-start: '#5B2BE0'
  grad-ai-end: '#A23BEA'
typography:
  display:
    fontFamily: Space Grotesk
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 64px
    letterSpacing: -0.03em
  display-mobile:
    fontFamily: Space Grotesk
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 44px
    fontWeight: '600'
    lineHeight: 52px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  title-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  title-sm:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
    letterSpacing: 0em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: -0.005em
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0em
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 2rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
  section-desktop: 6rem
  section-mobile: 4rem
---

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
Files: white wordmark (dark backgrounds), dark-text wordmark (light backgrounds). Gradient swoosh
and dot are never recolored. Favicon: swoosh + dot only.
