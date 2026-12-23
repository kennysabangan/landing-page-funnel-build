# Landing Page and Booking Funnel

**A fast marketing site that turns visitors into booked calls, with a simple revenue calculator and a complete scheduling flow.**

### [View the live demo: kenneth-funnel-demo.vercel.app](https://kenneth-funnel-demo.vercel.app)

![Desktop landing page with headline, booking button, team photo and next available time](docs/screenshot-desktop.jpg)

> Portfolio demo. Alderway is a **fictional** agency. Its clients, reviews, prices and results are sample data. No real calendar is connected and no email is sent.

## Screenshots

| Pick a date and time | Confirmation |
| --- | --- |
| ![Scheduling widget with a date and a 10:30am time selected](docs/screenshot-booking.jpg) | ![Confirmation page with the meeting summary and calendar buttons](docs/screenshot-confirmation.jpg) |

<img src="docs/screenshot-mobile.jpg" alt="Landing page on a phone" width="300">

Every page and state, on desktop and mobile, is in the [screen map](docs/SCREEN_MAP.md).

## Features

**Landing page**

- Clear path from promise to proof to price, with one main action throughout
- Revenue calculator with two sliders and a rolling result. The full sum is shown in one sentence
- Results, three fixed-price plans and an FAQ
- A "next available" card that opens the calendar with that time already picked

**Booking flow**

- Month calendar, time slots and a details form, in the familiar scheduling layout
- Detects the visitor's time zone, and converts every slot when it is changed
- Calculator numbers or the chosen plan carry over into the meeting notes
- Helpful errors next to each field, and nothing is lost if sending fails
- The browser Back button works between steps
- Clear pages for a missing link, a load error and an empty confirmation
- Confirmation page with a real `.ics` download and a Google Calendar link

**Quality**

- Built for phones, tablets and desktop, with no sideways scrolling
- Keyboard friendly, labelled fields, and reduced-motion settings respected
- Static pages, self-hosted fonts and optimized local photos

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) and React 19
- TypeScript
- Tailwind CSS v4
- [Motion](https://motion.dev) (formerly Framer Motion)
- [Lucide](https://lucide.dev) icons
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

Bookings are posted to `/api/lead`. By default nothing is stored or forwarded. To send them to Zapier, Make, n8n or a CRM, set a webhook:

```bash
LEAD_WEBHOOK_URL=https://your-webhook-url
```

## Project structure

```
src/
  app/
    page.tsx              # Landing page
    book/page.tsx         # Scheduling widget
    thank-you/page.tsx    # Confirmation
    api/lead/route.ts     # Demo mode, or forwards to a webhook
  components/             # Landing page sections
    booking/              # Calendar, times, details form, confirmation
  lib/
    booking.ts            # Availability, time zones, validation, .ics export
    estimate.ts           # Calculator model
    plans.ts              # Pricing plans
public/photos/            # Photography, stored locally
scripts/screen-map.mjs    # Captures and checks every screen
docs/SCREEN_MAP.md        # Screen map and audit results
```

## Credits

Photography from [Unsplash](https://unsplash.com) under the Unsplash License.

---

**Built by Kenneth Sabangan**, ScaleSolving LLC, [hello@scalesolving.com](mailto:hello@scalesolving.com)
