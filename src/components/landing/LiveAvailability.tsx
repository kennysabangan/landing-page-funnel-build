"use client";

import { nextOpenSlot } from "@/lib/funnel";
import { useMounted } from "@/lib/useMounted";

/** Shows the next open consultation slot. Time-dependent, so it renders after mount. */
export function LiveAvailability() {
  const mounted = useMounted();
  const slot = mounted ? nextOpenSlot(new Date()) : null;

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:gap-6">
      <p className="flex items-center gap-2.5 text-sm text-ink">
        <span className="pulse-dot inline-block size-2.5 shrink-0 rounded-full bg-leaf" aria-hidden="true" />
        <span>
          Next free consultation: <strong className="font-semibold">{slot ?? "checking…"}</strong>
        </span>
      </p>
      <p className="text-sm text-ink-soft sm:border-l sm:border-line sm:pl-6">
        <strong className="font-semibold text-brand">9 of 40</strong> January install slots left
      </p>
    </div>
  );
}
