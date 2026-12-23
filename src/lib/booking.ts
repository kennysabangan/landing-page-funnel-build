// Sample availability, time zone handling, validation and calendar export.
// No real calendar is connected. Slot times are UTC timestamps in milliseconds.

export const EVENT = { title: "Free website review", host: "Maya Chen, Alderway", minutes: 30, place: "Google Meet" };

const SLOT_TIMES = ["09:00", "09:30", "10:30", "13:00", "14:30", "16:00"];
const DAYS_AHEAD = 75;
const HOLIDAYS = new Set(["12-25", "01-01"]);
const MINUTE = 60_000;

// ---- Time zones ------------------------------------------------------------

const ZONES: [id: string, label: string][] = [
  ["Pacific/Honolulu", "Hawaii Time"],
  ["America/Anchorage", "Alaska Time"],
  ["America/Los_Angeles", "Pacific Time, US & Canada"],
  ["America/Denver", "Mountain Time, US & Canada"],
  ["America/Chicago", "Central Time, US & Canada"],
  ["America/New_York", "Eastern Time, US & Canada"],
  ["America/Sao_Paulo", "Brasilia Time"],
  ["Europe/London", "UK, Ireland, Lisbon Time"],
  ["Europe/Paris", "Central European Time"],
  ["Europe/Athens", "Eastern European Time"],
  ["Asia/Dubai", "Dubai Time"],
  ["Asia/Kolkata", "India, Sri Lanka Time"],
  ["Asia/Bangkok", "Bangkok, Jakarta Time"],
  ["Asia/Singapore", "Manila, Singapore Time"],
  ["Asia/Tokyo", "Tokyo, Seoul Time"],
  ["Australia/Sydney", "Sydney, Melbourne Time"],
  ["Pacific/Auckland", "Auckland Time"],
];

const ALIASES: Record<string, string> = {
  "Asia/Manila": "Asia/Singapore",
  "Asia/Hong_Kong": "Asia/Singapore",
  "Asia/Kuala_Lumpur": "Asia/Singapore",
  "Asia/Jakarta": "Asia/Bangkok",
  "Asia/Ho_Chi_Minh": "Asia/Bangkok",
  "Asia/Saigon": "Asia/Bangkok",
  "Asia/Calcutta": "Asia/Kolkata",
  "Asia/Colombo": "Asia/Kolkata",
  "Asia/Seoul": "Asia/Tokyo",
  "Europe/Dublin": "Europe/London",
  "Europe/Lisbon": "Europe/London",
  "Europe/Berlin": "Europe/Paris",
  "Europe/Madrid": "Europe/Paris",
  "Europe/Rome": "Europe/Paris",
  "Europe/Amsterdam": "Europe/Paris",
  "Australia/Melbourne": "Australia/Sydney",
  "America/Detroit": "America/New_York",
  "America/Toronto": "America/New_York",
  "America/Vancouver": "America/Los_Angeles",
};

/** The visitor's own zone. Browser only. */
export function detectZone() {
  const id = Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Singapore";
  return ALIASES[id] ?? id;
}

export const zoneLabel = (id: string) =>
  ZONES.find(([z]) => z === id)?.[1] ?? `${id.split("/").pop()!.replace(/_/g, " ")} Time`;

export function zoneOptions(own: string) {
  const list = ZONES.some(([z]) => z === own) ? ZONES : [[own, zoneLabel(own)] as [string, string], ...ZONES];
  return list.map(([id, label]) => ({ id, label }));
}

