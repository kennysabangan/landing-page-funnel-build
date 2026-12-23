import { Reveal } from "./Motion";
import { Heading, container, section } from "./ui";

const STEPS = [
  ["Day 1", "Free 30-minute review", "We look at your website together and agree what a booking is worth to you."],
  ["Week 1", "Design and build", "You see a working page in the first week and tell us what to change."],
  ["Day 14", "Launch", "The page and calendar go live on your domain. We check the first bookings with you."],
];

export function Steps() {
  return (
    <section id="how" className={section}>
      <div className={container}>
        <Reveal>
          <Heading title="From first call to live page in two weeks">
            One person to talk to, and about an hour of your time.
          </Heading>
        </Reveal>
        <Reveal className="mt-12">
          <ol className="border-b border-line">
            {STEPS.map(([when, title, text]) => (
              <li key={title} className="grid grid-cols-[4rem_1fr] items-baseline gap-x-4 gap-y-2 border-t border-line py-6 lg:gap-x-8 lg:grid-cols-[1fr_2fr_3fr] lg:py-8">
                <span className="tabular-nums">{when}</span>
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="max-w-[52ch] max-lg:col-start-2">{text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
