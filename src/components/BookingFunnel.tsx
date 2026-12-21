"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useFunnel, type Estimate } from "./FunnelContext";
import { Arrow, Check, Chevron, btnPrimary, btnSecondary } from "./ui";
import { usd } from "@/lib/calculator";
import {
  CALL_MINUTES,
  GOALS,
  TEAM_SIZES,
  buildIcs,
  formatDay,
  formatTime,
  fromIso,
  googleCalendarUrl,
  monthGrid,
  openDays,
  slotsFor,
  timeZoneLabel,
  validateContact,
  type Contact,
  type Goal,
  type TeamSize,
} from "@/lib/booking";

import daniel from "../../public/images/host-daniel.jpg";

const STEPS = ["Your business", "Pick a time", "Your details"];
const EMPTY_CONTACT: Contact = { name: "", email: "", company: "", phone: "" };

type Slot = { iso: string; time: string };

export function BookingFunnel() {
  const { pkg, setPkg, estimate, setEstimate } = useFunnel();
  const [step, setStep] = useState(0); // 0–2 are the form, 3 is the confirmation
  const [goal, setGoal] = useState<Goal | null>(null);
  const [team, setTeam] = useState<TeamSize | null>(null);
  const [slot, setSlot] = useState<Slot | null>(null);
  const [contact, setContact] = useState<Contact>(EMPTY_CONTACT);
  const cardRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  // On every step change, move focus to the new heading and bring the card into view.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus({ preventScroll: true });
    const top = cardRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 64 || top > window.innerHeight / 2) cardRef.current?.scrollIntoView({ block: "start" });
  }, [step]);

  function startOver() {
    setGoal(null);
    setTeam(null);
    setSlot(null);
    setContact(EMPTY_CONTACT);
    setPkg(null);
    setEstimate(null);
    setStep(0);
  }

  const attached = { pkg, estimate };

  return (
    <div
      ref={cardRef}
      data-testid="funnel"
      className="min-w-0 self-start scroll-mt-24 rounded-2xl border border-line bg-white shadow-[0_24px_60px_-32px_rgb(23_45_160/0.35)]"
    >
      {step < 3 && <Progress step={step} onSelect={setStep} />}
      <div key={step} className="step-in p-5 sm:p-8">
        {step === 0 && (
          <BusinessStep
            headingRef={headingRef}
            goal={goal}
            team={team}
            onGoal={setGoal}
            onTeam={setTeam}
            onNext={() => setStep(1)}
          />
        )}
        {step === 1 && (
          <TimeStep
            headingRef={headingRef}
            slot={slot}
            onSlot={setSlot}
            onBack={() => setStep(0)}
            onNext={() => setStep(2)}
          />
        )}
        {step === 2 && slot && goal && team && (
          <DetailsStep
            headingRef={headingRef}
            slot={slot}
            contact={contact}
            payload={{ goal, team, ...attached }}
            onContact={setContact}
            onBack={() => setStep(1)}
            onDone={() => setStep(3)}
          />
        )}
        {step === 3 && slot && goal && team && (
          <Confirmation
            headingRef={headingRef}
            slot={slot}
            contact={contact}
            goal={goal}
            team={team}
            {...attached}
            onChangeTime={() => setStep(1)}
            onStartOver={startOver}
          />
        )}
      </div>
      {step < 3 && (pkg || estimate) && (
        <div className="flex flex-wrap gap-2 border-t border-line px-5 py-4 sm:px-8">
          {pkg && <Attachment onRemove={() => setPkg(null)} label={`Package: ${pkg}`} />}
          {estimate && <Attachment onRemove={() => setEstimate(null)} label={`Estimate: ${describeEstimate(estimate)}`} />}
        </div>
      )}
    </div>
  );
}

const describeEstimate = (e: Estimate) => `${usd(e.revenue)} and ${e.hoursSaved} h a month`;

