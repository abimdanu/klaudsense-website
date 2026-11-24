# Sitemap (v0.3)

Prototype is one HTML file with two views switched by URL hash. Target stack: Astro
with real routes (`/` and `/what-we-do`).

## Navigation (fixed navbar)
Home | What We Do | Our Approach | About Us | Contact | [theme icon] | [Book a demo]
- "What We Do" opens the What We Do page. The others scroll to home sections.
- Theme icon (moon/sun) toggles light and dark mode; remembers the choice.

## Home (`/`, hash `#top`)
1. Hero: tagline, subline, [Book a demo] + [Explore what we do]; interactive
   Klaudsense Assist chat demo on the right.
2. "Time to switch to AI-driven growth" + subtitle, then a 3-slide product slider
   (Cloud Services, Cyber Security, AI Applications for Business). Each slide: left =
   title, description, [Learn more]; right = supporting image. Learn more opens the
   matching block on the What We Do page.
3. Why Klaudsense (5 points)
4. Our Approach (4 steps) with subtitle: solutions, not just products
5. About Us (`#about`): story, mission, four values, leadership, location
6. Contact (`#contact`): offices, email, LinkedIn, Book a demo day and hour picker
7. Footer

## What We Do page (`/what-we-do`, hash `#what-we-do`)
- Intro: "Building the foundations for modern, intelligent, and secure businesses"
- Four product blocks, alternating left/right, colored name panel wider than the
  points panel, each with [Book a demo]. Anchors: `#assist`, `#cloud`,
  `#cyber-security`, `#ai-applications`
- Closing: "Every organization's priorities are different" + [Book a demo]

## Booking flow
Pick a weekday (next 10) -> pick a 1-hour slot (09-11, 13-16 WIB) -> details (name,
work email, company, format, topic, notes) -> confirm.
Status: front-end only with sample availability. Production: Google Apps Script web
app reads calendar free/busy and creates the event (with Meet link) for the visitor.

## Not building
/team page (leadership lives inside About Us).
