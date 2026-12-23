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
import { Icon, btnOutline, btnPrimary } from "../ui";
import { Row } from "./Host";
import { Notice } from "./Shell";

function downloadIcs(at: number) {
  const url = URL.createObjectURL(new Blob([buildIcs(at)], { type: "text/calendar;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "free-website-review.ics";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function Confirmation() {
  use(browser());
  const booking = useSyncExternalStore(onBooking, getBooking);

  if (!booking)
    return (
      <Notice title="No call booked yet" text="Pick a time and your confirmation will show here.">
        <Link href="/book" className={btnPrimary}>
          Choose a time
        </Link>
      </Notice>
    );

  const { at, zone } = booking;
  return (
    <motion.div
      key={at}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: EASE }}
      className="mx-auto w-full max-w-[600px] rounded-lg border border-line bg-white px-5 py-8 shadow-card sm:p-12"
    >
      <span className="grid size-11 place-items-center rounded-full border border-success text-success">
        <Icon name="check" />
      </span>
      <h1 className="mt-5 text-[1.75rem] leading-tight font-semibold">Your call is scheduled</h1>
      <p className="mt-2">Add it to your calendar so you have the time to hand.</p>
      <div className="mt-6 border-y border-line py-6">
        <h2 className="text-lg font-semibold">{EVENT.title}</h2>
        <div className="mt-4 space-y-3 text-[0.9375rem] leading-snug">
          <Row icon="calendar">
            <span className="font-medium text-ink tabular-nums">
              {formatRange(at, zone)}, {formatFullDay(at, zone)}
            </span>
          </Row>
          <Row icon="globe">{zoneLabel(zone)}</Row>
          <Row icon="user">{EVENT.host}</Row>
          <Row icon="video">{EVENT.place}</Row>
        </div>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <a href={googleCalendarUrl(at)} target="_blank" rel="noreferrer" className={`${btnPrimary} px-3! text-[0.9375rem]!`}>
          Add to Google Calendar
        </a>
        <button type="button" onClick={() => downloadIcs(at)} className={`${btnOutline} px-3! text-[0.9375rem]!`}>
          Download calendar file
        </button>
      </div>
      <p className="mt-6 text-sm">This is a portfolio demo, so no invitation or email is sent.</p>
    </motion.div>
  );
}
