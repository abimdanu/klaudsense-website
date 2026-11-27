# Sitemap (v0.4)

Static Astro site with two routes (`/` and `/what-we-do`).

## Navigation (fixed navbar)
Home | What We Do | About Us | Contact | [theme icon] | [Let’s talk]
- "What We Do" opens `/what-we-do`. "About Us" (`/#about`) and "Contact" (`/#contact`)
  scroll to their Home sections from either route.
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
1. **Header**: centered "What we do" title, "Building the foundations for modern,
   intelligent, and secure businesses", and introductory paragraph.
2. **Three alternating product blocks** (`7fr / 5fr`):
   - `#ai-applications`: AI Applications for Business (Flagship practice)
   - `#cloud`: Cloud Services
   - `#cyber-security`: Cyber Security
   Each block pairs a gradient summary panel + `[Let’s talk]` with card-styled
   capability points.
3. **How we do it** (`#how-we-do-it`, `HowWeDoIt`): interactive 4-step vertical timeline
   pairing each advisory phase with its key outcome.
4. **Closing CTA banner**: "Every organization’s priorities are different" +
   `[Let’s talk]`.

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
