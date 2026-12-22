"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { use, useSyncExternalStore } from "react";
import { browser } from "react-dom";
import {
  EVENT,
  buildIcs,
  formatFullDay,
  formatRange,
  getBooking,
  googleCalendarUrl,
  onBooking,
  zoneLabel,
} from "@/lib/booking";
import { EASE } from "../Motion";
import { btnOutline, btnPrimary } from "../ui";
import { Row } from "./Host";

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay, ease: EASE },
});

function downloadIcs(at: number) {
  const url = URL.createObjectURL(new Blob([buildIcs(at)], { type: "text/calendar;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "free-funnel-review.ics";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function DrawnCheck() {
  const line = (delay: number, duration: number) => ({
    initial: { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: { pathLength: { delay, duration, ease: "easeInOut" as const }, opacity: { delay, duration: 0.01 } },
  });
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      className="mx-auto size-16 text-success"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.500"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <motion.path d="M32 4a28 28 0 1 1 0 56 28 28 0 0 1 0-56" {...line(0.05, 0.5)} />
      <motion.path d="m20.500 33 8 8 15.500-17" {...line(0.5, 0.25)} />
    </svg>
  );
}

export function Confirmation() {
  use(browser());
  const booking = useSyncExternalStore(onBooking, getBooking);

  if (!booking)
    return (
      <div className="text-center">
        <h1 className="text-2xl font-bold">No meeting scheduled yet</h1>
        <p className="mt-3">Pick a time and your confirmation will show here.</p>
        <Link href="/book" className={`${btnPrimary} mt-8`}>
          Choose a time
        </Link>
      </div>
    );

  const { at, zone } = booking;
  return (
    <div key={at} className="text-center">
      <DrawnCheck />
      <motion.h1 {...rise(0.3)} className="mt-5 text-[1.75rem] leading-tight font-bold">
        You are scheduled
      </motion.h1>
      <motion.p {...rise(0.36)} className="mx-auto mt-3 max-w-[36ch] text-base">
        A calendar invitation has been sent to your email address.
      </motion.p>
      <motion.div {...rise(0.44)} className="mt-8 rounded-lg border border-line p-5 text-left sm:p-6">
        <h2 className="text-xl font-bold">{EVENT.title}</h2>
        <div className="mt-4 space-y-3.5 text-[0.9375rem] leading-snug font-medium text-body">
          <Row icon="user">{EVENT.host}</Row>
          <Row icon="calendar">
            <span className="text-ink">
              {formatRange(at, zone)}, {formatFullDay(at, zone)}
            </span>
          </Row>
          <Row icon="globe">{zoneLabel(zone)}</Row>
          <Row icon="video">{EVENT.place}</Row>
        </div>
      </motion.div>
      <motion.div {...rise(0.52)}>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a
            href={googleCalendarUrl(at)}
            target="_blank"
            rel="noreferrer"
            className={`${btnPrimary} px-3! text-[0.9375rem]!`}
          >
            Add to Google Calendar
          </a>
          <button type="button" onClick={() => downloadIcs(at)} className={`${btnOutline} px-3! text-[0.9375rem]!`}>
            Add to iCal
          </button>
        </div>
        <p className="mt-6 text-[0.8125rem] text-muted">Demo only, no email is sent.</p>
      </motion.div>
    </div>
  );
}
