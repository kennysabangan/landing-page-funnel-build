"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { addMonths, formatDay, formatMonth, monthGrid } from "@/lib/booking";
import { EASE } from "../Motion";
import { Icon } from "../ui";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const slide = {
  enter: (dir: number) => ({ x: `${dir * 100}%`, opacity: 0 }),
  center: { x: "0%", opacity: 1 },
  exit: (dir: number) => ({ x: `${dir * -100}%`, opacity: 0 }),
};

type Props = { open: Set<string>; today: string; selected: string | null; onSelect: (day: string) => void };

export function Calendar({ open, today, selected, onSelect }: Props) {
  const months = [...open].map((d) => d.slice(0, 7)).sort();
  const first = today.slice(0, 7);
  const last = months.at(-1)!;
  // Start on the first month with an open day, so nobody lands on an empty calendar.
  const [{ month, dir }, setView] = useState({ month: selected?.slice(0, 7) ?? months[0], dir: 0 });
  const go = (by: number) => setView({ month: addMonths(month, by), dir: by });

  const arrow =
    "grid size-11 place-items-center rounded-full transition-colors duration-150 enabled:bg-blue-tint enabled:text-blue-dark enabled:hover:bg-[#d6e6ff] disabled:text-muted/50";

  return (
    <div>
      <div className="flex items-center justify-center gap-3">
        <button type="button" className={arrow} disabled={month <= first} onClick={() => go(-1)} aria-label="Previous month">
          <Icon name="left" />
        </button>
        <p aria-live="polite" className="w-44 text-center font-medium text-ink tabular-nums">
          {formatMonth(month)}
        </p>
        <button type="button" className={arrow} disabled={month >= last} onClick={() => go(1)} aria-label="Next month">
          <Icon name="right" />
        </button>
      </div>

      <div aria-hidden="true" className="mt-4 grid grid-cols-7 text-center text-xs font-medium text-muted">
        {WEEKDAYS.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>

      {/* Tall enough for a six-week month, so changing month never moves the page. */}
      <div className="relative mt-2 h-[312px] overflow-hidden">
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={month}
            custom={dir}
            variants={slide}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.22, ease: EASE }}
            className="absolute inset-x-0 top-0 grid auto-rows-[52px] grid-cols-7 place-items-center"
          >
            {monthGrid(month).map((day, i) =>
              day ? (
                <Day
                  key={day}
                  day={day}
                  available={open.has(day)}
                  isToday={day === today}
                  selected={day === selected}
                  onSelect={onSelect}
                />
              ) : (
                <span key={i} />
              ),
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Day(props: { day: string; available: boolean; isToday: boolean; selected: boolean; onSelect: (d: string) => void }) {
  const { day, available, isToday, selected, onSelect } = props;
  return (
    <button
      type="button"
      disabled={!available}
      aria-pressed={available ? selected : undefined}
      aria-label={`${formatDay(day)}, ${available ? "times available" : "no times available"}`}
      onClick={() => onSelect(day)}
      className={`group relative grid h-11 w-full max-w-11 place-items-center rounded-full text-base leading-none tabular-nums -outline-offset-2 transition-colors duration-150 ${
        available
          ? selected
            ? "font-semibold text-white outline-offset-1"
            : "font-semibold text-blue-dark"
          : "text-muted"
      }`}
    >
      {/* The circle is drawn slightly inside the 44px button so neighbours never touch on a phone. */}
      {available && (
        <span
          aria-hidden="true"
          className="absolute inset-0.5 rounded-full bg-blue-tint transition-colors duration-150 group-hover:bg-[#d0e2ff] sm:inset-0"
        />
      )}
      {selected && (
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.15 }}
          className="absolute inset-0.5 rounded-full bg-blue sm:inset-0"
        />
      )}
      <span className="relative">{Number(day.slice(8))}</span>
      {isToday && <span aria-hidden="true" className="absolute bottom-1.5 size-1 rounded-full bg-current" />}
    </button>
  );
}
