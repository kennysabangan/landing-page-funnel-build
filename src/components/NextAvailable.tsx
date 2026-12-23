"use client";

import Link from "next/link";
import { use, useState } from "react";
import { browser } from "react-dom";
import { addDays, dayOf, detectZone, formatDay, formatTime, openSlots } from "@/lib/booking";
import { Icon } from "./ui";

function Card({ href, when }: { href: string; when: string }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3.5 rounded-xl border border-line bg-white py-3.5 pr-5 pl-4 shadow-lift transition-colors duration-150 hover:border-blue"
    >
      <span className="grid size-10 place-items-center rounded-lg bg-blue-tint text-blue-dark">
        <Icon name="calendar" />
      </span>
      <span className="block leading-snug">
        <span className="block text-sm">Next available</span>
        <span className="block font-semibold whitespace-nowrap text-ink">{when}</span>
      </span>
    </Link>
  );
}

export const NextAvailableFallback = () => <Card href="/book" when="See open times" />;

/** The first open slot in the visitor's own time; opens the calendar with it picked. */
export function NextAvailable() {
  use(browser());
  const [next] = useState(() => {
    const zone = detectZone();
    const now = Date.now();
    const [day, [at]] = openSlots(now, zone, zone).entries().next().value!;
    const label = day === addDays(dayOf(now, zone), 1) ? "Tomorrow" : formatDay(day, { weekday: "long" });
    return { at, when: `${label}, ${formatTime(at, zone).replace(/(am|pm)$/, (m) => ` ${m.toUpperCase()}`)}` };
  });
  return <Card href={`/book?at=${next.at}`} when={next.when} />;
}
