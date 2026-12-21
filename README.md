# High-Converting Landing Page & Multi-Step Funnel

**A custom-coded landing page with a live ROI calculator and a 3-step booking funnel. Designed and built by Kenneth Sabangan with Next.js, TypeScript and Tailwind CSS.**

### [View the live demo → kenneth-funnel-demo.vercel.app](https://kenneth-funnel-demo.vercel.app)

![Desktop view: headline, call to action, photo and social proof, all visible without scrolling](docs/screenshot-desktop.jpg)

> Portfolio demo. Alderway is a **fictional** studio. Its clients, reviews, prices and results are sample data, and the page says so.

## What it demonstrates

Most template sites ask a visitor to read, guess the price, then fill in a long form. This page gives them one offer, an estimate from their own numbers, and a time on the calendar.

| Live ROI calculator | Date and time picker |
| --- | --- |
| ![Calculator with sliders for traffic, enquiry rate, customer value and hours](docs/screenshot-calculator.jpg) | ![Booking funnel, step 2: month calendar and time slots](docs/screenshot-booking.jpg) |

## Conversion architecture

| Section | Job on the page |
| --- | --- |
| **Hero and proof bar** | One promise, one primary action, and proof, all in the first 1280×769 screen |
| **ROI calculator** | Four sliders and a cautious/typical switch update revenue, enquiries and hours saved as they move. Assumptions are printed underneath |
| **Before and after** | Compares a template with a funnel at the four moments that decide a booking |
| **Process, reviews, pricing** | Answers "how long", "does it work" and "how much" before asking for anything |
| **Booking funnel** | 1. Goal and team size → 2. Date and time → 3. Contact details and confirmation |
| **FAQ** | Handles the last objections, next to the form |

Details that make the funnel easier to finish:

- **Context carries forward.** A chosen package or calculator estimate is attached to the booking and shown on the confirmation.
- **Nothing is lost.** Visitors can go back, change the time or retry after a failed request without retyping.
- **Errors help.** Messages appear next to the field, focus moves to the first problem, and space is reserved so the button never jumps.
- **A useful finish.** The confirmation has a booking summary, an `.ics` download and a Google Calendar link.
- **On phones,** a sticky call to action appears only when no other one is on screen.

<img src="docs/screenshot-mobile.jpg" alt="Mobile view of the hero at 390 px wide" width="300">

## Performance and accessibility

Lighthouse, run against a local production build in December 2026:

| | Performance | Accessibility | Best Practices | SEO | LCP | CLS |
| --- | --- | --- | --- | --- | --- | --- |
| **Desktop** | 100 | 100 | 100 | 100 | 0.8 s | 0 |
| **Mobile** (simulated slow 4G) | 90 | 100 | 100 | 100 | 3.2 s | 0 |

- The page is static HTML; only the calculator, funnel and sticky button ship their own client code
- No runtime dependencies beyond Next.js and React: the calendar, sliders and validation are hand-written
- Photos are stored locally and served by `next/image` at the right size, with blur placeholders
- Fonts are self-hosted through `next/font`
- Keyboard operable, labelled fields, managed focus, and `prefers-reduced-motion` respected

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) and React 19
- TypeScript
- Tailwind CSS v4
- Vercel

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

Open http://localhost:3000. No environment variables are needed.

To check a change:

```bash
npm run lint && npm run build
```

### Optional: send bookings to a CRM

Bookings are posted to `/api/lead`. By default nothing is stored or forwarded. To forward them to Zapier, Make, n8n or a CRM, set a webhook:

```bash
LEAD_WEBHOOK_URL=https://your-webhook-url
```

## Project structure

```
src/
  app/
    page.tsx              # Section order
    api/lead/route.ts     # Demo mode, or forwards to a webhook
  components/
    Sections.tsx          # Static sections: hero, proof, pricing, FAQ
    Calculator.tsx        # ROI calculator
    BookingFunnel.tsx     # 3-step funnel and confirmation
    FunnelContext.tsx     # Carries the package and estimate into the funnel
  lib/
    calculator.ts         # ROI model and its assumptions
    booking.ts            # Validation, sample calendar, .ics export
public/images/            # Photography, stored locally
docs/                     # Screenshots
```

## About the builder

**Kenneth Sabangan** builds fast, custom-coded websites, funnels and automations for service businesses, and is the founder of ScaleSolving LLC.

[hello@scalesolving.com](mailto:hello@scalesolving.com) · [GitHub](https://github.com/kennysabangan)

## Credits

Photography from [Pexels](https://www.pexels.com) under the Pexels License.
