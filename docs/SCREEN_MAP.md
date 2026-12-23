# Screen map

24 screens and states across the site's 3 pages (`/`, `/book`, `/thank-you`) plus the missing-page and load-error screens. 82 screenshots at 1280×800 and 390×844, taken from a production build. Audited with the nine passes in `.claude/skills/ui-ux-screen-map-audit`.

There is no `sitemap.xml`. `/get-started` redirects to `/book`, and `/api/lead` has no screen.

## Paths

```mermaid
flowchart TD
  Home["Landing page /"] -->|Mobile| Menu["Mobile menu"]
  Menu --> Sections
  Home --> Sections["Estimate, How it works, Results, Pricing, FAQ"]
  Home -->|Book a free call| Date
  Home -->|Next available time| Time
  Sections -->|Estimate or plan carried over| Date
  Old["/get-started"] -->|Redirect| Date
  Missing["Page not found"] --> Date
  Missing --> Home
  Date["/book: pick a date"] --> Time["Pick a time"]
  Time -->|Change time zone| Time
  Time -->|Next| Details["Enter details"]
  Details -->|Back| Time
  Details -->|Something is missing| Errors["Errors by each field"]
  Errors --> Details
  Details -->|Schedule call| Sending
  Sending -->|Failed, details kept| Details
  Sending -->|Sent| Done["/thank-you: call scheduled"]
  Done --> Google["Add to Google Calendar"]
  Done --> File["Download calendar file"]
  Empty["/thank-you with nothing booked"] --> Date
  Broken["Load error"] -->|Try again| Date
```

## Screens

“Fold” is the first screen a visitor sees. “Full” is the whole page. Section states of the landing page show the fold only, because the full page is already in the first row.

