import type { ReactNode } from "react";

export function Progress({ step, total, label }: { step: number; total: number; label?: string }) {
  // The booking step comes after the quiz, so the bar never reads 100% before it.
  const pct = Math.round((step / (total + 1)) * 100);
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3 text-sm">
        <span className="font-semibold text-ink">{label ?? `Step ${step} of ${total}`}</span>
        <span className="text-ink-soft">{pct}% complete</span>
      </div>
      <div
        role="progressbar"
        aria-label="Quiz progress"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={step}
        aria-valuetext={`Step ${step} of ${total}`}
        className="h-2 overflow-hidden rounded-full bg-line"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-sun-500 to-brand transition-[width] duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-3xl bg-white p-6 shadow-[0_24px_60px_-36px_rgb(15_27_45/0.35)] ring-1 ring-line sm:p-10 ${className}`}>
      {children}
    </div>
  );
}

const STAGES = ["Qualify", "Book", "Done"];

export function Stages({ current }: { current: 0 | 1 | 2 }) {
  return (
    <ol className="mb-6 flex items-center gap-2 text-sm" aria-label="Booking progress">
      {STAGES.map((s, i) => (
        <li key={s} className="flex min-w-0 items-center gap-2" aria-current={i === current ? "step" : undefined}>
          <span
            className={`grid size-6 shrink-0 place-items-center rounded-full text-xs font-bold ${
              i < current ? "bg-leaf text-white" : i === current ? "bg-ink text-white" : "bg-line text-ink-soft"
            }`}
          >
            {i < current ? "✓" : i + 1}
          </span>
          <span className={i === current ? "font-semibold text-ink" : "text-ink-soft"}>{s}</span>
          {i < STAGES.length - 1 && <span aria-hidden="true" className="h-px w-6 bg-line sm:w-10" />}
        </li>
      ))}
    </ol>
  );
}

export function postLead(payload: unknown) {
  // Fire-and-forget; the funnel never waits on the network.
  fetch("/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    keepalive: true,
  }).catch(() => {});
}
