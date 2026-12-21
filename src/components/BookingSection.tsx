import Image from "next/image";
import { BookingFunnel } from "./BookingFunnel";
import { Check, Heading, container, section } from "./ui";

import daniel from "../../public/images/host-daniel.jpg";

const TAKEAWAYS = [
  "A walkthrough of your page as a first-time visitor",
  "The two or three fixes worth making first",
  "A fixed quote, only if you ask for one",
];

export function BookingSection() {
  return (
    <section id="book" className={`${section} -scroll-mt-12 border-y border-line bg-accent-wash`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[1fr_1.55fr] lg:gap-14`}>
        <div>
          <Heading title="Book your free funnel review">Two questions, a time that suits you, and you’re done.</Heading>
          <ul className="mt-7 hidden space-y-3 lg:block">
            {TAKEAWAYS.map((t) => (
              <li key={t} className="flex gap-2.5 leading-snug">
                <Check className="size-5 text-accent" /> {t}
              </li>
            ))}
          </ul>
          <div className="mt-8 hidden items-center gap-4 lg:flex">
            <Image
              src={daniel}
              alt="Daniel Reyes, smiling, in a dark green shirt"
              placeholder="blur"
              sizes="88px"
              className="size-22 rounded-xl object-cover"
            />
            <p className="leading-snug">
              <span className="block font-semibold">You’ll speak with Daniel Reyes</span>
              <span className="text-[15px] text-ink-soft">Funnel strategist, not a sales rep</span>
            </p>
          </div>
        </div>
        <BookingFunnel />
      </div>
    </section>
  );
}
