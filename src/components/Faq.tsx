"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { EASE, Reveal } from "./Motion";
import { Icon, container } from "./ui";

const FAQS = [
  ["What happens on the free call?", "We look at your current website together for 30 minutes. You leave with the three changes most likely to bring in more bookings, whether or not you hire us."],
  ["Do I need a new website?", "Usually not. We build one page and a booking calendar that sit next to the website you already have, on your own domain."],
  ["What do you need from me?", "Your logo, a few photos and about an hour of your time in week one. We write the words and you approve them."],
  ["How does the booking calendar work?", "Visitors see your open times, pick one and leave their details. The meeting goes into your calendar and reminders go out automatically."],
  ["Is the price really fixed?", "Yes. You get one price in writing before we start. If the work takes us longer than planned, that is our cost."],
  ["Can I change the page myself later?", "Yes. You can edit text, prices and photos without a developer. We send a short recording that shows you how."],
];

function Item({ q, a, first }: { q: string; a: string; first: boolean }) {
  const [open, setOpen] = useState(first);
  const id = useId();
  return (
    <div className="border-b border-line">
      <h3 className="tracking-[-0.01em]">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
          className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-semibold transition-colors duration-150 hover:text-blue"
        >
          {q}
          <motion.span initial={false} animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.2, ease: EASE }} className="text-blue">
            <Icon name="plus" />
          </motion.span>
        </button>
      </h3>
      <div id={id}>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="overflow-hidden"
            >
              <p className="max-w-[60ch] pb-6">{a}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-10 pb-20 lg:pb-28">
      <Reveal className={`${container} grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-16`}>
        <div>
          <h2 className="text-[2rem] leading-[1.15] font-semibold sm:text-[2.5rem]">Questions owners ask us</h2>
          <p className="mt-4">
            Something else?{" "}
            <a href="mailto:hello@scalesolving.com" className="font-medium text-blue hover:text-blue-dark">
              Email us
            </a>
            .
          </p>
        </div>
        <div className="lg:-mt-4">
          {FAQS.map(([q, a], i) => (
            <Item key={q} q={q} a={a} first={i === 0} />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
