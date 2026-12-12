"use client";

import Image from "next/image";
import Link from "next/link";
import { BRAND, QUIZ_STEPS, estimateSavings, loadLead, type Lead } from "@/lib/funnel";
import { Check } from "../ui";
import { Card, Stages } from "./shared";
import { useMounted } from "@/lib/useMounted";
import advisor from "../../../public/images/advisor-dana.jpg";

function icsFor(lead: Lead) {
  if (!lead.booking) return null;
  const [date, time] = lead.booking.iso.split("T");
  const [h, m] = time.split(":").map(Number);
  const start = `${date.replaceAll("-", "")}T${String(h).padStart(2, "0")}${String(m).padStart(2, "0")}00`;
  const endMin = h * 60 + m + 20;
  const end = `${date.replaceAll("-", "")}T${String(Math.floor(endMin / 60)).padStart(2, "0")}${String(endMin % 60).padStart(2, "0")}00`;
  const body = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Lumenridge Solar Demo//EN",
    "BEGIN:VEVENT",
    `UID:${start}-lumenridge-demo`,
    `DTSTART;TZID=America/Los_Angeles:${start}`,
    `DTEND;TZID=America/Los_Angeles:${end}`,
    "SUMMARY:Free solar design call with Dana (Lumenridge Solar)",
    "DESCRIPTION:Have a recent electric bill handy. Demo appointment, not a real booking.",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(body)}`;
}

const GOAL_COPY: Record<string, string> = {
  savings: "Dana will focus your design on the lowest possible monthly bill.",
  backup: "Dana will size a battery so your essentials stay on during outages.",
  ev: "Dana will include EV charging in your design and savings numbers.",
  value: "Dana will walk you through how owned solar affects resale value.",
};

export function ThankYou() {
  const mounted = useMounted();
  const lead = mounted ? loadLead() : null;

  const name = lead?.contact.firstName;
  const est = lead ? estimateSavings(lead.answers) : null;
  const ics = lead ? icsFor(lead) : null;
  const goal = lead?.answers.goal;
  const goalLabel = QUIZ_STEPS.find((s) => s.id === "goal")?.options.find((o) => o.value === goal)?.label;

  const next = [
    { title: "Check your phone", body: "A confirmation text and email are on the way with a link to join the call." },
    { title: "Grab a recent electric bill", body: "A photo of the usage page lets Dana show your exact savings, not estimates." },
    { title: "Meet Dana for 20 minutes", body: "See your custom roof design, savings and payment options. Decide on your own time." },
  ];

  return (
    <div className="mx-auto max-w-3xl px-5 py-10 sm:py-16">
      <Stages current={2} />
      <Card className="text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-leaf/10" aria-hidden="true">
          <Check className="size-9 text-leaf" />
        </span>
        <h1 className="mt-5 font-display text-[2rem] leading-tight font-semibold tracking-tight text-ink sm:text-[2.6rem]">
          {name ? `You're booked, ${name}!` : "You're all set!"}
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-lg text-ink-soft">
          Your free solar design call is confirmed, and your $4,800 battery upgrade is reserved until Jan 31.
        </p>

        {lead?.booking && (
          <div className="mx-auto mt-8 flex max-w-lg flex-col items-center gap-4 rounded-2xl bg-sun-50 p-5 text-left ring-1 ring-sun-100 sm:flex-row">
            <Image src={advisor} alt="Dana Reyes, senior energy advisor" placeholder="blur" sizes="56px" className="size-14 shrink-0 rounded-full object-cover" />
            <div className="min-w-0 flex-1 text-center sm:text-left">
              <p className="text-sm text-ink-soft">Video call with Dana Reyes</p>
              <p className="font-semibold text-ink">{lead.booking.label}</p>
            </div>
            {ics && (
              <a
                href={ics}
                download="lumenridge-solar-call.ics"
                className="inline-flex min-h-11 shrink-0 items-center rounded-full border border-ink/15 bg-white px-4 text-sm font-semibold text-ink hover:border-ink/40"
              >
                Add to calendar
              </a>
            )}
          </div>
        )}

        {est && (
          <p className="mx-auto mt-6 max-w-lg text-[15px] text-ink-soft">
            Your estimate: <strong className="text-ink">${est.yearly.toLocaleString("en-US")}/yr</strong> in savings with
            a <strong className="text-ink">{est.systemKw} kW</strong> system.
            {goal && GOAL_COPY[goal] ? ` ${GOAL_COPY[goal]}` : ""}
          </p>
        )}
      </Card>

      <section aria-labelledby="next-steps" className="mt-10">
        <h2 id="next-steps" className="font-display text-2xl font-semibold text-ink">
          What happens next
        </h2>
        <ol className="mt-5 grid gap-4 sm:grid-cols-3">
          {next.map((n, i) => (
            <li key={n.title} className="min-w-0 rounded-2xl bg-white p-5 ring-1 ring-line">
              <span className="grid size-8 place-items-center rounded-full bg-ink text-sm font-semibold text-white">{i + 1}</span>
              <h3 className="mt-3 font-semibold text-ink">{n.title}</h3>
              <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{n.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {goalLabel && (
        <p className="mt-6 text-center text-sm text-ink-soft">
          Your top priority: <strong className="text-ink">{goalLabel}</strong>
        </p>
      )}

      <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center sm:flex-row">
        <Link href="/" className="inline-flex min-h-12 items-center rounded-full border border-ink/15 bg-white px-6 font-semibold text-ink hover:border-ink/40">
          Back to homepage
        </Link>
        <a href={BRAND.phoneHref} className="inline-flex min-h-12 items-center px-4 font-semibold text-brand">
          Questions? Call {BRAND.phone}
        </a>
      </div>
    </div>
  );
}
