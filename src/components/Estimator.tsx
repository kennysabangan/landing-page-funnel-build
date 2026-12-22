"use client";

import { motion, useSpring, useTransform } from "motion/react";
import Link from "next/link";
import { useEffect, useId, useState, type CSSProperties } from "react";
import { monthlyLift } from "@/lib/estimate";
import { Reveal } from "./Motion";
import { Heading, btnWhite, container, section } from "./ui";

const count = (n: number) => n.toLocaleString("en-US");
const dollars = (n: number) => `$${count(n)}`;

function Slider(props: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  format: (n: number) => string;
  onChange: (n: number) => void;
}) {
  const { label, value, min, max, step, format, onChange } = props;
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block font-medium text-ink">
        {label}
      </label>
      <p aria-hidden="true" className="mt-1 font-display text-4xl font-bold tracking-[-0.02em] text-ink tabular-nums">
        {format(value)}
      </p>
      <input
        id={id}
        type="range"
        className="range mt-3"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={format(value)}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ "--pct": (value - min) / (max - min) } as CSSProperties}
      />
      <div aria-hidden="true" className="flex justify-between text-sm tabular-nums">
        <span>{format(min)}</span>
        <span>{format(max)}</span>
      </div>
    </div>
  );
}

function RollingDollars({ value }: { value: number }) {
  const spring = useSpring(value, { stiffness: 140, damping: 19, mass: 0.7 });
  const text = useTransform(spring, (v) => `+${dollars(Math.max(0, Math.round(v)))}`);
  useEffect(() => spring.set(value), [spring, value]);
  return <motion.span aria-hidden="true">{text}</motion.span>;
}

export function Estimator() {
  const [visitors, setVisitors] = useState(3000);
  const [value, setValue] = useState(650);
  const result = monthlyLift(visitors, value);

  return (
    <section id="estimate" className={`bg-surface ${section}`}>
      <div className={container}>
        <Reveal>
          <Heading title="What could a better page be worth?">
            Move two sliders. We use the same simple sum on every first call.
          </Heading>
        </Reveal>
        <Reveal className="mt-12">
          <div className="grid rounded-xl border border-line bg-white p-3 shadow-card lg:grid-cols-2">
            <div className="flex flex-col justify-center gap-10 px-3 py-7 sm:p-10">
              <Slider
                label="Website visitors a month"
                value={visitors}
                min={500}
                max={20000}
                step={100}
                format={count}
                onChange={setVisitors}
              />
              <Slider
                label="Average value of a new customer"
                value={value}
                min={100}
                max={5000}
                step={50}
                format={dollars}
                onChange={setValue}
              />
            </div>
            <div className="flex flex-col rounded-lg bg-ink p-6 text-white sm:p-10">
              <p className="text-lg font-medium">Estimated extra revenue a month</p>
              <p className="mt-6 font-display text-[3.25rem] leading-none font-extrabold tracking-[-0.03em] tabular-nums sm:text-7xl lg:mt-auto">
                <RollingDollars value={result} />
                <output className="sr-only">{dollars(result)} extra a month</output>
              </p>
              <p className="mt-6 text-[0.8125rem] leading-relaxed text-white/75 tabular-nums lg:mb-auto">
                {count(visitors)} visitors × 2% enquiry rate × 38% lift × 25% close rate × {dollars(value)} per customer.
                An estimate, not a promise.
              </p>
              <Link
                href={`/book?visitors=${visitors}&value=${value}`}
                className={`${btnWhite} mt-8 w-full sm:w-auto sm:self-start`}
              >
                Bring this to a call
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
