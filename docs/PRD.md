# Product Requirements Document: Ana Clean Service

## Purpose & Target User

Ana Clean Service (`annacleanservice.com`) is a marketing and quote-request web application for an owner-operated residential cleaning business serving Greater Kansas City and Johnson County, KS (Overland Park, Leawood, Prairie Village, Mission Hills, Olathe, Lenexa, Shawnee, and Kansas City).

### Target Users

- **Homeowners & Renters:** Local residents seeking one-time deep cleans, recurring upkeep, move-in/move-out cleaning, or space organization.
- **Business Owner (Ana):** Receives structured quote requests via Web3Forms email delivery or direct SMS/phone inquiries (`(913) 731-7373`, `annacleanservice3@gmail.com`).

## Core Capabilities

### Service Showcase & Trust Signals

- Presents four core offerings (`Standard Residential Cleaning`, `Deep Cleaning`, `Move-In / Move-Out`, `Space Organization`) in `Services.tsx`.
- Provides a room-by-room maintenance vs. deep-clean comparison (`Checklist.tsx`) and priority service-area ZIP directory (`ServiceAreas.tsx`).
- Displays curated and Nextdoor-featured photos (`Gallery.tsx`).
- Highlights verified neighbor testimonials with the 2025 Nextdoor Neighborhood Favorite badge (`Testimonials.tsx`), FAQ accordion (`FAQ.tsx`), and 24-hour satisfaction guarantee.

### 5-Step Interactive Estimate Builder (`ContactForm.tsx`)

- Pre-selects service type from URL hash (`#contact-standard`, `#contact-deep`, `#contact-move`, `#contact-organize`).
- Captures home size (`1`–`5+` bedrooms, `1`–`3+` bathrooms) and cleaning frequency (`One-Time`, `Bi-Weekly` 15% off, `Weekly` 20% off, `Monthly` 10% off).
- Supports optional add-ons (`Inside Oven`, `Inside Refrigerator`, `Inside Cabinets`, `Interior Windows`, `Pet Hair Treatment`) and arrival window selection (`morning`, `afternoon`, `flexible`).
- Renders a live `Estimate Summary` sidebar as selections update.

### Multi-Channel Lead Capture

- Submits structured `FormData` to `https://api.web3forms.com/submit`.
- Generates a pre-filled `sms:9137317373` deep link upon submission for priority text scheduling.
- Provides a mobile-only sticky `FloatingCallBar` (`Call Ana`, `Text for Quote`, and jump-to-form).

## Non-Goals / Guardrails

- **No Instant Automated Pricing or Checkout:** Quotes require manual owner review within 1–2 hours; no dollar totals are computed or charged online.
- **No Backend Database or User Accounts:** No customer login, scheduling calendar lock-in, or headless CMS.
- **Non-Blocking Lead UX:** Submission errors or unconfigured Web3Forms keys never block the user; `ContactForm.tsx` transitions to confirmation with a direct SMS fallback.

## Success Metrics

- **Lead Conversion:** Completed estimate form submissions via Web3Forms and mobile tap-throughs on `tel:9137317373` / `sms:` CTAs.
- **Performance & Engagement:** Page views and Core Web Vitals tracked via `@vercel/analytics` and `@vercel/speed-insights`.
- **Local Search Visibility:** Search indexing supported by `robots.ts`, `sitemap.ts`, OpenGraph metadata, and `HouseCleaningService` JSON-LD (`5.0` rating / `52` reviews).