const formatters = new Map<string, Intl.DateTimeFormat>();
function parts(at: number, zone: string) {
  let f = formatters.get(zone);
  if (!f) {
    f = new Intl.DateTimeFormat("en-US", {
      timeZone: zone,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
    formatters.set(zone, f);
  }
  const p = Object.fromEntries(f.formatToParts(at).map((x) => [x.type, x.value]));
  return { iso: `${p.year}-${p.month}-${p.day}`, hour: Number(p.hour), minute: Number(p.minute) };
}

/** UTC timestamp for a wall-clock time in a zone. */
export function toTimestamp(iso: string, time: string, zone: string) {
  const wall = Date.parse(`${iso}T${time}:00Z`);
  const offset = (at: number) => {
    const p = parts(at, zone);
    return Date.parse(`${p.iso}T00:00:00Z`) + (p.hour * 60 + p.minute) * MINUTE - at;
  };
  // The second pass settles dates next to a daylight-saving change.
  return wall - offset(wall - offset(wall));
}

// ---- Calendar days: plain "YYYY-MM-DD" strings, read as UTC so they never shift --

export const dayOf = (at: number, zone: string) => parts(at, zone).iso;
const asUtc = (iso: string) => new Date(`${iso}T00:00:00Z`);
const isWeekend = (iso: string) => [0, 6].includes(asUtc(iso).getUTCDay());

export function addDays(iso: string, n: number) {
  const d = asUtc(iso);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/** Months are "YYYY-MM". */
export function addMonths(month: string, n: number) {
  const d = asUtc(`${month}-01`);
  d.setUTCMonth(d.getUTCMonth() + n);
  return d.toISOString().slice(0, 7);
}

/** Cells for a Sunday-first month grid; null pads the first week. */
export function monthGrid(month: string): (string | null)[] {
  const first = asUtc(`${month}-01`);
  const count = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  return [
    ...Array<null>(first.getUTCDay()).fill(null),
    ...Array.from({ length: count }, (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`),
  ];
}

/**
 * Open times grouped by day, as seen from `zone`. Hours are set in `home`, the
 * visitor's own zone, so everyone first sees a normal working day; switching
 * zones then converts those same moments.
 */
export function openSlots(now: number, home: string, zone: string) {
  const days = new Map<string, number[]>();
  const today = dayOf(now, home);
  for (let i = 1; i <= DAYS_AHEAD; i++) {
    const iso = addDays(today, i);
    if (isWeekend(iso) || HOLIDAYS.has(iso.slice(5))) continue;
    for (const time of SLOT_TIMES) {
      const at = toTimestamp(iso, time, home);
      const day = dayOf(at, zone);
      if (!isWeekend(day)) days.set(day, [...(days.get(day) ?? []), at]);
    }
  }
  return days;
}

// ---- Labels ----------------------------------------------------------------

export function formatTime(at: number, zone: string) {
  const { hour, minute } = parts(at, zone);
  return `${((hour + 11) % 12) + 1}:${String(minute).padStart(2, "0")}${hour >= 12 ? "pm" : "am"}`;
}

export const formatDay = (iso: string, options?: Intl.DateTimeFormatOptions) =>
  asUtc(iso).toLocaleDateString("en-US", {
    timeZone: "UTC",
    ...(options ?? { weekday: "long", month: "long", day: "numeric" }),
  });

export const formatMonth = (month: string) => formatDay(`${month}-01`, { month: "long", year: "numeric" });

export const formatRange = (at: number, zone: string) =>
  `${formatTime(at, zone)} - ${formatTime(at + EVENT.minutes * MINUTE, zone)}`;

export const formatFullDay = (at: number, zone: string) =>
  formatDay(dayOf(at, zone), { weekday: "long", month: "long", day: "numeric", year: "numeric" });

// ---- Details form ----------------------------------------------------------

export type Details = { name: string; email: string; website: string; guests: string; notes: string };
export type DetailErrors = Partial<Record<keyof Details, string>>;

const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);
export const splitGuests = (s: string) => s.split(/[\s,;]+/).filter(Boolean);

export function validateDetails(d: Details): DetailErrors {
  const e: DetailErrors = {};
  if (!d.name.trim()) e.name = "Please enter your name.";
  if (!d.email.trim()) e.email = "Please enter your email.";
  else if (!isEmail(d.email.trim())) e.email = "Use the format name@company.com.";
  if (d.website.trim() && !/^(https?:\/\/)?[^\s/.]+(\.[^\s/.]+)+(\/\S*)?$/i.test(d.website.trim()))
    e.website = "Use the format yourbusiness.com.";
  if (!splitGuests(d.guests).every(isEmail)) e.guests = "Separate guest emails with commas.";
  return e;
}

// ---- The finished booking, kept in this browser tab only ---------------------

export type Booking = { at: number; zone: string; name: string };

const KEY = "alderway-booking";
let current: Booking | null | undefined;
const listeners = new Set<() => void>();

export function getBooking(): Booking | null {
  if (current === undefined) {
    current = null;
    try {
      const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null") as Booking | null;
      if (saved && Number.isFinite(saved.at) && typeof saved.zone === "string") current = saved;
    } catch {}
  }
  return current;
}

export function saveBooking(b: Booking) {
  current = b;
  try {
    sessionStorage.setItem(KEY, JSON.stringify(b));
  } catch {}
  listeners.forEach((fn) => fn());
}

export function onBooking(fn: () => void) {
  listeners.add(fn);
  return () => void listeners.delete(fn);
}

// ---- Calendar export --------------------------------------------------------

const SUMMARY = `${EVENT.title} with ${EVENT.host}`;
const DETAILS = "30-minute Google Meet call. Sample booking from a portfolio demo by Kenneth Sabangan.";
const stamp = (at: number) => new Date(at).toISOString().replace(/[-:]|\.\d{3}/g, "");

export function buildIcs(at: number) {
  const text = (s: string) => s.replace(/([,;\\])/g, "\\$1");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Alderway demo//Booking//EN",
    "BEGIN:VEVENT",
    `UID:${stamp(at)}-funnel-review@kenneth-funnel-demo.vercel.app`,
    `DTSTAMP:${stamp(Date.now())}`,
    `DTSTART:${stamp(at)}`,
    `DTEND:${stamp(at + EVENT.minutes * MINUTE)}`,
    `SUMMARY:${text(SUMMARY)}`,
    `LOCATION:${EVENT.place}`,
    // RFC 5545 caps lines at 75 octets, so the description is folded.
    `DESCRIPTION:${text(DETAILS)}`.replace(/(.{70})(?=.)/g, "$1\r\n "),
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}

export const googleCalendarUrl = (at: number) =>
  `https://calendar.google.com/calendar/render?${new URLSearchParams({
    action: "TEMPLATE",
    text: SUMMARY,
    dates: `${stamp(at)}/${stamp(at + EVENT.minutes * MINUTE)}`,
    details: DETAILS,
    location: EVENT.place,
  })}`;
