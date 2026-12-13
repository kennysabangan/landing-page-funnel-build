"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import {
  SLOT_TIMES,
  formatDayLong,
  formatTime,
  isBooked,
  loadLead,
  saveLead,
  upcomingDays,
  type Day,
  type Lead,
} from "@/lib/funnel";
import { Arrow, Check } from "../ui";
import { Card, Stages, postLead } from "./shared";
import { useMounted } from "@/lib/useMounted";
import advisor from "../../../public/images/advisor-dana.jpg";

export function Booking() {
  const router = useRouter();
  const ready = useMounted();
  // Client-only: depends on today's date and sessionStorage.
  const days = useMemo<Day[]>(() => (ready ? upcomingDays(new Date(), 10) : []), [ready]);
  const lead = useMemo<Lead | null>(() => (ready ? loadLead() : null), [ready]);
  const [pickedDay, setDay] = useState<string>("");
  const [time, setTime] = useState<string>("");
  const [error, setError] = useState("");
  const day = pickedDay || (days.find((x) => SLOT_TIMES.some((t) => !isBooked(x.iso, t)))?.iso ?? "");

  if (ready && !lead) {
    return (
      <div className="mx-auto max-w-xl px-5 py-16 text-center">
        <Card>
          <h1 className="font-display text-3xl font-semibold text-ink">Let’s get your estimate first</h1>
          <p className="mt-3 text-ink-soft">Answer 4 quick questions so your advisor comes prepared with your numbers.</p>
          <Link
            href="/get-started"
            className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-brand px-6 font-semibold text-white"
          >
            Start the 60-second quiz <Arrow />
          </Link>
        </Card>
      </div>
    );
  }

  function confirm() {
    if (!day || !time) {
      setError("Please choose a time to continue.");
      document.getElementById("times-legend")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (!lead) return;
    const label = `${formatDayLong(day)} at ${formatTime(time)}\u00a0PT`;
    const next: Lead = { ...lead, booking: { iso: `${day}T${time}`, label } };
    saveLead(next);
    postLead({ stage: "booked", ...next });
    router.push("/thank-you");
  }

  const selectedLabel = day && time ? `${formatDayLong(day).split(",")[0]}, ${formatTime(time)}` : "";

  return (
    <div className="mx-auto max-w-5xl px-5 py-10 sm:py-16">
      <Stages current={1} />
      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <aside className="min-w-0 rounded-3xl bg-white p-6 ring-1 ring-line lg:self-start">
          <div className="flex items-center gap-4">
            <Image src={advisor} alt="Dana Reyes, senior energy advisor" placeholder="blur" sizes="64px" className="size-16 shrink-0 rounded-full object-cover" />
            <div className="min-w-0">
              <p className="text-sm text-ink-soft">Your energy advisor</p>
              <p className="text-lg font-semibold text-ink">Dana Reyes</p>
            </div>
          </div>
          <h2 className="mt-6 font-display text-xl font-semibold text-ink">Free solar design call</h2>
          <ul className="mt-4 space-y-3 text-[15px] text-ink">
            {["20 minutes, video or phone", "Satellite design of your roof", "Exact savings and payment options", "No pressure, no obligation"].map((t) => (
              <li key={t} className="flex gap-3">
                <Check /> <span className="min-w-0">{t}</span>
              </li>
            ))}
          </ul>
          {lead && (
            <p className="mt-6 rounded-2xl bg-sun-50 px-4 py-3 text-sm text-ink">
              Booking for <strong>{lead.contact.firstName}</strong> · ZIP {lead.contact.zip}
            </p>
          )}
        </aside>

        <Card className="min-w-0 !p-5 sm:!p-8">
          <h1 className="font-display text-[1.75rem] leading-tight font-semibold tracking-tight text-ink sm:text-3xl">
            Pick a time that works for you
          </h1>
          <p className="mt-2 text-ink-soft">All times are Pacific Time. You’ll get a text and email confirmation.</p>

          <fieldset className="mt-7">
            <legend className="text-sm font-semibold text-ink">Choose a day</legend>
            <div className="mt-3 grid grid-cols-5 gap-2">
              {(days.length ? days : Array.from({ length: 10 }, () => null)).map((d, i) =>
                d ? (
                  <label
                    key={d.iso}
                    className={`flex min-h-[72px] min-w-0 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 px-1 py-2 text-center transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-sun-500/40 ${
                      day === d.iso ? "border-brand bg-sun-50" : "border-line bg-white hover:border-ink/30"
                    }`}
                  >
                    <input
                      type="radio"
                      name="day"
                      value={d.iso}
                      checked={day === d.iso}
                      onChange={() => {
                        setDay(d.iso);
                        setTime("");
                      }}
                      className="sr-only"
                    />
                    <span className="text-xs font-medium text-ink-soft uppercase">{d.weekday}</span>
                    <span className="text-xl font-semibold text-ink">{d.day}</span>
                    <span className="text-[11px] text-ink-soft">{d.month}</span>
                  </label>
                ) : (
                  <span key={i} className="min-h-[72px] animate-pulse rounded-2xl bg-line/60" aria-hidden="true" />
                ),
              )}
            </div>
          </fieldset>

          <fieldset className="mt-8">
            <legend id="times-legend" className="text-sm font-semibold text-ink">
              {day ? `Available times on ${formatDayLong(day)}` : "Available times"}
            </legend>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {SLOT_TIMES.map((t) => {
                const taken = day ? isBooked(day, t) : true;
                const selected = time === t;
                return (
                  <label
                    key={t}
                    className={`flex min-h-12 items-center justify-center rounded-xl border-2 px-3 text-[15px] font-semibold transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-sun-500/40 ${
                      taken
                        ? "cursor-not-allowed border-dashed border-line bg-paper text-ink-soft/70 line-through"
                        : selected
                          ? "cursor-pointer border-brand bg-brand text-white"
                          : "cursor-pointer border-line bg-white text-ink hover:border-ink/30"
                    }`}
                  >
                    <input
                      type="radio"
                      name="time"
                      value={t}
                      disabled={taken}
                      checked={selected}
                      onChange={() => {
                        setTime(t);
                        setError("");
                      }}
                      className="sr-only"
                    />
                    {formatTime(t)}
                    {taken && <span className="sr-only"> (unavailable)</span>}
                  </label>
                );
              })}
            </div>
          </fieldset>

          {error && (
            <p role="alert" className="mt-4 text-sm font-medium text-red-700">
              {error}
            </p>
          )}

          <button
            type="button"
            onClick={confirm}
            className="mt-8 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-brand px-6 text-lg font-semibold text-white shadow-[0_8px_24px_-8px_rgb(194_65_12/0.6)] transition hover:bg-brand-dark"
          >
            {selectedLabel ? `Confirm ${selectedLabel}` : "Confirm my free call"} <Arrow />
          </button>
          <p className="mt-3 text-center text-sm text-ink-soft">Need to reschedule later? One click from your confirmation email.</p>
        </Card>
      </div>
    </div>
  );
}