| Screen or state | Main action | Desktop | Mobile | Status | Found and fixed |
| --- | --- | --- | --- | --- | --- |
| `/` landing page | Book a free call | [Fold](screen-map/home-desktop.jpg), [Full](screen-map/home-desktop-full.jpg) | [Fold](screen-map/home-mobile.jpg), [Full](screen-map/home-mobile-full.jpg) | FIXED | Hero gradient, dark final panel, a row of invented client names, two headline fonts, 500ms section fades and photo parallax. Now white, one font, calm 250ms fades. |
| `/` mobile menu open | Book a free call | Not applicable | [Fold](screen-map/home-mobile-menu-mobile.jpg), [Full](screen-map/home-mobile-menu-mobile-full.jpg) | FIXED | Logo tap target was 28px tall, now 44px. Links now follow page order. Mobile only. |
| `/#how` | Read the timeline | [Fold](screen-map/home-how-it-works-desktop.jpg) | [Fold](screen-map/home-how-it-works-mobile.jpg) | FIXED | Numbered circles and animated line replaced with a dated timeline (Day 1, Week 1, Day 14). |
| `/#results` | Read three results | [Fold](screen-map/home-results-desktop.jpg) | [Fold](screen-map/home-results-mobile.jpg) | FIXED | Figures had no comparison period and business names sat above headings as labels. Each figure now names what it is compared with. |
| `/#estimate` default | Bring this to a call | [Fold](screen-map/home-estimate-desktop.jpg) | [Fold](screen-map/home-estimate-mobile.jpg) | FIXED | Dark panel inside a card removed. “Lift” and “enquiry” reworded. |
| `/#estimate` sliders at maximum | Bring this to a call | [Fold](screen-map/home-estimate-changed-desktop.jpg) | [Fold](screen-map/home-estimate-changed-mobile.jpg) | FIXED | Bouncy number roll replaced with a 250ms change that respects reduced motion. $190,000 fits at 390px. |
| `/#pricing` | Book a free call, per plan | [Fold](screen-map/home-pricing-desktop.jpg) | [Fold](screen-map/home-pricing-mobile.jpg) | FIXED | Dividers did not line up, the featured card was offset by its thicker border and lifted on hover. |
| `/#faq` | Open a question | [Fold](screen-map/home-faq-desktop.jpg) | [Fold](screen-map/home-faq-mobile.jpg) | FIXED | Double gap above the section removed. Opening now takes 200ms. |
| `/#faq` all answers open | Open or close a question | [Fold](screen-map/home-faq-all-open-desktop.jpg), [Full](screen-map/home-faq-all-open-desktop-full.jpg) | [Fold](screen-map/home-faq-all-open-mobile.jpg), [Full](screen-map/home-faq-all-open-mobile-full.jpg) | PASS | Checked with every answer open: nothing clipped. |
| `/book` date | Pick a date | [Fold](screen-map/book-calendar-desktop.jpg), [Full](screen-map/book-calendar-desktop-full.jpg) | [Fold](screen-map/book-calendar-mobile.jpg), [Full](screen-map/book-calendar-mobile-full.jpg) | FIXED | Text and dates failed AA contrast, dates were 40px on phones, the Back link did not line up with anything, and there was no logo. |
| `/book` next month | Pick a date | [Fold](screen-map/book-next-month-desktop.jpg), [Full](screen-map/book-next-month-desktop-full.jpg) | [Fold](screen-map/book-next-month-mobile.jpg), [Full](screen-map/book-next-month-mobile-full.jpg) | FIXED | Same date fixes. Circles no longer touch on phones. |
| `/book` date chosen | Pick a time | [Fold](screen-map/book-times-desktop.jpg), [Full](screen-map/book-times-desktop-full.jpg) | [Fold](screen-map/book-times-mobile.jpg), [Full](screen-map/book-times-mobile-full.jpg) | FIXED | Border grew on hover and shifted the label. Now a tint. |
| `/book` time chosen | Next | [Fold](screen-map/book-time-selected-desktop.jpg), [Full](screen-map/book-time-selected-desktop-full.jpg) | [Fold](screen-map/book-time-selected-mobile.jpg), [Full](screen-map/book-time-selected-mobile-full.jpg) | FIXED | Off-palette slate button and spring effects replaced. |
| `/book` time zone changed | Pick a time in the new zone | [Fold](screen-map/book-time-zone-changed-desktop.jpg), [Full](screen-map/book-time-zone-changed-desktop-full.jpg) | [Fold](screen-map/book-time-zone-changed-mobile.jpg), [Full](screen-map/book-time-zone-changed-mobile-full.jpg) | FIXED | The arrow wrapped onto its own line. |
| `/book?slot=…` details | Schedule call | [Fold](screen-map/book-details-desktop.jpg), [Full](screen-map/book-details-desktop-full.jpg) | [Fold](screen-map/book-details-mobile.jpg), [Full](screen-map/book-details-mobile-full.jpg) | FIXED | Wide blank column on desktop, field borders below 3:1 contrast. |
| `/book?plan=…&visitors=…&value=…` | Schedule call | [Fold](screen-map/book-details-from-plan-desktop.jpg), [Full](screen-map/book-details-from-plan-desktop-full.jpg) | [Fold](screen-map/book-details-from-plan-mobile.jpg), [Full](screen-map/book-details-from-plan-mobile-full.jpg) | FIXED | Prefilled notes were cut off on phones. The box now grows. |
| `/book` form errors | Fix the marked fields | [Fold](screen-map/book-validation-errors-desktop.jpg), [Full](screen-map/book-validation-errors-desktop-full.jpg) | [Fold](screen-map/book-validation-errors-mobile.jpg), [Full](screen-map/book-validation-errors-mobile-full.jpg) | FIXED | Same form fixes. Each message sits by its field and focus moves to the first one. |
| `/book` sending | Wait | [Fold](screen-map/book-sending-desktop.jpg), [Full](screen-map/book-sending-desktop-full.jpg) | [Fold](screen-map/book-sending-mobile.jpg), [Full](screen-map/book-sending-mobile-full.jpg) | FIXED | The washed-out disabled button is now readable. |
| `/book` sending failed | Schedule call again | [Fold](screen-map/book-send-failed-desktop.jpg), [Full](screen-map/book-send-failed-desktop-full.jpg) | [Fold](screen-map/book-send-failed-mobile.jpg), [Full](screen-map/book-send-failed-mobile-full.jpg) | FIXED | Same form fixes. Details are kept. |
| `/thank-you` booked | Add to Google Calendar | [Fold](screen-map/confirmation-desktop.jpg), [Full](screen-map/confirmation-desktop-full.jpg) | [Fold](screen-map/confirmation-mobile.jpg), [Full](screen-map/confirmation-mobile-full.jpg) | FIXED | Said an invitation was emailed, then said no email is sent. The false line is gone. |
| `/thank-you` nothing booked | Choose a time | [Fold](screen-map/confirmation-empty-desktop.jpg), [Full](screen-map/confirmation-empty-desktop-full.jpg) | [Fold](screen-map/confirmation-empty-mobile.jpg), [Full](screen-map/confirmation-empty-mobile-full.jpg) | FIXED | Large blank card under the button. |
| Any unknown address (404) | Book a free call | [Fold](screen-map/not-found-desktop.jpg), [Full](screen-map/not-found-desktop-full.jpg) | [Fold](screen-map/not-found-mobile.jpg), [Full](screen-map/not-found-mobile-full.jpg) | FIXED | Was the framework default, which turns dark on dark-mode devices and offers no way on. |
| Page fails to load | Try again | [Fold](screen-map/load-error-desktop.jpg), [Full](screen-map/load-error-desktop-full.jpg) | [Fold](screen-map/load-error-mobile.jpg), [Full](screen-map/load-error-mobile-full.jpg) | FIXED | Was the framework default, also dark on dark-mode devices. |
| `/book` with JavaScript off | Email us | [Fold](screen-map/book-without-javascript-desktop.jpg), [Full](screen-map/book-without-javascript-desktop-full.jpg) | [Fold](screen-map/book-without-javascript-mobile.jpg), [Full](screen-map/book-without-javascript-mobile-full.jpg) | FIXED | Email address did not look like a link. |