function Attachment({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center rounded-lg bg-accent-wash pl-3 text-[15px] font-medium text-accent-dark">
      {label}
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${label}`}
        className="grid size-11 place-items-center rounded-lg transition-colors hover:text-ink"
      >
        <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="m5 5 10 10M15 5 5 15" strokeLinecap="round" />
        </svg>
      </button>
    </span>
  );
}

function Progress({ step, onSelect }: { step: number; onSelect: (step: number) => void }) {
  return (
    <ol aria-label="Booking progress" className="grid grid-cols-3 gap-2 px-5 pt-5 sm:gap-3 sm:px-8 sm:pt-7">
      {STEPS.map((label, i) => {
        const bar = `block h-1 rounded-full transition-colors duration-300 ${i <= step ? "bg-accent" : "bg-line"}`;
        const text = "mt-2.5 flex items-center gap-1.5 text-[13px] leading-tight font-semibold min-[380px]:text-sm sm:text-[15px]";
        return (
          <li key={label} aria-current={i === step ? "step" : undefined}>
            {i < step ? (
              <button type="button" onClick={() => onSelect(i)} className="flex min-h-11 w-full flex-col items-stretch justify-start text-left hover:text-accent">
                <span className={bar} />
                <span className={text}>
                  {label} <Check className="hidden size-4 text-accent sm:block" />
                  <span className="sr-only">, completed. Go back and edit.</span>
                </span>
              </button>
            ) : (
              <span className="block min-h-11">
                <span className={bar} />
                <span className={`${text} ${i === step ? "" : "text-ink-soft"}`}>{label}</span>
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

type HeadingRef = React.Ref<HTMLHeadingElement>;

function StepHeading({ ref, children }: { ref: HeadingRef; children: ReactNode }) {
  return (
    <h3 ref={ref} tabIndex={-1} className="font-display text-3xl leading-tight font-medium tracking-tight outline-none">
      {children}
    </h3>
  );
}

function ErrorText({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <p id={id} role="alert" className="mt-2 text-[15px] font-medium text-bad">
      {children}
    </p>
  );
}

function StepNav({ onBack, children }: { onBack?: () => void; children: ReactNode }) {
  return (
    <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
      {onBack ? (
        <button type="button" onClick={onBack} className={btnSecondary}>
          Back
        </button>
      ) : (
        <span />
      )}
      {children}
    </div>
  );
}

// ---- Step 1 -----------------------------------------------------------------

const optionBase =
  "cursor-pointer rounded-xl border bg-white transition-colors border-line-strong/50 hover:border-ink has-checked:border-accent has-checked:bg-accent-wash has-checked:ring-1 has-checked:ring-accent has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent";

function BusinessStep({
  headingRef,
  goal,
  team,
  onGoal,
  onTeam,
  onNext,
}: {
  headingRef: HeadingRef;
  goal: Goal | null;
  team: TeamSize | null;
  onGoal: (g: Goal) => void;
  onTeam: (t: TeamSize) => void;
  onNext: () => void;
}) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [tried, setTried] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (goal && team) return onNext();
    setTried(true);
    formRef.current?.querySelector<HTMLInputElement>(`input[name="${id}-${goal ? "team" : "goal"}"]`)?.focus();
  }

  return (
    <form ref={formRef} onSubmit={submit} noValidate>
      <StepHeading ref={headingRef}>Tell us about your business</StepHeading>
      <fieldset className="mt-6" aria-describedby={tried && !goal ? `${id}-goal-error` : undefined}>
        <legend className="mb-3 font-semibold">What should the new page do first?</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {GOALS.map((g) => (
            <label key={g.value} className={`${optionBase} block px-4 py-3.5`}>
              <input
                type="radio"
                name={`${id}-goal`}
                value={g.value}
                checked={goal === g.value}
                onChange={() => onGoal(g.value)}
                className="sr-only"
              />
              <span className="block font-semibold">{g.label}</span>
              <span className="mt-0.5 block text-[15px] text-ink-soft">{g.hint}</span>
            </label>
          ))}
        </div>
        {tried && !goal && <ErrorText id={`${id}-goal-error`}>Choose a goal to continue.</ErrorText>}
      </fieldset>
      <fieldset className="mt-7" aria-describedby={tried && !team ? `${id}-team-error` : undefined}>
        <legend className="mb-3 font-semibold">How many people are on your team?</legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {TEAM_SIZES.map((t) => (
            <label key={t.value} className={`${optionBase} flex min-h-12 items-center justify-center px-3 font-semibold`}>
              <input
                type="radio"
                name={`${id}-team`}
                value={t.value}
                checked={team === t.value}
                onChange={() => onTeam(t.value)}
                className="sr-only"
              />
              {t.label}
            </label>
          ))}
        </div>
        {tried && !team && <ErrorText id={`${id}-team-error`}>Choose a team size to continue.</ErrorText>}
      </fieldset>
      <StepNav>
        <button type="submit" className={btnPrimary}>
          Choose a time <Arrow />
        </button>
      </StepNav>
    </form>
  );
}

// ---- Step 2 -----------------------------------------------------------------

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const monthIndex = (iso: string) => {
  const d = fromIso(iso);
  return d.getFullYear() * 12 + d.getMonth();
};

function TimeStep({
  headingRef,
  slot,
  onSlot,
  onBack,
  onNext,
}: {
  headingRef: HeadingRef;
  slot: Slot | null;
  onSlot: (s: Slot | null) => void;
  onBack: () => void;
  onNext: () => void;
}) {
  // This step only ever renders after a click, so reading the clock is safe.
  const [days] = useState(() => openDays(new Date()));
  const [day, setDay] = useState(slot?.iso ?? days[0]);
  const [month, setMonth] = useState(() => monthIndex(day));
  const [tried, setTried] = useState(false);

  const first = monthIndex(days[0]);
  const last = monthIndex(days[days.length - 1]);
  const year = Math.floor(month / 12);
  const monthName = new Date(year, month % 12, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" });

  function submit(e: FormEvent) {
    e.preventDefault();
    if (slot) onNext();
    else setTried(true);
  }

  function chooseDay(iso: string) {
    setDay(iso);
    if (slot && slot.iso !== iso) onSlot(null);
  }

  return (
    <form onSubmit={submit} noValidate>
      <StepHeading ref={headingRef}>Pick a time that suits you</StepHeading>
      <p className="mt-2 text-[15px] text-ink-soft">
        {CALL_MINUTES}-minute video call. Times shown in {timeZoneLabel()}.
      </p>

      <div className="mt-6 grid gap-8 sm:grid-cols-[1.35fr_1fr]">
        <div>
          <div className="flex items-center justify-between">
            <p className="font-semibold" aria-live="polite">
              {monthName}
            </p>
            <div className="flex">
              <MonthButton label="Previous month" disabled={month <= first} onClick={() => setMonth(month - 1)} flip />
              <MonthButton label="Next month" disabled={month >= last} onClick={() => setMonth(month + 1)} />
            </div>
          </div>
          <div className="mt-2 grid grid-cols-7 gap-1 text-center">
            {WEEKDAYS.map((w) => (
              <abbr key={w} title={w} className="py-1 text-sm text-ink-soft no-underline">
                {w.slice(0, 2)}
              </abbr>
            ))}
            {monthGrid(year, month % 12).map((iso, i) => {
              if (!iso) return <span key={`pad-${i}`} />;
              const open = days.includes(iso);
              const selected = iso === day;
              return (
                <button
                  key={iso}
                  type="button"
                  disabled={!open}
                  aria-pressed={selected}
                  aria-label={`${formatDay(iso)}${open ? "" : ", unavailable"}`}
                  onClick={() => chooseDay(iso)}
                  className={`h-11 rounded-lg text-[15px] tabular-nums transition-colors ${
                    selected
                      ? "bg-accent font-semibold text-white"
                      : open
                        ? "bg-accent-wash font-semibold text-accent-dark hover:bg-accent/20"
                        : "text-ink-soft/60"
                  }`}
                >
                  {Number(iso.slice(8))}
                </button>
              );
            })}
          </div>
        </div>

        <fieldset className="min-w-0">
          <legend className="flex min-h-11 items-center font-semibold">
            {formatDay(day, { weekday: "long", month: "short", day: "numeric" })}
          </legend>
          <div className="mt-2 grid grid-cols-2 gap-2 min-[380px]:grid-cols-3 sm:grid-cols-2">
            {slotsFor(day).map(({ time, taken }) => {
              const selected = slot?.iso === day && slot.time === time;
              return (
                <button
                  key={time}
                  type="button"
                  disabled={taken}
                  aria-pressed={selected}
                  aria-label={taken ? `${formatTime(time)}, taken` : undefined}
                  onClick={() => onSlot({ iso: day, time })}
                  className={`h-11 rounded-lg border text-[15px] transition-colors ${
                    selected
                      ? "border-accent bg-accent font-semibold text-white"
                      : taken
                        ? "border-transparent text-ink-soft/70 line-through"
                        : "border-line-strong/50 font-semibold hover:border-accent hover:text-accent"
                  }`}
                >
                  {formatTime(time)}
                </button>
              );
            })}
          </div>
          {tried && !slot && <ErrorText>Choose a time to continue.</ErrorText>}
        </fieldset>
      </div>

      <StepNav onBack={onBack}>
        <button type="submit" className={btnPrimary}>
          {slot ? `Continue with ${formatDay(slot.iso, { weekday: "short" })} ${formatTime(slot.time)}` : "Continue"} <Arrow />
        </button>
      </StepNav>
    </form>
  );
}

function MonthButton({
  label,
  disabled,
  onClick,
  flip = false,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  flip?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid size-11 place-items-center rounded-lg transition-colors enabled:hover:bg-accent-wash disabled:text-ink-soft/40"
    >
      <Chevron className={`size-5 ${flip ? "rotate-180" : ""}`} />
    </button>
  );
}

// ---- Step 3 -----------------------------------------------------------------

const FIELDS: { key: keyof Contact; label: string; type: string; autoComplete: string; optional?: boolean }[] = [
  { key: "name", label: "Your name", type: "text", autoComplete: "name" },
  { key: "company", label: "Business name", type: "text", autoComplete: "organization" },
  { key: "email", label: "Work email", type: "email", autoComplete: "email" },
  { key: "phone", label: "Phone", type: "tel", autoComplete: "tel", optional: true },
];

function DetailsStep({
  headingRef,
  slot,
  contact,
  payload,
  onContact,
  onBack,
  onDone,
}: {
  headingRef: HeadingRef;
  slot: Slot;
  contact: Contact;
  payload: { goal: Goal; team: TeamSize; pkg: string | null; estimate: Estimate | null };
  onContact: (c: Contact) => void;
  onBack: () => void;
  onDone: () => void;
}) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [touched, setTouched] = useState<Partial<Record<keyof Contact, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "failed">("idle");
  const errors = validateContact(contact);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setTouched({ name: true, company: true, email: true, phone: true });
    const invalid = FIELDS.find((f) => errors[f.key]);
    if (invalid) {
      formRef.current?.querySelector<HTMLInputElement>(`[name="${invalid.key}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          contact,
          booking: { startsAt: fromIso(slot.iso, slot.time).toISOString(), timeZone: timeZoneLabel() },
        }),
      });
      if (!res.ok) throw new Error(`Lead endpoint returned ${res.status}`);
      onDone();
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form ref={formRef} onSubmit={submit} noValidate>
      <StepHeading ref={headingRef}>Where should we send the invite?</StepHeading>
      <p className="mt-2 text-ink-soft">
        {formatDay(slot.iso)} at {formatTime(slot.time)}, {CALL_MINUTES} minutes.
      </p>
      <div className="mt-6 grid gap-x-5 gap-y-1 sm:grid-cols-2">
        {FIELDS.map((f) => {
          const error = touched[f.key] ? errors[f.key] : undefined;
          return (
            <div key={f.key}>
              <label htmlFor={`${id}-${f.key}`} className="font-semibold">
                {f.label}
                {f.optional && <span className="font-normal text-ink-soft"> (optional)</span>}
              </label>
              <input
                id={`${id}-${f.key}`}
                name={f.key}
                type={f.type}
                autoComplete={f.autoComplete}
                required={!f.optional}
                value={contact[f.key]}
                aria-invalid={!!error}
                aria-describedby={error ? `${id}-${f.key}-error` : undefined}
                onChange={(e) => onContact({ ...contact, [f.key]: e.target.value })}
                onBlur={() => contact[f.key] && setTouched((t) => ({ ...t, [f.key]: true }))}
                className={`mt-2 h-12 w-full rounded-lg border bg-white px-3.5 text-base transition-colors focus:border-accent focus:outline-2 focus:outline-offset-0 focus:outline-accent/30 ${
                  error ? "border-bad" : "border-line-strong"
                }`}
              />
              {/* Reserved height: an error appearing on blur must not move the button being clicked. */}
              <div className="min-h-8">{error && <ErrorText id={`${id}-${f.key}-error`}>{error}</ErrorText>}</div>
            </div>
          );
        })}
      </div>
      <p className="mt-2 text-[15px] text-ink-soft">This is a demo, so no email is sent. Sample details are fine.</p>
      {status === "failed" && (
        <ErrorText>We couldn’t confirm the booking. Check your connection and press Confirm booking again.</ErrorText>
      )}
      <StepNav onBack={onBack}>
        <button type="submit" disabled={status === "sending"} className={btnPrimary}>
          {status === "sending" ? "Confirming…" : "Confirm booking"}
        </button>
      </StepNav>
    </form>
  );
}

