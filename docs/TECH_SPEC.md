# Technical Specification: Ana Clean Service

## Architecture & Stack

- **Framework:** Next.js `16.2.9` (App Router) with React `19.2.4` and TypeScript `5`.
- **Styling & Icons:** Tailwind CSS `v4` (`@tailwindcss/postcss`) and `lucide-react` (`^1.18.0`).
- **Telemetry:** `@vercel/analytics` (`^2.0.1`) and `@vercel/speed-insights` (`^2.1.0`) mounted in `src/app/layout.tsx`.
- **Backend Model:** Stateless frontend with zero custom API routes (`src/app/api` does not exist); lead form submission delegates to Web3Forms.

## Key Modules & Data Flow

### App Shell & SEO (`src/app/`)

- `src/app/layout.tsx`: Loads `Geist` and `Geist_Mono` fonts and sets canonical metadata (`metadataBase: https://annacleanservice.com`).
- `src/app/layout.tsx`: Injects `HouseCleaningService` JSON-LD and mounts Vercel `<Analytics />` and `<SpeedInsights />`.
- `src/app/page.tsx`: Vertically composes 12 section components (`Navbar`, `Hero`, `About`, `Services`, `Checklist`, `ContactForm`, `Gallery`, `Testimonials`, `ServiceAreas`, `FAQ`, `Footer`, `FloatingCallBar`).
- `src/app/robots.ts` & `src/app/sitemap.ts`: Programmatically generate `/robots.txt` and `/sitemap.xml` referencing `https://annacleanservice.com` section anchors.

### Interactive Lead Capture (`src/components/ContactForm.tsx`)

- Client component (`'use client'`) managing 5-step quote state and a `hashchange` listener for service pre-selection.
- Builds `FormData` and POSTs to `https://api.web3forms.com/submit` using `NEXT_PUBLIC_WEB3FORMS_KEY` (with a hardcoded UUID fallback).
- Generates a URI-encoded `sms:9137317373` quote summary link for immediate texting.

### Static Assets (`src/components/Gallery.tsx` & `public/gallery/`)

- Serves local JPEG/PNG showcase photos (`/gallery/curated/*`, `/gallery/nextdoor/*`) paired with category and detail captions.

## Build, Run & Test Commands

Run from `/home/pepper-pancoast/anna-clean-service`:

- `npm run dev` — Start Next.js development server (`next dev`).
- `npm run build` — Compile production bundle (`next build`).
- `npm run start` — Serve production build (`next start`).
- `npm run lint` — Run ESLint (`eslint` with `eslint-config-next`).
- **Testing:** No unit, integration, or E2E test runner is configured in `package.json`.

## Known Constraints

- **Web3Forms Key & Error Handling:** `ContactForm.tsx` embeds a fallback Web3Forms key literal when `NEXT_PUBLIC_WEB3FORMS_KEY` is undefined.
- **Permissive Submission State:** `ContactForm.tsx` sets `isSubmitted = true` even on non-success API responses or network errors so visitors fall back to SMS rather than hitting a dead end.
- **External Icon Dependency:** `Testimonials.tsx` references an external `https://img.icons8.com/color/48/000000/nextdoor.png` image URL.
- **Hardcoded Content:** Services, testimonials, FAQs, and gallery items live in static component arrays (`src/components/*.tsx`); content updates require code edits and redeployment.
