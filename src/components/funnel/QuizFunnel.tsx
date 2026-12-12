"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  QUIZ_STEPS,
  estimateSavings,
  formatPhone,
  loadLead,
  saveLead,
  validateContact,
  type Answers,
  type Contact,
  type ContactErrors,
} from "@/lib/funnel";
import { Arrow, Check } from "../ui";
import { Card, Progress, Stages, postLead } from "./shared";

const TOTAL = QUIZ_STEPS.length + 1; // questions + contact details

export function QuizFunnel() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [contact, setContact] = useState<Contact>({ firstName: "", email: "", phone: "", zip: "" });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Contact, boolean>>>({});
  const [submitting, setSubmitting] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  // Restore progress if the visitor comes back in the same tab.
  useEffect(() => {
    const saved = loadLead();
    if (saved) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time restore from sessionStorage
      setAnswers(saved.answers);
      setContact(saved.contact);
    }
  }, []);

  // Move focus to the new question for keyboard and screen reader users.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  const isContact = step === QUIZ_STEPS.length;
  const q = QUIZ_STEPS[step];

  function choose(value: string, advance: boolean) {
    const next = { ...answers, [q.id]: value };
    setAnswers(next);
    if (advance && !(q.id === "ownership" && value === "rent")) {
      const target = Math.min(step + 1, QUIZ_STEPS.length);
      window.setTimeout(() => setStep(target), 220);
    }
  }

  function update(field: keyof Contact, value: string) {
    const v = field === "phone" ? formatPhone(value) : field === "zip" ? value.replace(/\D/g, "").slice(0, 5) : value;
    const next = { ...contact, [field]: v };
    setContact(next);
    if (touched[field]) setErrors(validateContact(next));
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validateContact(contact);
    setErrors(errs);
    setTouched({ firstName: true, email: true, phone: true, zip: true });
    const firstBad = (Object.keys(errs) as (keyof Contact)[])[0];
    if (firstBad) {
      document.getElementById(`f-${firstBad}`)?.focus();
      return;
    }
    setSubmitting(true);
    const lead = { answers, contact: { ...contact, firstName: contact.firstName.trim(), email: contact.email.trim() } };
    saveLead(lead);
    postLead({ stage: "qualified", ...lead });
    router.push("/book");
  }

  const est = estimateSavings(answers);

  return (
    <div className="mx-auto max-w-2xl px-5 py-10 sm:py-16">
      <Stages current={0} />
      <Card>
        <Progress step={step + 1} total={TOTAL} />

        {!isContact ? (
          <fieldset className="mt-8" key={q.id}>
            <legend className="contents">
              <h1
                ref={headingRef}
                tabIndex={-1}
                className="animate-rise font-display text-[1.75rem] leading-tight font-semibold tracking-tight text-ink outline-none sm:text-4xl"
              >
                {q.question}
              </h1>
            </legend>
            <p className="mt-3 text-ink-soft">{q.helper}</p>
            <div className="mt-7 grid gap-3">
              {q.options.map((o) => {
                const selected = answers[q.id] === o.value;
                return (
                  <label
                    key={o.value}
                    className={`group flex min-h-14 cursor-pointer items-center gap-4 rounded-2xl border-2 px-5 py-3.5 text-[17px] font-medium transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-sun-500/40 ${
                      selected ? "border-brand bg-sun-50 text-ink" : "border-line bg-white text-ink hover:border-ink/30"
                    }`}
                    onClick={(e) => {
                      // Auto-advance on pointer clicks only; keyboard users use Continue.
                      if (e.detail > 0 && (e.target as HTMLElement).tagName !== "INPUT") choose(o.value, true);
                    }}
                  >
                    <input
                      type="radio"
                      name={q.id}
                      value={o.value}
                      checked={selected}
                      onChange={() => choose(o.value, false)}
                      className="peer sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`grid size-6 shrink-0 place-items-center rounded-full border-2 ${
                        selected ? "border-brand bg-brand text-white" : "border-ink/25"
                      }`}
                    >
                      {selected && <Check className="size-4 text-white" />}
                    </span>
                    <span className="min-w-0">{o.label}</span>
                  </label>
                );
              })}
            </div>

            {q.id === "ownership" && answers.ownership === "rent" && (
              <p role="status" className="mt-5 rounded-2xl bg-sand px-5 py-4 text-[15px] leading-relaxed text-ink">
                Solar needs the property owner’s approval. If your landlord might be interested, continue and we’ll
                send them a free estimate. Otherwise, thanks for checking!
              </p>
            )}

            <div className="mt-8 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                disabled={step === 0}
                className="min-h-12 rounded-full px-4 font-semibold text-ink-soft transition hover:text-ink disabled:invisible"
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={() => setStep((s) => s + 1)}
                disabled={!answers[q.id]}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 font-semibold text-white transition hover:bg-ink/90 disabled:cursor-not-allowed disabled:bg-ink/25"
              >
                Continue <Arrow />
              </button>
            </div>
          </fieldset>
        ) : (
          <form className="mt-8" onSubmit={onSubmit} noValidate>
            <h1
              ref={headingRef}
              tabIndex={-1}
              className="animate-rise font-display text-[1.75rem] leading-tight font-semibold tracking-tight text-ink outline-none sm:text-4xl"
            >
              Good news: your home looks like a great fit.
            </h1>

            <div className="mt-6 grid grid-cols-3 gap-2 rounded-2xl bg-sun-50 p-4 text-center ring-1 ring-sun-100 sm:gap-4 sm:p-5">
              <div className="min-w-0">
                <p className="font-display text-xl font-semibold text-ink sm:text-3xl">${est.yearly.toLocaleString("en-US")}</p>
                <p className="mt-1 text-xs leading-tight text-ink-soft sm:text-sm">saved per year</p>
              </div>
              <div className="min-w-0 border-x border-sun-100">
                <p className="font-display text-xl font-semibold text-ink sm:text-3xl">{est.systemKw} kW</p>
                <p className="mt-1 text-xs leading-tight text-ink-soft sm:text-sm">system size</p>
              </div>
              <div className="min-w-0">
                <p className="font-display text-xl font-semibold text-ink sm:text-3xl">${Math.round(est.twentyFive / 1000)}k</p>
                <p className="mt-1 text-xs leading-tight text-ink-soft sm:text-sm">over 25 years</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-ink-soft">
              Where should we send your full savings report? Next, you’ll pick a time for a free 20-minute design call.
            </p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field
                id="firstName"
                label="First name"
                autoComplete="given-name"
                value={contact.firstName}
                error={touched.firstName ? errors.firstName : undefined}
                onChange={(v) => update("firstName", v)}
                onBlur={() => {
                  setTouched((t) => ({ ...t, firstName: true }));
                  setErrors(validateContact(contact));
                }}
              />
              <Field
                id="zip"
                label="ZIP code"
                autoComplete="postal-code"
                inputMode="numeric"
                value={contact.zip}
                error={touched.zip ? errors.zip : undefined}
                onChange={(v) => update("zip", v)}
                onBlur={() => {
                  setTouched((t) => ({ ...t, zip: true }));
                  setErrors(validateContact(contact));
                }}
              />
              <Field
                id="email"
                label="Email"
                type="email"
                autoComplete="email"
                inputMode="email"
                value={contact.email}
                error={touched.email ? errors.email : undefined}
                onChange={(v) => update("email", v)}
                onBlur={() => {
                  setTouched((t) => ({ ...t, email: true }));
                  setErrors(validateContact(contact));
                }}
              />
              <Field
                id="phone"
                label="Mobile phone"
                type="tel"
                autoComplete="tel-national"
                inputMode="tel"
                placeholder="(916) 555-0100"
                value={contact.phone}
                error={touched.phone ? errors.phone : undefined}
                onChange={(v) => update("phone", v)}
                onBlur={() => {
                  setTouched((t) => ({ ...t, phone: true }));
                  setErrors(validateContact(contact));
                }}
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-8 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-brand px-6 text-lg font-semibold text-white shadow-[0_8px_24px_-8px_rgb(194_65_12/0.6)] transition hover:bg-brand-dark disabled:opacity-70"
            >
              {submitting ? "Saving…" : "See available times"} <Arrow />
            </button>
            <p className="mt-4 text-center text-xs leading-relaxed text-ink-soft">
              Demo form: nothing is sold or shared. By continuing you agree to be contacted about your estimate.
            </p>
            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={() => setStep(QUIZ_STEPS.length - 1)}
                className="min-h-11 px-3 text-sm font-semibold text-ink-soft hover:text-ink"
              >
                ← Back
              </button>
            </div>
          </form>
        )}
      </Card>

      <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-ink-soft">
        {["Takes 60 seconds", "No obligation", "4.9★ from 1,287 homeowners"].map((t) => (
          <li key={t} className="flex items-center gap-1.5">
            <Check className="size-4 text-leaf" /> {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Field({
  id,
  label,
  value,
  error,
  onChange,
  onBlur,
  type = "text",
  ...rest
}: {
  id: keyof Contact;
  label: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  type?: string;
  autoComplete?: string;
  inputMode?: "text" | "email" | "tel" | "numeric";
  placeholder?: string;
}) {
  const errId = `f-${id}-error`;
  return (
    <div className="min-w-0">
      <label htmlFor={`f-${id}`} className="block text-sm font-semibold text-ink">
        {label}
      </label>
      <input
        id={`f-${id}`}
        name={id}
        type={type}
        value={value}
        required
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : undefined}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        className={`mt-1.5 block min-h-12 w-full rounded-xl border bg-white px-4 text-base text-ink placeholder:text-ink-soft/60 focus:outline-none focus:ring-4 ${
          error ? "border-red-600 focus:ring-red-600/20" : "border-ink/20 focus:border-brand focus:ring-sun-500/25"
        }`}
        {...rest}
      />
      {error && (
        <p id={errId} className="mt-1.5 text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
