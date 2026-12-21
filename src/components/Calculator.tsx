"use client";

import { useId, useState, type CSSProperties } from "react";
import { useFunnel } from "./FunnelContext";
import { Arrow, Heading, btnPrimary, container, section } from "./ui";
import { CLOSE_RATE, HOURS_AUTOMATED, LIFT, calculate, usd, type CalcInput, type Scenario } from "@/lib/calculator";

const pct = (n: number) => `${Math.round(n * 100)}%`;

const SLIDERS = [
  { key: "visitors", label: "Website visitors a month", min: 500, max: 20000, step: 250, format: (n: number) => n.toLocaleString("en-US") },
  { key: "conversion", label: "Visitors who enquire today", min: 0.5, max: 8, step: 0.1, format: (n: number) => `${n.toFixed(1)}%` },
  { key: "value", label: "Average value of a new customer", min: 100, max: 5000, step: 50, format: usd },
  { key: "hours", label: "Hours a week spent chasing leads", min: 0, max: 40, step: 1, format: (n: number) => `${n} h` },
] as const;

const SCENARIOS: { value: Scenario; label: string }[] = [
  { value: "cautious", label: `Cautious, +${pct(LIFT.cautious)}` },
  { value: "typical", label: `Typical, +${pct(LIFT.typical)}` },
];

export function Calculator() {
  const id = useId();
  const { setEstimate } = useFunnel();
  const [input, setInput] = useState<CalcInput>({
    visitors: 3000,
    conversion: 2,
    value: 650,
    hours: 8,
    scenario: "typical",
  });
  const r = calculate(input);

  return (
    <section id="estimate" className={section}>
      <div className={container}>
        <Heading title="What would a better page be worth?">
          Move the sliders to match your business. The estimate updates as you go, and the assumptions are listed below it.
        </Heading>

        <div className="mt-12 grid overflow-hidden rounded-2xl border border-line bg-white lg:grid-cols-[1.1fr_1fr]">
          <div className="space-y-5 p-6 sm:p-9">
            {SLIDERS.map((s) => {
              const value = input[s.key];
              const fill = `${((value - s.min) / (s.max - s.min)) * 100}%`;
              return (
                <div key={s.key}>
                  <div className="flex items-baseline justify-between gap-4">
                    <label htmlFor={`${id}-${s.key}`} className="font-medium">
                      {s.label}
                    </label>
                    <output htmlFor={`${id}-${s.key}`} className="text-lg font-semibold">
                      {s.format(value)}
                    </output>
                  </div>
                  <input
                    id={`${id}-${s.key}`}
                    type="range"
                    className="range"
                    min={s.min}
                    max={s.max}
                    step={s.step}
                    value={value}
                    aria-valuetext={s.format(value)}
                    style={{ "--fill": fill } as CSSProperties}
                    onChange={(e) => setInput((prev) => ({ ...prev, [s.key]: Number(e.target.value) }))}
                  />
                </div>
              );
            })}
            <fieldset>
              <legend className="mb-3 font-medium">Lift in enquiries to assume</legend>
              <div className="grid grid-cols-2 gap-1 rounded-lg bg-paper p-1 ring-1 ring-line ring-inset">
                {SCENARIOS.map((s) => (
                  <label
                    key={s.value}
                    className="flex min-h-11 cursor-pointer items-center justify-center rounded-md px-2 text-center text-[15px] font-semibold text-ink-soft transition-colors has-checked:bg-white has-checked:text-ink has-checked:shadow-sm has-checked:ring-1 has-checked:ring-line-strong/50 has-focus-visible:outline-2 has-focus-visible:outline-accent"
                  >
                    <input
                      type="radio"
                      name={`${id}-scenario`}
                      className="sr-only"
                      checked={input.scenario === s.value}
                      onChange={() => setInput((prev) => ({ ...prev, scenario: s.value }))}
                    />
                    {s.label}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          <div className="flex flex-col bg-accent-wash p-6 sm:p-9">
            <p className="font-medium text-ink-soft">Estimated extra revenue a month</p>
            <p
              data-testid="revenue"
              className="mt-2 font-display text-6xl leading-none font-medium tracking-[-0.03em] text-accent-dark tabular-nums sm:text-7xl"
            >
              {usd(r.revenue)}
            </p>

            <div className="mt-9 space-y-4">
              <Bar label="Enquiries a month today" value={r.leadsNow} max={r.leadsAfter} className="bg-line-strong/60" />
              <Bar label="With a custom funnel" value={r.leadsAfter} max={r.leadsAfter} className="bg-accent" />
            </div>

            <p className="mt-8 border-t border-accent/15 pt-6 text-lg">
              <strong className="font-semibold tabular-nums" data-testid="hours">
                {r.hoursSaved} hours
              </strong>{" "}
              a month back from manual follow-up
            </p>

            <a
              href="#book"
              onClick={() => setEstimate({ revenue: r.revenue, hoursSaved: r.hoursSaved })}
              className={`${btnPrimary} mt-8 w-full lg:mt-auto`}
            >
              Bring this estimate to a call <Arrow />
            </a>
          </div>
        </div>
        <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-ink-soft">
          Assumes 1 in {1 / CLOSE_RATE} enquiries becomes a customer and {pct(HOURS_AUTOMATED)} of follow-up can be automated.
          An illustration using sample figures, not a promise of results.
        </p>
      </div>
    </section>
  );
}

function Bar({ label, value, max, className }: { label: string; value: number; max: number; className: string }) {
  return (
    <div>
      <div className="flex justify-between gap-4 text-[15px]">
        <span>{label}</span>
        <span className="font-semibold tabular-nums">{value.toLocaleString("en-US")}</span>
      </div>
      <div className="mt-2 h-2.5 rounded-full bg-white">
        <div
          className={`h-full origin-left rounded-full transition-transform duration-200 ${className}`}
          style={{ transform: `scaleX(${max ? value / max : 0})` }}
        />
      </div>
    </div>
  );
}
