import Image from "next/image";
import { PackageCta } from "./PackageCta";
import { Arrow, Check, Heading, btnPrimary, btnSecondary, container, section } from "./ui";

import heroOwner from "../../public/images/hero-owner.jpg";
import stepMap from "../../public/images/step-map.jpg";
import stepBuild from "../../public/images/step-build.jpg";
import stepLaunch from "../../public/images/step-launch.jpg";
import renee from "../../public/images/t-renee.jpg";
import mateo from "../../public/images/t-mateo.jpg";
import ivy from "../../public/images/t-ivy.jpg";

const NAV = [
  { href: "#estimate", label: "Estimate" },
  { href: "#process", label: "Process" },
  { href: "#results", label: "Results" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export function DemoNotice() {
  return (
    <p className="border-b border-line bg-white px-5 py-2 text-center text-[13px] leading-snug text-ink-soft">
      Portfolio demo by Kenneth Sabangan. Alderway is fictional; its clients, reviews and figures are sample data.
    </p>
  );
}

function Logo() {
  return (
    <span className="font-display text-[1.65rem] leading-none font-semibold tracking-[-0.03em]">
      Alderway<span className="text-accent">.</span>
    </span>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper">
      <div className={`${container} flex h-16 items-center justify-between gap-6`}>
        <a href="#main" aria-label="Alderway, back to top" className="flex min-h-11 items-center">
          <Logo />
        </a>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-2 text-[15px] font-medium text-ink-soft">
            {NAV.map((n) => (
              <li key={n.href}>
                <a className="flex min-h-11 items-center px-3 transition-colors hover:text-ink" href={n.href}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href="#book"
          className="inline-flex min-h-11 items-center rounded-lg bg-accent px-4 text-[15px] font-semibold whitespace-nowrap text-white transition-colors hover:bg-accent-dark"
        >
          Book a review
        </a>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section className={`${container} grid items-center gap-10 pt-8 pb-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:pb-8`}>
      <div>
        <h1 className="font-display text-[2.75rem] leading-[1.02] font-medium tracking-[-0.03em] sm:text-6xl xl:text-[4.25rem]">
          More booked calls from the traffic you already have
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
          Alderway designs and hand-codes landing pages and booking funnels for service businesses. Fixed price, live in
          14 days.
        </p>
        <div id="hero-cta" className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a href="#book" className={btnPrimary}>
            Book a free funnel review <Arrow />
          </a>
          <a href="#estimate" className={btnSecondary}>
            Estimate my lift
          </a>
        </div>
        <p className="mt-4 text-[15px] text-ink-soft">30-minute call. You keep the written notes either way.</p>
      </div>
      <Image
        src={heroOwner}
        alt="Business owner in a white blazer laughing at her desk beside an open laptop"
        preload
        fetchPriority="high"
        placeholder="blur"
        sizes="(min-width: 1152px) 510px, (min-width: 1024px) 45vw, 100vw"
        className="aspect-[5/4] w-full rounded-2xl object-cover lg:aspect-[8/7]"
      />
    </section>
  );
}

const STATS = [
  { value: "4.9 / 5", label: "from 212 client reviews" },
  { value: "+38%", label: "median lift in enquiries" },
  { value: "340", label: "funnels launched" },
  { value: "14 days", label: "from kickoff to live" },
];

const CLIENTS = ["Harrow Dental", "Brightwell Physio", "Oak Street HVAC", "Fennel & Rye Catering", "Tamsin Row Interiors"];

export function ProofBar() {
  return (
    <section aria-label="Results at a glance" className="border-y border-line bg-white">
      <div className={container}>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-6 py-6 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-[15px] text-ink-soft">{s.label}</dt>
              <dd className="font-display text-3xl leading-none font-medium tracking-tight tabular-nums">{s.value}</dd>
            </div>
          ))}
        </dl>
        <ul
          aria-label="Sample clients"
          className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line py-4 text-[15px] font-semibold text-ink-soft lg:justify-between"
        >
          {CLIENTS.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const COMPARE = [
  {
    moment: "They land on the page",
    before: "A slideshow and a slogan. They scroll to work out what you do.",
    after: "One headline, one offer and one button, visible without scrolling.",
  },
  {
    moment: "They wonder what it costs",
    before: "“Contact us for pricing.” Most leave to compare someone else.",
    after: "A live estimate based on their own numbers, in about 20 seconds.",
  },
  {
    moment: "They want to talk",
    before: "A nine-field form, then a reply the next working day.",
    after: "Two quick questions, then they pick a time on your calendar.",
  },
  {
    moment: "They get busy",
    before: "No reminder. You find out when nobody joins the call.",
    after: "Confirmation, calendar file and reminders go out without you.",
  },
];

export function Comparison() {
  return (
    <section className="pb-20 sm:pb-28">
      <div className={container}>
        <Heading title="Where a template loses people">
          The same visitor with the same intent, at the four moments that decide whether they book.
        </Heading>
        <div className="mt-12">
          <div className="hidden grid-cols-[1fr_1.4fr_1.4fr] gap-10 pb-4 text-[15px] font-semibold md:grid" aria-hidden="true">
            <span />
            <span className="text-ink-soft">Before: template site</span>
            <span className="text-accent">After: Alderway funnel</span>
          </div>
          {COMPARE.map((row) => (
            <div key={row.moment} className="grid gap-4 border-t border-line py-7 md:grid-cols-[1fr_1.4fr_1.4fr] md:gap-10">
              <h3 className="text-lg leading-snug font-semibold">{row.moment}</h3>
              <p className="leading-relaxed text-ink-soft">
                <span className="block text-sm font-semibold md:sr-only">Before: </span>
                {row.before}
              </p>
              <p className="leading-relaxed">
                <span className="block text-sm font-semibold text-accent md:sr-only">After: </span>
                {row.after}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  {
    img: stepMap,
    alt: "Hands pointing at printed charts on a wooden table with coffee and notes",
    days: "Days 1–3",
    title: "Map the drop-offs",
    text: "We review your analytics, calls and enquiries, then agree the one action the page has to earn.",
  },
  {
    img: stepBuild,
    alt: "Designer comparing page references on a laptop at a bright desk with flowers",
    days: "Days 4–11",
    title: "Design and code it",
    text: "You see a working page in the browser by day six, on a private link. No static mockups to decode.",
  },
  {
    img: stepLaunch,
    alt: "Team reviewing notes and laptops together around a meeting table",
    days: "Days 12–14",
    title: "Launch and hand over",
    text: "We connect your calendar and CRM, test every path, go live, and walk your team through it.",
  },
];

export function Process() {
  return (
    <section id="process" className={`${section} border-t border-line bg-white`}>
      <div className={container}>
        <Heading title="Kickoff to live in 14 days">
          About three hours of your time in total: one kickoff, one review and one handover.
        </Heading>
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {STEPS.map((s) => (
            <li key={s.title}>
              <Image
                src={s.img}
                alt={s.alt}
                placeholder="blur"
                sizes="(min-width: 1152px) 341px, (min-width: 768px) 30vw, 100vw"
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
              <p className="mt-5 text-[15px] font-semibold text-accent tabular-nums">{s.days}</p>
              <h3 className="mt-1 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const TESTIMONIALS = [
  {
    img: renee,
    alt: "Portrait of Renee Castillo",
    result: "31 to 47 consults a month",
    quote:
      "Our old form asked for everything and got nothing. Now people pick a slot in a minute, and my front desk stopped playing phone tag.",
    name: "Renee Castillo",
    role: "Practice manager, Harrow Dental",
  },
  {
    img: mateo,
    alt: "Portrait of Mateo Ferreira",
    result: "9 hours a week back",
    quote:
      "I used to quote from the van at 8pm. The page asks the right questions first, so I only call people who are ready to go.",
    name: "Mateo Ferreira",
    role: "Owner, Oak Street HVAC",
  },
  {
    img: ivy,
    alt: "Portrait of Ivy Lindqvist",
    result: "Live in 12 days",
    quote:
      "I expected a template with my logo on it. They cut half my copy, and the half they kept is what clients now quote back to me.",
    name: "Ivy Lindqvist",
    role: "Founder, Tamsin Row Interiors",
  },
];

export function Testimonials() {
  return (
    <section id="results" className={`${section} border-t border-line`}>
      <div className={container}>
        <Heading title="What changed after launch" />
        <ul className="mt-12 grid gap-12 md:grid-cols-3 md:gap-8">
          {TESTIMONIALS.map((t) => (
            <li key={t.name}>
              <figure className="flex h-full flex-col">
                <Image
                  src={t.img}
                  alt={t.alt}
                  placeholder="blur"
                  sizes="(min-width: 1152px) 341px, (min-width: 768px) 30vw, 100vw"
                  className="aspect-[5/4] w-full rounded-xl object-cover object-[50%_25%] md:aspect-[4/5]"
                />
                <p className="mt-5 font-display text-2xl leading-tight font-medium tracking-tight">{t.result}</p>
                <blockquote className="mt-3 leading-relaxed text-ink-soft">“{t.quote}”</blockquote>
                <figcaption className="mt-auto pt-5 text-[15px]">
                  <span className="block font-semibold">{t.name}</span>
                  <span className="text-ink-soft">{t.role}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-sm text-ink-soft">Sample reviews written for this demo. Portraits are stock photos.</p>
      </div>
    </section>
  );
}

const PACKAGES = [
  {
    name: "Landing Page",
    price: "$2,900",
    fit: "One offer, one audience, one page.",
    features: ["1 custom-coded page", "Copy and photography", "Contact or quote form", "Analytics set up", "14 days of support"],
  },
  {
    name: "Funnel",
    price: "$5,900",
    fit: "For businesses that sell through a call or visit.",
    popular: true,
    features: [
      "Everything in Landing Page",
      "Multi-step qualification",
      "Live estimate calculator",
      "Calendar booking and reminders",
      "CRM connection",
      "60 days of support",
    ],
  },
  {
    name: "Growth Plan",
    price: "$9,400",
    fit: "For teams running paid traffic every month.",
    features: [
      "Everything in Funnel",
      "3 audience-specific pages",
      "2 A/B tests a month, for 3 months",
      "Monthly results call",
      "Priority support for 6 months",
    ],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className={`${section} border-t border-line bg-white`}>
      <div className={container}>
        <Heading title="Fixed prices, agreed before we start">
          One-off payments: half at kickoff, half at launch. You own the code, the copy and the accounts.
        </Heading>
        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
          {PACKAGES.map((p) => (
            <article
              key={p.name}
              className={`flex flex-col rounded-2xl bg-white p-7 ${p.popular ? "border-2 border-accent" : "border border-line"}`}
            >
              <div className="flex min-h-7 flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl font-semibold">{p.name}</h3>
                {p.popular && (
                  <span className="rounded-md bg-accent-wash px-2.5 py-1 text-sm font-semibold text-accent-dark">
                    Most chosen
                  </span>
                )}
              </div>
              <p className="mt-4 font-display text-5xl leading-none font-medium tracking-[-0.03em] tabular-nums">{p.price}</p>
              <p className="mt-4 leading-relaxed text-ink-soft lg:min-h-13">{p.fit}</p>
              <ul className="mt-6 mb-8 space-y-3 border-t border-line pt-6">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2.5 leading-snug">
                    <Check /> {f}
                  </li>
                ))}
              </ul>
              <div className="mt-auto">
                <PackageCta name={p.name} primary={!!p.popular} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const FAQS = [
  {
    q: "What happens on the free review?",
    a: "You share your current page and we go through it together, step by step, as a customer would. You leave with a written list of fixes ranked by likely impact. If a template would do the job, we will say so.",
  },
  {
    q: "Why not use a page builder?",
    a: "For a simple page, a builder can be fine. Custom code earns its cost when speed matters, when you need a calculator or booking logic a builder can’t do, or when paid traffic makes each lost visitor expensive.",
  },
  {
    q: "What do you need from us?",
    a: "Access to your analytics and calendar, a 45-minute kickoff, and one person who can approve decisions. We write the copy from that conversation.",
  },
  {
    q: "Can we edit the page ourselves?",
    a: "Yes. Text, prices and photos can be changed by your team, and handover includes a short recording showing how.",
  },
  {
    q: "What if it isn’t live in 14 days?",
    a: "If we miss the date for a reason on our side, the second half of the price drops by 10% for each week we are late.",
  },
];

export function Faq() {
  return (
    <section id="faq" className={section}>
      <div className={`${container} grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16`}>
        <Heading title="Questions before you book" />
        <div className="border-t border-line">
          {FAQS.map((f, i) => (
            <details key={f.q} name="faq" open={i === 0} className="group border-b border-line">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold transition-colors hover:text-accent">
                {f.q}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  className="size-5 shrink-0 transition-transform duration-200 group-open:rotate-45"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M10 4v12M4 10h12" strokeLinecap="round" />
                </svg>
              </summary>
              <p className="max-w-prose pb-6 leading-relaxed text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer id="footer" className="mt-auto border-t border-line bg-white">
      <div className={`${container} flex flex-col gap-8 py-12 sm:flex-row sm:items-end sm:justify-between`}>
        <div>
          <Logo />
          <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-ink-soft">
            A fictional studio, created to show a custom-coded landing page and booking funnel.
          </p>
        </div>
        <div className="text-[15px] text-ink-soft sm:text-right">
          <p>
            Designed and built by{" "}
            <a
              href="https://github.com/kennysabangan"
              className="font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
            >
              Kenneth Sabangan
            </a>
          </p>
          <a href="mailto:hello@scalesolving.com" className="mt-1 inline-flex min-h-11 items-center hover:text-ink">
            hello@scalesolving.com
          </a>
        </div>
      </div>
    </footer>
  );
}