## Fixes by pass

1. **Spacing:** doubled gap above the FAQ, blank column beside the details form, touching date circles, blank confirmation card.
2. **Color:** two dark panels and the hero gradient removed. Neutral palette on `#FFFFFF` and `#F7F8F9`. The accent went from `#006BFF` to `#0060E6` because the old blue failed AA on tints.
3. **Icons:** hand-drawn icons replaced with `lucide-react` at 18px and 1.5 stroke.
4. **Copy:** false “invitation has been sent” line, “funnel review”, “lift” and dot-separated phrases reworded. The invented client row is gone and every result names its comparison.
5. **Typography:** Inter only. Tabular figures on prices, dates, times and results. Broken headline “new- / patient” fixed.
6. **Layout:** pricing dividers aligned, booking pages share one header, time zone arrow no longer wraps.
7. **Details:** hairline borders, 44px tap targets, visible field borders, notes box grows with its text.
8. **Visuals:** the calendar picture on the landing page was retaken from the live booking screen. No unused photos were found.
9. **Motion:** nothing longer than 250ms, no springs, parallax, hover lift or press scaling.

## Checks

`scripts/screen-map.mjs` runs on every state at both sizes. The first run on the old design reported 74 problems. The final run reported 0:

- console and page errors, failed requests, broken images
- sideways scroll, text off screen, text under 11px, mobile tap targets under 44px
- WCAG 2.2 A and AA rules, using axe

```bash
npm run build && npm run start
```

```bash
node scripts/screen-map.mjs
```

## Known limits

- Next.js includes its own last-resort server error page, which follows the device theme. The app's own error page covers errors in the browser.
- The open time zone list is drawn by the device, so it cannot be captured. The state after a change is.
- The load-error screen is triggered by switching off the browser's time zone lookup.
- Dates in the screenshots follow the day they were taken.
