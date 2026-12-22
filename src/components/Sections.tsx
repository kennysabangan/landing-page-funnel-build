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
import { Heading, Icon, btnOutline, btnPrimary, btnWhite, container, section } from "./ui";

const thirds = "(min-width: 1200px) 370px, (min-width: 1024px) 31vw, 100vw";

const BENEFITS: { title: string; text: string; image: StaticImageData; alt: string; position?: string }[] = [
  {
    title: "Pages built to convert",
    text: "One offer, one clear next step, and words your customers actually use. Nothing to get lost in.",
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
          {BENEFITS.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.08}>
              <div className="relative aspect-3/2 overflow-hidden rounded-xl border border-line bg-surface">
                <Image src={b.image} alt={b.alt} fill sizes={thirds} className={`object-cover ${b.position ?? ""}`} />
              </div>
              <h3 className="mt-6 text-xl font-bold">{b.title}</h3>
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
    outcome: "Online bookings up 41% in 60 days",
    quote: "Patients book themselves in the evening now, and my front desk is calm again.",
    person: "Renee Castillo, owner",
    image: brightwell,
  },
  {
    business: "Fennel & Rye Catering",
    outcome: "Twice as many tasting calls in the first month",
    quote: "People arrive on the call knowing the price, so we talk about the menu.",
    person: "Ivy Lindqvist, founder",
    image: fennel,
  },
  {
    business: "Harrow Dental",
    outcome: "18 more new-patient calls every month",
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
          {RESULTS.map((r, i) => (
            <Reveal key={r.business} delay={i * 0.08} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white shadow-card">
                <div className="relative aspect-6/5">
                  <Image src={r.image} alt={r.person} fill sizes={thirds} className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <p className="font-semibold text-blue">{r.business}</p>
                  <h3 className="mt-2 text-2xl leading-tight font-bold">{r.outcome}</h3>
                  <blockquote className="mt-4 mb-6">“{r.quote}”</blockquote>
                  <p className="mt-auto text-sm font-medium text-ink">{r.person}</p>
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
          {PLANS.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08} className="h-full">
              <div
                className={`flex h-full flex-col rounded-xl bg-white p-8 ${
                  p.featured
                    ? "border-2 border-blue shadow-card transition duration-200 hover:-translate-y-0.5 hover:shadow-lift"
                    : "border border-line shadow-card"
                }`}
              >
                <h3 className="text-xl leading-snug font-bold lg:min-h-[3.5rem]">{p.name}</h3>
                <p className="mt-5 font-display text-5xl leading-none font-extrabold tracking-[-0.03em] text-ink tabular-nums">
                  {p.price}
                  {p.unit && <span className="ml-2 font-sans text-base font-normal tracking-normal text-body">{p.unit}</span>}
                </p>
                <p className="mt-4">{p.blurb}</p>
                <ul className="my-8 space-y-3 border-t border-line pt-7 text-base text-ink">
                  {p.items.map((it) => (
                    <li key={it} className="flex gap-3">
                      <Icon name="check" className="mt-0.5 size-5 text-blue" />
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
    <section className={`${container} pb-20 lg:pb-28`}>
      <Reveal>
        <div className="flex flex-col gap-8 rounded-xl bg-ink px-6 py-14 sm:px-14 sm:py-20 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="max-w-[16ch] text-[2.25rem] leading-[1.1] font-extrabold text-white! sm:text-[3.25rem]">
            See what a better page could book for you.
          </h2>
          <Link href="/book" className={`${btnWhite} min-h-14! px-8!`}>
            Book a free call
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className={`${container} flex flex-col gap-6 py-10 text-sm lg:flex-row lg:items-center lg:justify-between`}>
        <div>
          <p className="font-display text-lg font-bold tracking-[-0.02em] text-ink">Alderway</p>
          <p className="mt-2 max-w-[70ch]">
            Portfolio demo by Kenneth Sabangan · ScaleSolving LLC · Alderway is fictional. Clients, reviews, prices and
            results are sample data.
          </p>
        </div>
        <a href="mailto:hello@scalesolving.com" className="font-semibold text-blue hover:text-blue-dark">
          hello@scalesolving.com
        </a>
      </div>
    </footer>
  );
}
