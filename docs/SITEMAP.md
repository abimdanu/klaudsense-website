# Sitemap (v0.5)

Static Astro site with three routes (`/`, `/what-we-do`, and `/about-us`).

## Navigation (fixed navbar)
Home | What We Do | About Us | Contact | [theme icon] | [Let’s talk]
- "What We Do" opens `/what-we-do`.
- "About Us" opens `/about-us`.
- "Contact" (`/#contact`) scrolls to the Contact section on Home from any route.
- Below 900px, links collapse into a labeled `Menu` drawer.
- Theme icon (moon/sun) toggles light and dark mode (`data-theme` on `<html>`) and
  stores the choice in `localStorage`.

## Home (`/`, `#top`)
1. **Hero**: tagline (`Transforming Legacy Into Intelligence`), subline, `[Let’s talk]`
   + `[Explore what we do]`; interactive **Your AI Assistant (Soon)** sample chat preview
   card on the right.
2. **The Foundation** (`#foundation-story`, `FoundationStory.astro`): three-beat editorial
   story ("Good technology starts with the right foundation.", "As technology expands,
   risk grows.", "When those two meet, AI becomes real.") paired with an interactive
   cross-section SVG (`Legacy`, `Cloud`, `AI`, `Security`); pinned scroll-driven reading
   focus on desktop (`--pin-length: 260svh`) and stacked one-shot beat snapshots on mobile
   and reduced motion.
3. **Product showcase** (`#solutions`): "Time to switch to AI-driven growth" + lead,
   center-stage peek carousel with cross-fading atmospheric backdrop in flagship order:
   1. AI Applications for Business (`Flagship practice`), 2. Cloud Services,
   3. Cyber Security. Each card links `[Learn more]` to its block on `/what-we-do`.
4. **Our approach** (`#approach`, `LogomarkJourney`): interactive 4-step Klaudsense
   logomark swoosh + dot path (Discovery & Assessment, Strategy Development,
   Recommendation, Partnership) with hover/focus/tap popovers on desktop, vertical
   curved path on mobile, and a bottom capability bar (`[See everything we do]` ->
   `/what-we-do` + `[Let’s talk]`).
5. **Why Klaudsense** (`#why-klaudsense`): 5 cards in a 3-column grid; the 5th card
   spans 2 columns with `[Let’s talk]`.
6. **Partner conveyor**: "Trusted by and partnered with" container-bounded scrolling
   strip using `[Partner logo]` placeholders, with pause on hover/focus, an icon-only
   Pause/Play button at the right end of the row, and static layout under
   `prefers-reduced-motion`.
7. **Leadership / About Us** (`#about`): horizontally scattered stack of 3 overlapping
   3:4 portrait frames (captioned with Tienniwaty, Roy Adrianto, and Andreas Barli +
   roles) paired with "The people behind Klaudsense" headline and summary over the
   `people-background.webp` section backdrop.
8. **Contact** (`#contact`): stacked email + LinkedIn card and Jakarta/Surabaya office
   cards (with `Maps →` links) on the left; **Let’s talk** email request form on the right.
9. **Footer**: 3-column footer (Brand blurb + email/LinkedIn, Jakarta office + `Maps →`,
   Surabaya office + `Maps →`) + copyright bar.

## What We Do page (`/what-we-do`, `#what-we-do`)
Centered "What we do" header ("Building the foundations for modern, intelligent, and secure businesses" + intro paragraph), followed by a sticky vertical stack of three interactive gradient offering cards (`#ai-applications`, `#cloud`, `#cyber-security` via `ProductCard.astro` with wrapped capability chips, a reserved-height detail panel, animated inline SVG scenes, and `[Let’s talk]`, falling back to a static list on short screens, no JS, or `prefers-reduced-motion`), the 4-step `#how-we-do-it` vertical timeline (`HowWeDoIt.astro`), and the closing "Every organization’s priorities are different" `[Let’s talk]` banner.

## About Us page (`/about-us`, `#about-main`)
1. **Hero**: centered "About us" display heading and "Technology decisions should begin with the business itself." subline over pure-CSS theme-aware radial gradients.
2. **Our story** (`#our-story`, `AboutStory.astro`): full-bleed `135deg` brand gradient showcase with 3 clickable story chapters (`The problem`, `Our belief`, `Our mission`), auto-advancing `6000ms` progress indicator, right-anchored coded SVG constellation (`opacity: 0.2`), `Pause`/`Play` toggle button, `1 / 3` counter pill, and `Prev`/`Next` controls.
3. **Our northstar** (`#northstar`, `AboutNorthstar.astro`): two-column desktop split pairing the "Our northstar" display heading with a 2x2 grid of principle cards (`Client outcomes first`, `Independent advice`, `Practical transformation`, `Long-term partnerships`).
4. **Leadership** (`#leadership`, `AboutLeadership.astro`): interactive 3-card portrait row (`Tienniwaty`, `Roy Adrianto`, `Andreas Barli`) over `people-background.webp` with theme-aware scrim; expanding a leader reveals their tucked bio card alongside dimmed inactive cards on desktop or inline below the selected card on mobile (`< 900px`).

## Contact request flow
Visitor enters required name, company, work email, and one or more interest areas
(`AI Applications for Business`, `Cloud Services`, `Cyber Security`, or `Not sure yet`),
plus an optional challenge message ("What challenge are you looking to solve?"), checks
consent, and submits `[Let’s talk]`.

Payload (`POST` via `src/lib/contact.ts` with `Content-Type: text/plain;charset=utf-8` to
`PUBLIC_CONTACT_ENDPOINT`):
`{ name, email, company, interests, message, consent: true, timezone: "Asia/Jakarta", sourcePath, submittedAt, honeypot }`.

The Google Apps Script web app (`scripts/apps-script/Code.gs`) sends a notification email to
`info@klaudsense.co.id` on each valid submission. Fallbacks when `PUBLIC_CONTACT_ENDPOINT` is
unset: dev builds simulate success with a local note; production builds hide the form and
show the direct email (`info@klaudsense.co.id`). The legacy picker (`BookingPicker.astro`,
`src/lib/booking.ts`) stays unused behind `FEATURES.booking = false`.

## Not building
- Standalone `/team` page (leadership lives in `#about` on Home)
- Retired sections: "Klaudsense Assist", "The story of Klaudsense" (mission/values),
  and standalone "Our location"
