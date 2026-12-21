// Funnel options, validation and the sample calendar. No real availability is used.

export const GOALS = [
  { value: "calls", label: "Book more calls", hint: "Turn visits into meetings" },
  { value: "quotes", label: "Get better quote requests", hint: "Filter out poor fits early" },
  { value: "launch", label: "Launch a new offer", hint: "One page, one clear action" },
  { value: "admin", label: "Cut manual follow-up", hint: "Automate replies and reminders" },
] as const;

export const TEAM_SIZES = [
  { value: "solo", label: "Just me" },
  { value: "small", label: "2–10" },
  { value: "mid", label: "11–50" },
  { value: "large", label: "51+" },
] as const;

export type Goal = (typeof GOALS)[number]["value"];
export type TeamSize = (typeof TEAM_SIZES)[number]["value"];

export type Contact = { name: string; email: string; company: string; phone: string };
export type ContactErrors = Partial<Record<keyof Contact, string>>;

export function validateContact(c: Contact): ContactErrors {
  const e: ContactErrors = {};
  if (c.name.trim().length < 2) e.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c.email.trim()))
    e.email = "Use the format name@company.com.";
  if (c.company.trim().length < 2) e.company = "Enter your business name.";
  const digits = c.phone.replace(/\D/g, "").length;
  if (c.phone.trim() && (digits < 7 || digits > 15))
    e.phone = "Check the number or leave blank.";
  return e;
}

// ---- Sample calendar (visitor's local time; call in the browser only) ------

export const CALL_MINUTES = 30;
const SLOT_TIMES = ["09:00", "09:45", "10:30", "11:15", "13:00", "13:45", "14:30", "15:15", "16:00"];
const WINDOW_DAYS = 45;
const HOLIDAYS = new Set(["12-25", "01-01"]);

const pad = (n: number) => String(n).padStart(2, "0");

export const toIso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export function fromIso(iso: string, time = "00:00") {
  const [y, m, d] = iso.split("-").map(Number);
  const [h, min] = time.split(":").map(Number);
  return new Date(y, m - 1, d, h, min);
}

/** Deterministic "taken" slots so the calendar looks lived-in. */
function isTaken(iso: string, time: string) {
  let h = 2166136261; // FNV-1a, with a final mix so neighbouring dates and times differ
  for (const ch of iso + time) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  h = Math.imul(h ^ (h >>> 15), 2246822507);
  return ((h ^ (h >>> 13)) >>> 0) % 5 < 2;
}

export type Slot = { time: string; taken: boolean };

export function slotsFor(iso: string): Slot[] {
  return SLOT_TIMES.map((time) => ({ time, taken: isTaken(iso, time) }));
}

/** Weekdays with at least one open slot, from tomorrow. */
export function openDays(now: Date): string[] {
  const days: string[] = [];
  for (let i = 1; i <= WINDOW_DAYS; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    const iso = toIso(d);
    if (d.getDay() === 0 || d.getDay() === 6 || HOLIDAYS.has(iso.slice(5))) continue;
    if (slotsFor(iso).some((s) => !s.taken)) days.push(iso);
  }
  return days;
}

/** Cells for a Sunday-first month grid; null pads the first week. */
export function monthGrid(year: number, month: number): (string | null)[] {
  const lead = new Date(year, month, 1).getDay();
  const count = new Date(year, month + 1, 0).getDate();
  return [
    ...Array<null>(lead).fill(null),
    ...Array.from({ length: count }, (_, i) => toIso(new Date(year, month, i + 1))),
  ];
}

export function formatTime(time: string) {
  const [h, m] = time.split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${pad(m)}\u00a0${h >= 12 ? "PM" : "AM"}`;
}

export const formatDay = (iso: string, opts?: Intl.DateTimeFormatOptions) =>
  fromIso(iso).toLocaleDateString("en-US", opts ?? { weekday: "long", month: "long", day: "numeric" });

export const timeZoneLabel = () =>
  Intl.DateTimeFormat().resolvedOptions().timeZone.replace(/_/g, " ");

// ---- Calendar export --------------------------------------------------------

const EVENT_TITLE = "Funnel review with Daniel Reyes, Alderway";
const EVENT_DETAILS = "30-minute video call. Sample booking from a portfolio demo by Kenneth Sabangan.";

function eventRange(iso: string, time: string) {
  const start = fromIso(iso, time);
  const end = new Date(start.getTime() + CALL_MINUTES * 60_000);
  const stamp = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
  return { start: stamp(start), end: stamp(end), now: stamp(new Date()) };
}

export function buildIcs(iso: string, time: string) {
  const { start, end, now } = eventRange(iso, time);
  const text = (s: string) => s.replace(/([,;\\])/g, "\\$1");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Alderway demo//Booking//EN",
    "BEGIN:VEVENT",
    `UID:${start}-funnel-review@kenneth-funnel-demo.vercel.app`,
    `DTSTAMP:${now}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${text(EVENT_TITLE)}`,
    // RFC 5545 caps lines at 75 octets, so the description is folded.
    `DESCRIPTION:${text(EVENT_DETAILS)}`.replace(/(.{70})(?=.)/g, "$1\r\n "),
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}

export function googleCalendarUrl(iso: string, time: string) {
  const { start, end } = eventRange(iso, time);
  return `https://calendar.google.com/calendar/render?${new URLSearchParams({
    action: "TEMPLATE",
    text: EVENT_TITLE,
    dates: `${start}/${end}`,
    details: EVENT_DETAILS,
  })}`;
}
