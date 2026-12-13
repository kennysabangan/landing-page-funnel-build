import Image from "next/image";
import Link from "next/link";
import { Arrow, Check, CtaLink, Eyebrow, SectionHeading, Stars } from "../ui";
import { LiveAvailability } from "./LiveAvailability";
import { BRAND } from "@/lib/funnel";

import heroImg from "../../../public/images/hero-installer.jpg";
import homeDusk from "../../../public/images/home-dusk.jpg";
import stepBill from "../../../public/images/step-bill-review.jpg";
import stepInstall from "../../../public/images/step-install.jpg";
import stepPower from "../../../public/images/step-power-on.jpg";
import consultation from "../../../public/images/consultation.jpg";
import tMegan from "../../../public/images/t-megan.jpg";
import tMarcus from "../../../public/images/t-marcus.jpg";
import tPriya from "../../../public/images/t-priya.jpg";
import tRobert from "../../../public/images/t-robert.jpg";
import tElena from "../../../public/images/t-elena.jpg";
import tJames from "../../../public/images/t-james.jpg";

/* ------------------------------------------------------------------ */

export function OfferBar() {
  return (
    <div className="border-b border-sun-100 bg-sun-50 px-4 py-2.5 text-center text-sm leading-snug text-ink">
      <strong className="font-semibold">Winter offer:</strong> free 13.5 kWh battery upgrade ($4,800 value) on homes
      booked by Jan 31.{" "}
      <Link href="/get-started" className="font-semibold text-brand underline underline-offset-2">
        Check eligibility
      </Link>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export function Hero() {
  return (
    <section className="relative overflow-x-clip bg-gradient-to-b from-paper to-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-10 pb-16 sm:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:pt-20 lg:pb-24">
        <div className="animate-rise min-w-0">
          <a href="#reviews" className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-line bg-white px-3 py-1.5 text-sm text-ink-soft shadow-sm">
            <Stars className="size-3.5" />
            <span>
              <strong className="font-semibold text-ink">{BRAND.rating}</strong> from{" "}
              {BRAND.reviewCount.toLocaleString("en-US")} homeowners
            </span>
          </a>
          <h1 className="mt-5 font-display text-[2.6rem] leading-[1.04] font-semibold tracking-tight text-ink sm:text-6xl lg:text-[4.1rem]">
            <span className="block">
              Cut your power bill up to <span className="text-brand">90%.</span>
            </span>
            <span className="block">Installed in 30 days.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">
            Premium rooftop solar and battery backup for {BRAND.area} homeowners. $0 down, one fixed monthly
            payment, and a 25-year guarantee on everything we install.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CtaLink href="/get-started" className="sm:!px-7">
              See my savings in 60 seconds <Arrow />
            </CtaLink>
            <CtaLink href="#pricing" variant="secondary">
              Compare packages
            </CtaLink>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-ink">
            {["$0 down", "No-pressure advisors", "Free custom design"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check /> {t}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <LiveAvailability />
          </div>
        </div>

        <div className="relative min-w-0">
          <div className="relative overflow-hidden rounded-[28px] shadow-[0_40px_80px_-40px_rgb(15_27_45/0.5)]">
            <Image
              src={heroImg}
              alt="Lumenridge installer setting a black solar panel onto a residential roof under a clear blue sky"
              priority
              fetchPriority="high"
              placeholder="blur"
              sizes="(min-width: 1024px) 560px, 100vw"
              className="aspect-[4/5] w-full object-cover sm:aspect-[5/4] lg:aspect-[4/5]"
            />
            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/95 p-4 shadow-lg backdrop-blur sm:inset-x-auto sm:right-5 sm:bottom-5 sm:max-w-[290px]">
              <div className="flex items-center gap-3">
                <Image src={tMegan} alt="" className="size-11 shrink-0 rounded-full object-cover" sizes="44px" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink">Megan T., Roseville</p>
                  <p className="text-[13px] text-ink-soft">8.0 kW + battery</p>
                </div>
              </div>
              <p className="mt-3 text-[15px] leading-snug text-ink">
                “Our bill went from <strong>$286</strong> to <strong>$14</strong> a month.”
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const PRESS = [
  { name: "SunCert Pro", cls: "font-display italic" },
  { name: "GreenBuild Alliance", cls: "font-sans font-black tracking-tight uppercase text-[15px]" },
  { name: "Valley Home Journal", cls: "font-display" },
  { name: "HomeStar Awards", cls: "font-sans font-semibold tracking-[0.2em] uppercase text-[13px]" },
  { name: "Pacific Energy Review", cls: "font-display font-semibold" },
];

const STATS = [
  { k: "3,400+", v: "homes powered since 2014" },
  { k: "4.9 / 5", v: "average from 1,287 reviews" },
  { k: "30 days", v: "average contract to power-on" },
  { k: "$2,140", v: "average first-year savings" },
];

export function ProofBar() {
  return (
    <section aria-label="Recognition and results" className="border-y border-line bg-white">
      <div className="mx-auto max-w-6xl px-5 py-10">
        <p className="text-center text-sm font-medium text-ink-soft">Certified, insured and recognized by</p>
        <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-xl text-ink/60">
          {PRESS.map((p) => (
            <li key={p.name} className={p.cls}>
              {p.name}
            </li>
          ))}
        </ul>
        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-10 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.k} className="min-w-0 text-center">
              <dt className="sr-only">{s.v}</dt>
              <dd className="font-display text-3xl font-semibold text-ink sm:text-4xl">{s.k}</dd>
              <dd className="mt-1 text-sm text-ink-soft">{s.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const BENEFITS = [
  {
    title: "Lock in your rate for 25 years",
    body: "Utility rates in the area rose 9% a year on average. Your solar payment never does.",
    icon: "M4 12h16M12 4v16",
  },
  {
    title: "Power through outages",
    body: "A whole-home battery switches on in milliseconds, so the fridge, Wi-Fi and AC keep running.",
    icon: "M13 3 5 14h6l-1 7 8-11h-6l1-7z",
  },
  {
    title: "One team, start to finish",
    body: "Our own licensed crews design, permit, install and service. No subcontractors, ever.",
    icon: "M5 12l4 4L19 6",
  },
  {
    title: "Raise your home's value",
    body: "Owned solar adds resale appeal and typically sells faster. We transfer the warranty for free.",
    icon: "M4 11 12 4l8 7v9H4z",
  },
];

export function Benefits() {
  return (
    <section id="benefits" className="bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16">
        <div className="relative order-last min-w-0 lg:order-first">
          <Image
            src={homeDusk}
            alt="Two-story family home at dusk with warm lights glowing in every window"
            placeholder="blur"
            sizes="(min-width: 1024px) 540px, 100vw"
            className="aspect-[4/3] w-full rounded-[28px] object-cover lg:aspect-[4/5]"
          />
          <div className="absolute top-4 left-4 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-ink shadow">
            <span className="mr-2 inline-block size-2 rounded-full bg-leaf align-middle" aria-hidden="true" />
            Grid down. Lights on.
          </div>
        </div>
        <div className="min-w-0">
          <SectionHeading
            center={false}
            eyebrow="Why homeowners switch"
            title="Stop renting your power. Start owning it."
            intro="Every month you pay the utility, you're buying electricity you'll never own. Solar turns that bill into an asset."
          />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {BENEFITS.map((b) => (
              <li key={b.title} className="min-w-0 rounded-2xl border border-line bg-paper p-5">
                <span className="grid size-10 place-items-center rounded-xl bg-sun-100 text-brand" aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={b.icon} />
                  </svg>
                </span>
                <h3 className="mt-4 text-lg font-semibold text-ink">{b.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{b.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const STEPS = [
  {
    img: stepBill,
    alt: "Homeowner reviewing utility bills with a calculator",
    title: "Get your savings estimate",
    body: "Answer 4 quick questions. We pull satellite imagery of your roof and show your real numbers on a 20-minute video call.",
    time: "Day 1",
  },
  {
    img: stepInstall,
    alt: "Licensed installer in gloves wiring a solar panel",
    title: "We design, permit and install",
    body: "Your advisor handles HOA, city permits and utility paperwork. Our crew installs in a single day, clean and quiet.",
    time: "Days 2 – 28",
  },
  {
    img: stepPower,
    alt: "Rooftop solar panels catching the evening sun",
    title: "Flip the switch and save",
    body: "After inspection, you get permission to operate and watch every kilowatt in the Lumenridge app.",
    time: "Day 30",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="bg-sand/60 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="How it works"
          title="From quote to power‑on in about 30 days"
          intro="Three steps. One advisor the whole way. You never chase a contractor."
        />
        <ol className="mt-14 grid gap-8 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="min-w-0 overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-line">
              <Image src={s.img} alt={s.alt} placeholder="blur" sizes="(min-width: 768px) 360px, 100vw" className="aspect-[4/3] w-full object-cover" />
              <div className="p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="grid size-9 place-items-center rounded-full bg-ink font-semibold text-white">{i + 1}</span>
                  <span className="rounded-full bg-sun-50 px-3 py-1 text-xs font-semibold text-brand">{s.time}</span>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-12 text-center">
          <CtaLink href="/get-started">
            Start step 1: free estimate <Arrow />
          </CtaLink>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const REVIEWS = [
  { img: tMegan, name: "Megan T.", city: "Roseville", stat: "$286 → $14 / mo", quote: "Dana walked us through every number before we signed anything. Install took one day and the crew left the yard cleaner than they found it." },
  { img: tMarcus, name: "Marcus L.", city: "Elk Grove", stat: "Saved $2,410 yr 1", quote: "I got three quotes. Lumenridge wasn't the cheapest up front, but the battery deal and the production guarantee made it an easy call." },
  { img: tPriya, name: "Priya S.", city: "Folsom", stat: "Powered through 2 outages", quote: "Two outages this summer and we didn't even notice. The app shows exactly what the panels and battery are doing in real time." },
  { img: tRobert, name: "Robert K.", city: "Davis", stat: "Retired, fixed income", quote: "On a fixed income, the predictable payment matters more than anything. My advisor never once pushed me. Highly recommend." },
  { img: tElena, name: "Elena R.", city: "Rocklin", stat: "EV charging included", quote: "We charge our car at home for basically nothing now. They handled the HOA approval, which I was dreading." },
  { img: tJames, name: "James W.", city: "Sacramento", stat: "Permit to power: 26 days", quote: "Communication was the best I've had with any contractor. Weekly text updates, and they hit every date they promised." },
];

export function Testimonials() {
  return (
    <section id="reviews" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Reviews"
          title={
            <>
              Rated {BRAND.rating} by {BRAND.reviewCount.toLocaleString("en-US")} neighbors
            </>
          }
          intro="Real homes, real bills. Here's what happens after the panels go up."
        />
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-ink-soft">
          <Stars />
          <span>4.9 average · 96% would recommend</span>
        </div>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r) => (
            <li key={r.name} className="flex min-w-0 flex-col rounded-3xl border border-line bg-paper p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Stars />
                <span className="rounded-full bg-sun-50 px-2.5 py-1 text-xs font-semibold text-brand-dark">{r.stat}</span>
              </div>
              <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink">“{r.quote}”</blockquote>
              <div className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                <Image src={r.img} alt={`Photo of ${r.name}`} className="size-12 shrink-0 rounded-full object-cover" sizes="48px" />
                <div className="min-w-0">
                  <p className="font-semibold text-ink">{r.name}</p>
                  <p className="text-sm text-ink-soft">{r.city}, CA</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center text-xs text-ink-soft">
          Demo note: reviews and names are realistic placeholders for this fictional business.
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const PLANS = [
  {
    name: "Essential",
    kw: "6.4 kW system",
    monthly: 109,
    cash: "$15,900",
    fit: "Best for bills under $150",
    features: ["16 premium all-black panels", "Microinverters on every panel", "Monitoring app", "25-year warranty"],
    popular: false,
  },
  {
    name: "Signature",
    kw: "8.0 kW + 13.5 kWh battery",
    monthly: 149,
    cash: "$24,400",
    fit: "Best for bills $150 – $350",
    features: [
      "20 premium all-black panels",
      "Whole-home backup battery (free this month)",
      "Critical-load panel install",
      "Production guarantee",
      "25-year warranty",
    ],
    popular: true,
  },
  {
    name: "Independence",
    kw: "10.4 kW + 2 batteries",
    monthly: 219,
    cash: "$36,900",
    fit: "Best for bills over $350 or EV owners",
    features: [
      "26 premium all-black panels",
      "27 kWh of battery storage",
      "Level 2 EV charger installed",
      "Production guarantee",
      "25-year warranty",
    ],
    popular: false,
  },
];

const STACK = [
  { item: "Custom roof design, engineering and permits", value: "$1,200" },
  { item: "13.5 kWh whole-home battery upgrade", value: "$4,800" },
  { item: "25-year parts, labor and roof-penetration warranty", value: "$1,500" },
  { item: "Lifetime monitoring app and annual system check", value: "$600" },
];

export function Pricing() {
  return (
    <section id="pricing" className="bg-sand/60 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Packages"
          title="Simple packages. Fixed prices. No surprises."
          intro="Every package is $0 down. Your advisor sizes the exact system to your roof and usage on the call."
        />
        <ul className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {PLANS.map((p) => (
            <li
              key={p.name}
              className={`relative flex min-w-0 flex-col rounded-3xl bg-white p-7 ${
                p.popular ? "shadow-[0_30px_60px_-30px_rgb(194_65_12/0.45)] ring-2 ring-brand lg:-my-3 lg:py-10" : "ring-1 ring-line"
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-brand px-4 py-1 text-xs font-bold tracking-wide whitespace-nowrap text-white uppercase">
                  Most popular
                </span>
              )}
              <h3 className="font-display text-2xl font-semibold text-ink">{p.name}</h3>
              <p className="mt-1 text-sm text-ink-soft">{p.kw}</p>
              <p className="mt-6 flex items-baseline gap-1">
                <span className="font-display text-5xl font-semibold tracking-tight text-ink">${p.monthly}</span>
                <span className="text-ink-soft">/mo</span>
              </p>
              <p className="mt-1 text-sm text-ink-soft">or {p.cash} cash</p>
              <p className="mt-4 inline-flex self-start rounded-full bg-sand px-3 py-1 text-[13px] font-medium text-ink">{p.fit}</p>
              <ul className="mt-6 flex-1 space-y-3 border-t border-line pt-6">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3 text-[15px] text-ink">
                    <Check /> <span className="min-w-0">{f}</span>
                  </li>
                ))}
              </ul>
              <CtaLink
                href="/get-started"
                variant={p.popular ? "primary" : "secondary"}
                className="mt-8 w-full"
              >
                Price my {p.name} system
              </CtaLink>
            </li>
          ))}
        </ul>

        {/* Offer stack */}
        <div className="mt-16 grid overflow-hidden rounded-3xl bg-white ring-1 ring-line lg:grid-cols-[1.2fr_1fr]">
          <div className="min-w-0 p-7 sm:p-10">
            <Eyebrow>Included when you book by Jan 31</Eyebrow>
            <h3 className="font-display text-2xl font-semibold text-ink sm:text-3xl">Your winter bonus stack</h3>
            <ul className="mt-6 divide-y divide-line">
              {STACK.map((s) => (
                <li key={s.item} className="flex items-start justify-between gap-4 py-3.5">
                  <span className="flex min-w-0 gap-3 text-[15px] text-ink">
                    <Check /> <span>{s.item}</span>
                  </span>
                  <span className="shrink-0 text-[15px] text-ink-soft line-through decoration-ink-soft/60">{s.value}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 rounded-2xl bg-sun-50 px-5 py-4">
              <span className="font-semibold text-ink">Total bonus value</span>
              <span className="font-display text-2xl font-semibold text-ink">
                $8,100 <span className="text-base font-sans font-semibold text-leaf">yours free</span>
              </span>
            </div>
            <CtaLink href="/get-started" className="mt-6 w-full sm:w-auto">
              Claim my $8,100 bonus <Arrow />
            </CtaLink>
          </div>
          <div className="relative min-h-64 min-w-0">
            <Image
              src={consultation}
              alt="Lumenridge energy advisor reviewing a savings plan with a homeowner at a desk"
              placeholder="blur"
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function Guarantee() {
  return (
    <section aria-labelledby="guarantee-title" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-5">
        <div className="flex flex-col items-center gap-8 rounded-[32px] border-2 border-dashed border-sun-500/50 bg-sun-50/60 p-7 text-center sm:p-12 md:flex-row md:text-left">
          <div className="grid size-32 shrink-0 place-items-center rounded-full bg-white shadow-[0_0_0_8px_rgb(240_140_26/0.15)]">
            <div className="text-center leading-none">
              <span className="block font-display text-4xl font-semibold text-brand">100%</span>
              <span className="mt-1 block text-[11px] font-bold tracking-[0.18em] text-ink uppercase">Guaranteed</span>
            </div>
          </div>
          <div className="min-w-0">
            <h2 id="guarantee-title" className="font-display text-3xl font-semibold tracking-tight text-ink">
              The Lumenridge double guarantee
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">
              <strong className="text-ink">Production:</strong> if your system makes less power in year one than we
              projected, we mail you a check for the difference.{" "}
              <strong className="text-ink">Timeline:</strong> if we’re not powered on within 45 days of permit approval,
              your first 3 payments are on us.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const FAQS = [
  {
    q: "Is it really $0 down?",
    a: "Yes. Every package can be financed with no money down and a fixed monthly payment. Most homeowners pay less per month for solar than they were paying the utility. Cash pricing is also available.",
  },
  {
    q: "What if my roof needs work?",
    a: "We inspect your roof on the free design visit. If it needs repair or replacement within the next 10 years, we'll quote that upfront so you can do it once, before the panels go up.",
  },
  {
    q: "How long does installation take?",
    a: "Most installs take a single day. The full process from signed agreement to powered on averages 30 days, mostly waiting on city permits and utility approval, which we handle for you.",
  },
  {
    q: "What happens during a power outage?",
    a: "Without a battery, grid-tied solar shuts off in an outage for safety. With a battery (included free in the Signature package this month), your home switches over automatically in milliseconds.",
  },
  {
    q: "Will you pressure me to sign on the call?",
    a: "No. Our advisors are salaried, not commissioned. The call is 20 minutes: we show your numbers, answer questions, and you decide on your own time.",
  },
  {
    q: "What if I sell my house?",
    a: "Owned systems transfer with the home and typically help it sell faster. Our 25-year warranty transfers to the new owner for free.",
  },
  {
    q: "Which areas do you serve?",
    a: "All of Sacramento, Placer, Yolo and El Dorado counties. Enter your ZIP in the quiz and we'll confirm in seconds.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5">
        <SectionHeading eyebrow="FAQ" title="Questions homeowners ask us most" />
        <div className="mt-12 divide-y divide-line rounded-3xl border border-line bg-white">
          {FAQS.map((f, i) => (
            <details key={f.q} className="group px-6 py-1" open={i === 0}>
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">{f.q}</span>
                <span
                  aria-hidden="true"
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-sand text-xl leading-none text-ink transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="pb-5 leading-relaxed text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-center text-ink-soft">
          Still have a question? Call{" "}
          <a href={BRAND.phoneHref} className="font-semibold text-ink underline underline-offset-4">
            {BRAND.phone}
          </a>{" "}
          or email{" "}
          <a href={`mailto:${BRAND.email}`} className="font-semibold text-ink underline underline-offset-4">
            {BRAND.email}
          </a>
          .
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function FinalCta() {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      <Image src={stepPower} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/90 to-ink/60" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm font-semibold tracking-[0.14em] text-sun-500 uppercase">Only 9 January installs left</p>
          <h2 className="font-display text-4xl leading-[1.08] font-semibold tracking-tight text-white sm:text-5xl">
            Get your free design and the $4,800 battery upgrade.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/80">
            Takes 60 seconds. See your estimated savings instantly, then pick a time that works for you.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CtaLink href="/get-started" className="!bg-white !text-ink hover:!bg-sun-50">
              See my savings in 60 seconds <Arrow />
            </CtaLink>
            <a
              href={BRAND.phoneHref}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 px-6 font-semibold text-white hover:border-white"
            >
              Call {BRAND.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
