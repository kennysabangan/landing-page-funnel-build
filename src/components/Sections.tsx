import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { PLANS } from "@/lib/plans";
import bookingWidget from "../../public/photos/booking-widget.jpg";
import brightwell from "../../public/photos/client-brightwell.jpg";
import fennel from "../../public/photos/client-fennel.jpg";
import harrow from "../../public/photos/client-harrow.jpg";
import launchDay from "../../public/photos/launch-day.jpg";
import teamTable from "../../public/photos/team-table.jpg";
import { Reveal } from "./Motion";
import { Heading, Icon, btnOutline, btnPrimary, container, section } from "./ui";

const thirds = "(min-width: 1200px) 370px, (min-width: 1024px) 31vw, 100vw";

const BENEFITS: { title: string; text: string; image: StaticImageData; alt: string; position?: string }[] = [
  {
    title: "Pages built to convert",
    text: "One offer, one clear next step, and words your customers use.",
    image: teamTable,
    alt: "Colleagues reviewing page designs on laptops around a table",
  },
  {
    title: "Booking built in",
    text: "Visitors pick a time while they are interested. No forms that go quiet, no phone tag.",
    image: bookingWidget,
    alt: "The booking calendar with a date and a 10:30am time selected",
    position: "object-left-top",
  },
  {
    title: "Live in 14 days",
    text: "A fixed price and a fixed date, agreed before we start. You see progress in week one.",
    image: launchDay,
    alt: "Two business partners high-fiving over a laptop",
  },
];

export function Benefits() {
  return (
    <section className={section}>
      <div className={container}>
        <Reveal>
          <Heading title="Everything between a visit and a booked call">
            Most websites explain the business and stop there. Ours finish the job.
          </Heading>
        </Reveal>
        <div className="mt-12 grid gap-12 lg:grid-cols-3 lg:gap-8">
          {BENEFITS.map((b) => (
            <Reveal key={b.title}>
              <div className="relative aspect-3/2 overflow-hidden rounded-xl border border-line bg-surface">
                <Image src={b.image} alt={b.alt} fill sizes={thirds} className={`object-cover ${b.position ?? ""}`} />
              </div>
              <h3 className="mt-6 text-xl font-semibold">{b.title}</h3>
              <p className="mt-2">{b.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const RESULTS = [
  {
    business: "Brightwell Physio",
    outcome: "41% more online bookings",
    basis: "First 60 days after launch, compared with the 60 days before.",
    quote: "Patients book themselves in the evening now, and my front desk is calm again.",
    person: "Renee Castillo, owner",
    image: brightwell,
  },
  {
    business: "Fennel & Rye Catering",
    outcome: "Twice as many tasting calls",
    basis: "First month after launch, compared with the month before.",
    quote: "People arrive on the call knowing the price, so we talk about the menu.",
    person: "Ivy Lindqvist, founder",
    image: fennel,
  },
  {
    business: "Harrow Dental",
    outcome: "18 more patient calls a month",
    basis: "Three-month average after launch, compared with the three months before.",
    quote: "It took one short meeting, and the page was live twelve days later.",
    person: "Martin Hale, practice manager",
    image: harrow,
  },
];

export function Results() {
  return (
    <section id="results" className={`bg-surface ${section}`}>
      <div className={container}>
        <Reveal>
          <Heading title="Owners notice the difference in weeks">
            Three service businesses, and what changed after launch.
          </Heading>
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {RESULTS.map((r) => (
            <Reveal key={r.business} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white shadow-card">
                <div className="relative aspect-6/5">
                  <Image src={r.image} alt={r.person} fill sizes={thirds} className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="text-2xl leading-tight font-semibold tabular-nums">{r.outcome}</h3>
                  <p className="mt-2 text-sm tabular-nums">{r.basis}</p>
                  <blockquote className="mt-5 mb-6 text-ink">“{r.quote}”</blockquote>
                  <p className="mt-auto text-sm">
                    <span className="block font-medium text-ink">{r.person}</span>
                    {r.business}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Pricing() {
  return (
    <section id="pricing" className={section}>
      <div className={container}>
        <Reveal>
          <Heading title="Fixed prices, agreed before we start">
            Pay half to begin and half at launch. No hourly bills, no surprises.
          </Heading>
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PLANS.map((p) => (
            <Reveal key={p.id} className="h-full">
              <div
                className={`flex h-full flex-col rounded-xl border bg-white p-6 shadow-card sm:p-8 lg:max-xl:p-6 ${
                  p.featured ? "border-blue ring-1 ring-blue" : "border-line"
                }`}
              >
                <h3 className="text-lg leading-snug font-semibold">{p.name}</h3>
                <p className="mt-4 text-5xl leading-none font-semibold tracking-[-0.035em] text-ink tabular-nums">
                  {p.price}
                  {p.unit && <span className="ml-2 text-base font-normal tracking-normal text-body">{p.unit}</span>}
                </p>
                <p className="mt-4">{p.blurb}</p>
                <ul className="my-8 space-y-3 border-t border-line pt-7 text-base text-ink">
                  {p.items.map((it) => (
                    <li key={it} className="flex gap-3">
                      <Icon name="check" className="mt-[3px] text-blue" />
                      {it}
                    </li>
                  ))}
                </ul>
                <Link href={`/book?plan=${p.id}`} className={`${p.featured ? btnPrimary : btnOutline} mt-auto w-full`}>
                  Book a free call
                  <span className="sr-only"> about {p.name}</span>
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="border-t border-line bg-surface">
      <Reveal
        className={`${container} flex flex-col gap-8 py-16 lg:flex-row lg:items-center lg:justify-between lg:py-24`}
      >
        <h2 className="max-w-[20ch] text-[2rem] leading-[1.15] font-semibold sm:text-[2.75rem]">
          See what a better page could book for you
        </h2>
        <Link href="/book" className={btnPrimary}>
          Book a free call
        </Link>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className={`${container} flex flex-col gap-6 py-10 text-sm lg:flex-row lg:items-center lg:justify-between`}>
        <div>
          <p className="text-lg font-semibold tracking-[-0.022em] text-ink">Alderway</p>
          <p className="mt-2 max-w-[70ch]">
            Portfolio demo by Kenneth Sabangan, ScaleSolving LLC. Alderway is a fictional agency. Its clients, reviews,
            prices and results are sample data.
          </p>
        </div>
        <a href="mailto:hello@scalesolving.com" className="inline-flex min-h-11 items-center self-start font-medium text-blue hover:text-blue-dark lg:self-auto">
          hello@scalesolving.com
        </a>
      </div>
    </footer>
  );
}
