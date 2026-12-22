"use client";

import { motion } from "motion/react";
import { EASE, Reveal } from "./Motion";
import { Heading, container, section } from "./ui";

const STEPS = [
  ["Free 30-minute review", "We look at your website together and agree what a booking is worth to you."],
  ["We design and build", "You see a working page in week one and tell us what to change."],
  ["Launch in 14 days", "The page and calendar go live on your domain. We check the first bookings with you."],
];

export function Steps() {
  return (
    <section id="how" className={section}>
      <div className={container}>
        <Reveal>
          <Heading title="From first call to live page in two weeks">
            Three steps, one person to talk to, and about an hour of your time.
          </Heading>
        </Reveal>
        <ol className="relative mt-14 grid gap-10 lg:grid-cols-3 lg:gap-12">
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 1 }}
            transition={{ duration: 1.2, ease: EASE }}
            className="absolute top-6 right-[calc(33.333%-32px)] left-0 hidden h-px origin-left bg-blue lg:block"
          />
          {STEPS.map(([title, text], i) => (
            <li key={title} className="relative">
              {i < STEPS.length - 1 && (
                <span aria-hidden="true" className="absolute top-12 -bottom-10 left-6 w-px bg-line lg:hidden" />
              )}
              <Reveal delay={i * 0.12} className="grid grid-cols-[3rem_1fr] gap-x-5 lg:block">
                <span className="grid size-12 place-items-center rounded-full border-2 border-blue bg-white font-display text-lg font-bold text-blue lg:shadow-[0_0_0_10px_#fff]">
                  {i + 1}
                </span>
                <div className="pt-2 lg:pt-7">
                  <h3 className="text-xl font-bold">{title}</h3>
                  <p className="mt-2 max-w-[38ch]">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
