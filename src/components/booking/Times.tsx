"use client";

import { AnimatePresence, motion } from "motion/react";
import { formatDay, formatTime } from "@/lib/booking";
import { EASE } from "../Motion";

const list = { show: { transition: { staggerChildren: 0.015 } } };
const row = {
  hide: { opacity: 0, x: 8 },
  show: { opacity: 1, x: 0, transition: { duration: 0.2, ease: EASE } },
};

type Props = {
  day: string;
  slots: number[];
  zone: string;
  picked: number | null;
  onPick: (at: number) => void;
  onNext: () => void;
};

export function Times({ day, slots, zone, picked, onPick, onNext }: Props) {
  return (
    <motion.ul
      key={day}
      aria-label={`Times on ${formatDay(day)}`}
      initial="hide"
      animate="show"
      variants={list}
      className="space-y-2"
    >
      {slots.map((at) => {
        const time = formatTime(at, zone);
        const on = at === picked;
        return (
          <motion.li key={at} variants={row} className="flex h-[52px]">
            <button
              type="button"
              aria-pressed={on}
              onClick={() => onPick(at)}
              className={`min-w-0 flex-1 rounded-md font-semibold whitespace-nowrap tabular-nums transition-colors duration-150 ${
                on
                  ? "mr-1 bg-body text-white"
                  : "border border-blue bg-white text-blue hover:bg-blue-tint hover:text-blue-dark"
              }`}
            >
              {time}
            </button>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div
                  initial={{ width: "0%", opacity: 0 }}
                  animate={{ width: "50%", opacity: 1 }}
                  exit={{ width: "0%", opacity: 0 }}
                  transition={{ duration: 0.22, ease: EASE }}
                  className="overflow-hidden"
                >
                  <div className="h-full pl-1">
                    <button
                      type="button"
                      onClick={onNext}
                      aria-label={`Next, confirm ${time}`}
                      className="size-full rounded-md bg-blue font-semibold whitespace-nowrap text-white -outline-offset-4 outline-white! transition-colors duration-150 hover:bg-blue-dark active:bg-blue-dark"
                    >
                      Next
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.li>
        );
      })}
    </motion.ul>
  );
}
