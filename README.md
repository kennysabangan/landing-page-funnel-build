# Lumenridge Solar: High-Converting Landing Page + Booking Funnel

**A conversion-focused landing page and multi-step qualification funnel for a premium home-services business, built with Next.js, TypeScript and Tailwind by Kenneth Sabangan.**

> Portfolio demo. Lumenridge Solar is a **fictional** business. All reviews, prices, stats and partner names are sample data.

**Live demo:** [kenneth-funnel-demo.vercel.app](https://kenneth-funnel-demo.vercel.app)

---

## About the builder

**Kenneth Sabangan** is the founder of **ScaleSolving LLC**, an AI automation agency, and has been coding since 2020 (6+ years). This project shows the kind of lead-generation funnel he builds for service businesses: fast, accessible, mobile-first, and wired to capture and route leads.

Contact: [hello@scalesolving.com](mailto:hello@scalesolving.com) · GitHub: [@kennysabangan](https://github.com/kennysabangan)

---

## Features

### Landing page (`/`)
- **Offer-first hero** with a real photo, outcome headline, star rating, two CTAs and a live "next free consultation" slot
- **Social proof:** recognition wordmarks, key stats, and 6 testimonials with realistic customer photos and results
- **Benefits**, a photo-led **3-step "How it works"**, and **packages** with a highlighted "Most popular" tier
- **Offer stack** that totals the bonus value ($8,100) to justify acting now
- **Double guarantee** block and an accessible **FAQ** (native `<details>`) that answers booking objections
- **Sticky CTAs:** a bottom bar on mobile and a floating pill on desktop, both shown only after the hero
- Announcement bar, closing CTA band, and a footer credit

### Funnel
1. **Qualification quiz (`/get-started`)**: 4 steps with a progress bar. Home ownership, bill size, priority, then contact details. Options auto-advance on tap; keyboard users get a Continue button. Renters get a soft, honest message instead of a dead end.
2. **Instant savings estimate** shown before the contact form to raise completion.
3. **Accessible form validation:** labelled fields, `autocomplete` and `inputMode` hints, inline errors linked with `aria-describedby`, `aria-invalid`, phone auto-formatting, and focus moved to the first invalid field.
4. **Booking calendar (`/book`)**: mock availability over the next 10 business days, realistic "already booked" slots, real radio inputs for days and times.
5. **Thank-you page (`/thank-you`)**: personalised confirmation, appointment card, **Add to calendar (.ics)** download, and clear next steps.

### Quality
- Light mode only; no horizontal scroll (checked at 375, 390, 768 and 1440 px)
- Local, optimised photos via `next/image` with blur placeholders and correct `sizes`
- Skip link, visible focus rings, semantic landmarks, `prefers-reduced-motion` respected
- Statically prerendered pages; time and session-dependent UI renders after hydration
- **Zero required environment variables**

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, Cache Components) + React 19
- TypeScript
- Tailwind CSS v4
- `next/font` (Fraunces + Inter), `next/image`
- Playwright for screenshots and overflow checks
- Deployed on Vercel (auto-deploys from `master`) with no configuration

## Screenshots

Full-page captures of the **live demo** at [kenneth-funnel-demo.vercel.app](https://kenneth-funnel-demo.vercel.app), taken with Playwright while running through the whole funnel at 1440 px and 390 px.

| Desktop (1440 px) | Mobile (390 px) |
| --- | --- |
| ![Landing page, desktop](docs/landing-desktop.jpg) | ![Landing page, mobile](docs/landing-mobile.jpg) |

### Funnel

| Step | Desktop | Mobile |
| --- | --- | --- |
| Quiz, step 1 | ![Quiz step 1, desktop](docs/quiz-step1-desktop.jpg) | ![Quiz step 1, mobile](docs/quiz-step1-mobile.jpg) |
| Contact step with validation | ![Contact step with validation errors, desktop](docs/quiz-contact-errors-desktop.jpg) | ![Contact step with validation errors, mobile](docs/quiz-contact-errors-mobile.jpg) |
| Booking | ![Booking calendar, desktop](docs/booking-desktop.jpg) | ![Booking calendar, mobile](docs/booking-mobile.jpg) |
| Thank you | ![Thank-you page, desktop](docs/thank-you-desktop.jpg) | ![Thank-you page, mobile](docs/thank-you-mobile.jpg) |

## Local setup

Requires Node.js 20.9 or newer.

```bash
git clone https://github.com/kennysabangan/landing-page-funnel-build.git
```

```bash
cd landing-page-funnel-build
```

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000. For a production build:

```bash
npm run build && npm start
```

### Optional: forward leads to your CRM

Leads are posted to `/api/lead`. With no configuration it runs in **demo mode** and simply returns `{ ok: true, mode: "demo" }`.
To forward leads to Zapier, Make, n8n or a CRM webhook, set one optional variable:

```bash
LEAD_WEBHOOK_URL=https://your-webhook-url
```

## Project structure

```
src/
  app/
    page.tsx                  # Landing page
    (funnel)/get-started/     # Qualification quiz
    (funnel)/book/            # Booking calendar
    (funnel)/thank-you/       # Confirmation + next steps
    api/lead/route.ts         # Lead endpoint (demo mode or webhook)
  components/
    landing/                  # Hero, proof, pricing, FAQ, sticky CTAs
    funnel/                   # Quiz, booking, thank-you, progress
  lib/funnel.ts               # Quiz config, validation, estimate, mock calendar
public/images/                # Licensed Unsplash photos, stored locally
docs/                         # Screenshots
```

## Credits

Photos from [Unsplash](https://unsplash.com) under the Unsplash License, stored in `/public/images`.

Built by [Kenneth Sabangan](https://github.com/kennysabangan).
