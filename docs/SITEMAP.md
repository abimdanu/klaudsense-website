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
2. **Product showcase** (`#solutions`): "Time to switch to AI-driven growth" + lead,
   center-stage peek carousel with cross-fading atmospheric backdrop in flagship order:
   1. AI Applications for Business (`Flagship practice`), 2. Cloud Services,
   3. Cyber Security. Each card links `[Learn more]` to its block on `/what-we-do`.
3. **Our approach** (`#approach`, `LogomarkJourney`): interactive 4-step Klaudsense
   logomark swoosh + dot path (Discovery & Assessment, Strategy Development,
   Recommendation, Partnership) with hover/focus/tap popovers on desktop, vertical
   curved path on mobile, and a bottom capability bar (`[See everything we do]` ->
   `/what-we-do` + `[Let’s talk]`).
4. **Why Klaudsense** (`#why-klaudsense`): 5 cards in a 3-column grid; the 5th card
   spans 2 columns with `[Let’s talk]`.
5. **Partner conveyor**: "Trusted by and partnered with" container-bounded scrolling
   strip using `[Partner logo]` placeholders, with pause on hover/focus, an icon-only
   Pause/Play button at the right end of the row, and static layout under
   `prefers-reduced-motion`.
6. **Leadership / About Us** (`#about`): horizontally scattered stack of 3 overlapping
   3:4 portrait frames (captioned with Tienniwaty, Roy Adrianto, and Andreas Barli +
   roles) paired with "The people behind Klaudsense" headline and summary over the
   `people-background.jpg` section backdrop.
7. **Contact** (`#contact`): direct contact + Jakarta and Surabaya office cards on the
   left; **Let’s talk** callback request form + WhatsApp button on the right.
8. **Footer**: 3-column footer (Brand blurb, Jakarta & Surabaya offices, Navigation) +
   copyright bar.

## What We Do page (`/what-we-do`, `#what-we-do`)
Centered "What we do" header ("Building the foundations for modern, intelligent, and secure businesses" + intro paragraph), followed by a sticky vertical stack of three interactive gradient offering cards (`#ai-applications`, `#cloud`, `#cyber-security` via `ProductCard.astro` with wrapped capability chips, a reserved-height detail panel, animated inline SVG scenes, and `[Let’s talk]`, falling back to a static list on short screens, no JS, or `prefers-reduced-motion`), the 4-step `#how-we-do-it` vertical timeline (`HowWeDoIt.astro`), and the closing "Every organization’s priorities are different" `[Let’s talk]` banner.

## About Us page (`/about-us`, `#about-main`)
1. **Hero**: centered "About us" display heading and "Technology decisions should begin with the business itself." subline over pure-CSS theme-aware radial gradients.
2. **Our story** (`#our-story`, `AboutStory.astro`): full-bleed `135deg` brand gradient showcase with 3 clickable story chapters (`The problem`, `Our belief`, `Our mission`), auto-advancing `6000ms` progress indicator, right-anchored coded SVG constellation (`opacity: 0.2`), `Pause`/`Play` toggle button, `1 / 3` counter pill, and `Prev`/`Next` controls.
3. **Our northstar** (`#northstar`, `AboutNorthstar.astro`): two-column desktop split pairing the "Our northstar" display heading with a 2x2 grid of principle cards (`Client outcomes first`, `Independent advice`, `Practical transformation`, `Long-term partnerships`).
4. **Leadership** (`#leadership`, `AboutLeadership.astro`): interactive 3-card portrait row (`Tienniwaty`, `Roy Adrianto`, `Andreas Barli`) over `people-background.jpg` with theme-aware scrim; expanding a leader reveals their tucked bio card alongside dimmed inactive cards on desktop or inline below the selected card on mobile (`< 900px`).

## Callback contact flow
Visitor enters name, preferred channel (`whatsapp` default or `email`), contact detail
(phone or email), optional company, optional interest area (`AI Applications for Business`,
`Cloud Services`, `Cyber Security`, `Not sure yet`), optional message, optional preferred
day (`any` or next 7 weekdays in `Asia/Jakarta`), and optional preferred time window WIB
(`any`, `morning` 09:00 to 12:00, `afternoon` 13:00 to 17:00), checks consent, and submits
`[Let’s talk]` or taps `[Chat on WhatsApp]`.

Payload (`POST` via `src/lib/contact.ts` with `Content-Type: text/plain;charset=utf-8` to
`PUBLIC_CONTACT_ENDPOINT`):
`{ name, channel, contact, company, interest, message, preferredDay, preferredTime, consent: true, timezone: "Asia/Jakarta", sourcePath, submittedAt, honeypot }`.

Fallbacks when `PUBLIC_CONTACT_ENDPOINT` is unset: dev builds simulate success with a
local note; production builds hide the form and show the WhatsApp button (if
`PUBLIC_WHATSAPP_NUMBER` is set) or direct email (`info@klaudsense.co.id`). The legacy
picker (`BookingPicker.astro`, `src/lib/booking.ts`) stays unused behind `FEATURES.booking = false`.

## Not building
- Standalone `/team` page (leadership lives in `#about` on Home)
- Retired sections: "Klaudsense Assist", "The story of Klaudsense" (mission/values),
  and standalone "Our location"