// ---- Confirmation -------------------------------------------------------------

function Confirmation({
  headingRef,
  slot,
  contact,
  goal,
  team,
  pkg,
  estimate,
  onChangeTime,
  onStartOver,
}: {
  headingRef: HeadingRef;
  slot: Slot;
  contact: Contact;
  goal: Goal;
  team: TeamSize;
  pkg: string | null;
  estimate: Estimate | null;
  onChangeTime: () => void;
  onStartOver: () => void;
}) {
  const firstName = contact.name.trim().split(/\s+/)[0];
  const teamLabel = TEAM_SIZES.find((t) => t.value === team)!.label;
  const summary: [string, string][] = [
    ["Business", contact.company.trim()],
    ["Email", contact.email.trim()],
    ["Goal", GOALS.find((g) => g.value === goal)!.label],
    ["Team", team === "solo" ? teamLabel : `${teamLabel} people`],
  ];
  if (pkg) summary.push(["Package", pkg]);
  if (estimate) summary.push(["Estimate", describeEstimate(estimate)]);

  function downloadIcs() {
    const url = URL.createObjectURL(new Blob([buildIcs(slot.iso, slot.time)], { type: "text/calendar" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "funnel-review.ics";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <div data-testid="confirmation">
      <span className="grid size-12 place-items-center rounded-full bg-good text-white">
        <Check className="size-7" />
      </span>
      <div className="mt-5">
        <StepHeading ref={headingRef}>You’re booked, {firstName}</StepHeading>
      </div>
      <p className="mt-2 text-ink-soft">Add it to your calendar so the time stays yours.</p>

      <div className="mt-6 rounded-xl border border-line">
        <div className="flex items-center gap-5 p-5">
          <div className="w-20 shrink-0 overflow-hidden rounded-lg border border-line text-center" aria-hidden="true">
            <p className="bg-accent py-1 text-sm font-semibold text-white">{formatDay(slot.iso, { month: "short" })}</p>
            <p className="py-2 font-display text-4xl leading-none font-medium tabular-nums">{Number(slot.iso.slice(8))}</p>
          </div>
          <div className="min-w-0">
            <p className="text-lg leading-snug font-semibold">
              {formatDay(slot.iso)}, {formatTime(slot.time)}
            </p>
            <p className="mt-1 text-[15px] text-ink-soft">
              {CALL_MINUTES}-minute video call, {timeZoneLabel()} time
            </p>
            <p className="mt-3 flex items-center gap-2 text-[15px]">
              <Image src={daniel} alt="" sizes="28px" className="size-7 rounded-full object-cover" />
              With Daniel Reyes
            </p>
          </div>
        </div>
        <dl className="grid gap-x-8 gap-y-3 border-t border-line p-5 text-[15px] sm:grid-cols-2">
          {summary.map(([k, v]) => (
            <div key={k} className="flex gap-3 sm:block">
              <dt className="w-20 shrink-0 text-ink-soft">{k}</dt>
              <dd className="min-w-0 font-medium wrap-anywhere">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <button type="button" onClick={downloadIcs} className={btnPrimary}>
          Download calendar file
        </button>
        <a href={googleCalendarUrl(slot.iso, slot.time)} target="_blank" rel="noopener noreferrer" className={btnSecondary}>
          Add to Google Calendar
        </a>
      </div>
      <div className="mt-3 flex flex-wrap gap-x-6 text-[15px] font-semibold">
        <button type="button" onClick={onChangeTime} className="min-h-11 text-accent hover:text-accent-dark">
          Change time
        </button>
        <button type="button" onClick={onStartOver} className="min-h-11 text-ink-soft hover:text-ink">
          Start over
        </button>
      </div>
    </div>
  );
}
