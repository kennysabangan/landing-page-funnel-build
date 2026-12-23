"use client";

import { AnimatePresence, motion } from "motion/react";
import { useSearchParams } from "next/navigation";
import { use, useEffect, useMemo, useRef, useState } from "react";
import { browser } from "react-dom";
import { dayOf, detectZone, formatDay, formatFullDay, formatRange, openSlots, zoneLabel } from "@/lib/booking";
import { PLANS } from "@/lib/plans";
import { EASE } from "../Motion";
import { Icon } from "../ui";
import { Calendar } from "./Calendar";
import { DetailsForm } from "./DetailsForm";
import { Host, Row, card } from "./Host";
import { Times } from "./Times";
import { ZonePicker } from "./ZonePicker";

const fade = {
  initial: { opacity: 0, x: 8 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -8 },
  transition: { duration: 0.22, ease: EASE },
};

const roundBack =
  "grid size-11 shrink-0 place-items-center rounded-full border border-field text-blue transition-colors duration-150 hover:bg-blue-tint";

/** Turns what the visitor chose on the landing page into a first line for the notes box. */
function startingNotes(params: URLSearchParams) {
  const lines = [];
  const plan = PLANS.find((p) => p.id === params.get("plan"));
  if (plan) lines.push(`I'm interested in: ${plan.name}.`);
  const visitors = Number(params.get("visitors"));
  const value = Number(params.get("value"));
  if (visitors > 0 && value > 0)
    lines.push(
      `We get about ${visitors.toLocaleString("en-US")} visitors a month, and a new customer is worth about $${value.toLocaleString("en-US")}.`,
    );
  return lines.join("\n");
}

/** Remounts when someone arrives from a different link, so the right time or note is filled in. */
export function Widget() {
  use(browser());
  const params = useSearchParams();
  const source = ["at", "plan", "visitors", "value"].map((k) => params.get(k)).join("|");
  return <Scheduler key={source} />;
}

function Scheduler() {
  const params = useSearchParams();
  const [now] = useState(() => Date.now());
  const [home] = useState(detectZone);
  const [zone, setZone] = useState(home);
  const days = useMemo(() => openSlots(now, home, zone), [now, home, zone]);

  // The chosen time lives in the URL during the details step, so browser Back works.
  const valid = (key: string) => {
    const at = Number(params.get(key));
    return days.get(dayOf(at, zone))?.includes(at) ? at : null;
  };
  const confirmed = valid("slot");
  const [picked, setPicked] = useState(() => valid("slot") ?? valid("at"));
  const [day, setDay] = useState(() => (picked ? dayOf(picked, zone) : null));

  const top = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const timesHeading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // On small screens each step replaces the last, so bring its heading into view.
  const reveal = (target: HTMLElement | null) => {
    target?.focus({ preventScroll: true });
    if (window.innerWidth < 1024) target?.scrollIntoView({ block: "center" });
    else if (top.current && top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView({ block: "start" });
  };

  const step = confirmed ? "details" : "time";
  useEffect(() => {
    // Skip the first render; nobody has moved between steps yet.
    if (!moved.current) return;
    moved.current = false;
    reveal(heading.current);
  }, [step]);

  const showStep = (slot: number | null) => {
    const next = new URLSearchParams(params);
    next.delete("slot");
    if (slot) next.set("slot", String(slot));
    moved.current = true;
    const url = next.size ? `/book?${next}` : "/book";
    if (slot) window.history.pushState(null, "", url);
    else window.history.replaceState(null, "", url);
  };

  const chooseDay = (d: string) => {
    setDay(d);
    setPicked(null);
    if (window.innerWidth < 1024) requestAnimationFrame(() => reveal(timesHeading.current));
  };

  const chooseZone = (z: string) => {
    setZone(z);
    // Keep the picked time if it still falls on a bookable day there.
    const d = picked && dayOf(picked, z);
    if (d && openSlots(now, home, z).has(d)) setDay(d);
    else {
      setDay(null);
      setPicked(null);
    }
  };

  return (
    <div
      ref={top}
      className={`${card} lg:transition-[max-width] lg:duration-200 lg:ease-out ${day && !confirmed ? "lg:max-w-[1060px]" : "lg:max-w-[780px]"}`}
    >
      <Host
        back={
          confirmed ? (
            <button type="button" onClick={() => showStep(null)} aria-label="Back to times" className={`${roundBack} mb-5`}>
              <Icon name="left" />
            </button>
          ) : undefined
        }
      >
        {confirmed ? (
          <motion.div
            key="chosen"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="space-y-3 lg:space-y-4"
          >
            <Row icon="calendar">
              <span className="text-ink tabular-nums">
                {formatRange(confirmed, zone)}, {formatFullDay(confirmed, zone)}
              </span>
            </Row>
            <Row icon="globe">{zoneLabel(zone)}</Row>
          </motion.div>
        ) : (
          <ZonePicker zone={zone} home={home} onChange={chooseZone} />
        )}
      </Host>

      <div className="min-w-0 flex-1">
        <AnimatePresence mode="wait" initial={false}>
          {confirmed ? (
            <motion.section key="details" {...fade} className="p-5 sm:p-7 lg:px-10">
              <h2 ref={heading} tabIndex={-1} className="text-lg font-semibold outline-none">
                Enter your details
              </h2>
              <DetailsForm at={confirmed} zone={zone} notes={startingNotes(params)} />
            </motion.section>
          ) : (
            <motion.section key="time" {...fade} className="lg:flex">
              <div className={`p-5 sm:p-7 lg:w-[500px] lg:shrink-0 lg:px-8 ${day ? "max-lg:hidden" : ""}`}>
                <h2 ref={heading} tabIndex={-1} className="text-lg font-semibold outline-none">
                  Select a date and time
                </h2>
                <div className="mt-6">
                  <Calendar
                    open={new Set(days.keys())}
                    today={dayOf(now, zone)}
                    selected={day}
                    onSelect={chooseDay}
                  />
                </div>
              </div>
              {day && (
                <div className="min-w-0 p-5 sm:p-7 lg:w-[280px] lg:shrink-0 lg:pl-0">
                  <div className="flex items-center gap-3 lg:h-7">
                    <button
                      type="button"
                      aria-label="Back to calendar"
                      onClick={() => {
                        setDay(null);
                        setPicked(null);
                      }}
                      className={`${roundBack} lg:hidden`}
                    >
                      <Icon name="left" />
                    </button>
                    <h3
                      ref={timesHeading}
                      tabIndex={-1}
                      className="text-base font-medium tracking-normal whitespace-nowrap outline-none"
                    >
                      {formatDay(day)}
                    </h3>
                  </div>
                  <div className="mt-5 lg:mt-6">
                    <Times
                      key={`${day}${zone}`}
                      day={day}
                      slots={days.get(day) ?? []}
                      zone={zone}
                      picked={picked}
                      onPick={setPicked}
                      onNext={() => showStep(picked)}
                    />
                  </div>
                </div>
              )}
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
