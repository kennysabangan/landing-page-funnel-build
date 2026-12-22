"use client";

import { useRouter } from "next/navigation";
import { useId, useRef, useState, type FormEvent, type HTMLInputTypeAttribute } from "react";
import {
  EVENT,
  formatFullDay,
  formatRange,
  saveBooking,
  validateDetails,
  zoneLabel,
  type DetailErrors,
  type Details,
} from "@/lib/booking";
import { btnPrimary } from "../ui";

const ORDER: (keyof Details)[] = ["name", "email", "guests", "website", "notes"];
const input =
  "mt-2 block w-full rounded-lg border bg-white px-3.5 text-base text-ink transition-colors duration-150 focus:border-blue focus:ring-1 focus:ring-blue focus:outline-none";

export function DetailsForm({ at, zone, notes }: { at: number; zone: string; notes: string }) {
  const router = useRouter();
  const uid = useId();
  const form = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Details>({ name: "", email: "", website: "", guests: "", notes });
  const [errors, setErrors] = useState<DetailErrors>({});
  const [withGuests, setWithGuests] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "failed">("idle");

  const set = (key: keyof Details, value: string) => {
    const next = { ...values, [key]: value };
    setValues(next);
    // Once a field has an error, clear it as soon as the value is fixed.
    if (errors[key]) setErrors({ ...errors, [key]: validateDetails(next)[key] });
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    const found = validateDetails(values);
    setErrors(found);
    const firstBad = ORDER.find((k) => found[k]);
    if (firstBad) {
      form.current?.querySelector<HTMLElement>(`[name="${firstBad}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          event: EVENT.title,
          startsAt: new Date(at).toISOString(),
          when: `${formatRange(at, zone)}, ${formatFullDay(at, zone)}`,
          timeZone: zoneLabel(zone),
        }),
      });
      if (!res.ok) throw new Error();
      saveBooking({ at, zone, name: values.name.trim() });
      setStatus("idle");
      router.push("/thank-you");
    } catch {
      setStatus("failed");
    }
  }

  const field = (key: keyof Details, label: string, type: HTMLInputTypeAttribute, autoComplete: string, required = false) => (
    <div>
      <label htmlFor={`${uid}${key}`} className="font-semibold text-ink">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      <input
        id={`${uid}${key}`}
        name={key}
        type={type}
        inputMode={key === "website" ? "url" : undefined}
        autoComplete={autoComplete}
        required={required}
        aria-invalid={!!errors[key]}
        aria-describedby={errors[key] ? `${uid}${key}-error` : undefined}
        value={values[key]}
        onChange={(e) => set(key, e.target.value)}
        className={`${input} h-12 ${errors[key] ? "border-error" : "border-line"}`}
      />
      {errors[key] && (
        <p id={`${uid}${key}-error`} className="mt-1.5 text-sm text-error">
          {errors[key]}
        </p>
      )}
    </div>
  );

  return (
    <form ref={form} onSubmit={submit} noValidate className="mt-6 max-w-[460px] space-y-5 text-[0.9375rem]">
      {field("name", "Name", "text", "name", true)}
      {field("email", "Email", "email", "email", true)}
      {withGuests ? (
        field("guests", "Guest emails", "text", "off")
      ) : (
        <button
          type="button"
          onClick={() => setWithGuests(true)}
          className="min-h-11 rounded-lg border border-blue px-4 font-semibold text-blue transition duration-150 hover:bg-blue-tint active:scale-[0.98]"
        >
          Add Guests
        </button>
      )}
      {field("website", "Business website", "text", "url")}
      <div>
        <label htmlFor={`${uid}notes`} className="block font-semibold text-ink">
          Please share anything that will help prepare for our meeting.
        </label>
        <textarea
          id={`${uid}notes`}
          name="notes"
          rows={3}
          value={values.notes}
          onChange={(e) => set("notes", e.target.value)}
          className={`${input} border-line py-3`}
        />
      </div>
      <div>
        <button type="submit" disabled={status === "sending"} className={`${btnPrimary} w-full sm:w-auto`}>
          {status === "sending" ? "Scheduling…" : "Schedule Event"}
        </button>
        <p role="alert" className="text-sm text-error">
          {status === "failed" && <span className="mt-3 block">That did not go through. Your details are still here, so please try again.</span>}
        </p>
      </div>
    </form>
  );
}
