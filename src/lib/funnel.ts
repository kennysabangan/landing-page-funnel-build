// Shared funnel data + helpers. Everything here is sample data for a
// fictional business (Lumenridge Solar) used as a portfolio demo.

export const BRAND = {
  name: "Lumenridge Solar",
  area: "Greater Sacramento",
  phone: "(916) 555-0142",
  phoneHref: "tel:+19165550142",
  email: "hello@scalesolving.com",
  rating: 4.9,
  reviewCount: 1287,
};

export type Choice = { value: string; label: string; hint?: string };

export type QuizStep = {
  id: "ownership" | "bill" | "goal";
  question: string;
  helper: string;
  options: Choice[];
};

export const QUIZ_STEPS: QuizStep[] = [
  {
    id: "ownership",
    question: "Do you own the home you'd put solar on?",
    helper: "Solar is installed on the roof, so we need the owner's sign-off.",
    options: [
      { value: "own", label: "Yes, I own it" },
      { value: "buying", label: "I'm closing on a home soon" },
      { value: "rent", label: "No, I rent" },
    ],
  },
  {
    id: "bill",
    question: "What's your average monthly electric bill?",
    helper: "A rough number is fine. This sizes your system and savings estimate.",
    options: [
      { value: "100", label: "Under $100" },
      { value: "175", label: "$100 – $250" },
      { value: "325", label: "$250 – $400" },
      { value: "475", label: "Over $400" },
    ],
  },
  {
    id: "goal",
    question: "What matters most to you?",
    helper: "We'll design around this first.",
    options: [
      { value: "savings", label: "Lowest possible bill" },
      { value: "backup", label: "Backup power in outages" },
      { value: "ev", label: "Charging an electric car" },
      { value: "value", label: "Raising my home's value" },
    ],
  },
];

export type Answers = Partial<Record<QuizStep["id"], string>>;

export type Contact = {
  firstName: string;
  email: string;
  phone: string;
  zip: string;
};

export type Lead = {
  answers: Answers;
  contact: Contact;
  booking?: { iso: string; label: string };
};

const KEY = "lumenridge-lead";

export function saveLead(lead: Lead) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(lead));
  } catch {
    /* storage can be unavailable (private mode); the flow still works */
  }
}

export function loadLead(): Lead | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Lead) : null;
  } catch {
    return null;
  }
}

/** Rough, transparent savings estimate used in the funnel. */
export function estimateSavings(answers: Answers) {
  const bill = Number(answers.bill ?? 175);
  const shade = 0.9; // assumes typical sun; refined with satellite imaging on the call
  const yearly = Math.round((bill * 12 * shade) / 10) * 10;
  const systemKw = Math.max(4, Math.round(((bill * 12) / 0.32 / 1450) * 2) / 2);
  return { yearly, twentyFive: Math.round((yearly * 25 * 1.35) / 1000) * 1000, systemKw };
}

// ---- Validation -----------------------------------------------------------

export type ContactErrors = Partial<Record<keyof Contact, string>>;

export function validateContact(c: Contact): ContactErrors {
  const e: ContactErrors = {};
  if (c.firstName.trim().length < 2) e.firstName = "Please enter your first name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c.email.trim()))
    e.email = "Enter a valid email, like name@example.com.";
  if (c.phone.replace(/\D/g, "").length !== 10)
    e.phone = "Enter a 10-digit US phone number.";
  if (!/^\d{5}$/.test(c.zip.trim())) e.zip = "Enter a 5-digit ZIP code.";
  return e;
}

export function formatPhone(input: string) {
  const d = input.replace(/\D/g, "").slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

// ---- Mock calendar --------------------------------------------------------

export const SLOT_TIMES = ["9:00", "10:30", "12:00", "13:30", "15:00", "16:30"];

export type Day = { iso: string; weekday: string; day: number; month: string };

/** Next `count` business days (Mon–Sat), starting tomorrow. Call client-side only. */
export function upcomingDays(now: Date, count = 10): Day[] {
  const days: Day[] = [];
  const d = new Date(now);
  d.setHours(0, 0, 0, 0);
  while (days.length < count) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() === 0) continue;
    days.push({
      iso: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`,
      weekday: d.toLocaleDateString("en-US", { weekday: "short" }),
      day: d.getDate(),
      month: d.toLocaleDateString("en-US", { month: "short" }),
    });
  }
  return days;
}

/** Deterministic "already booked" slots so the calendar looks realistic. */
export function isBooked(iso: string, time: string) {
  let h = 0;
  for (const ch of iso + time) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h % 3 === 0;
}

export function formatTime(t: string) {
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")}\u00a0${suffix}`;
}

export function formatDayLong(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

export function nextOpenSlot(now: Date) {
  for (const day of upcomingDays(now, 6)) {
    for (const t of SLOT_TIMES) {
      if (!isBooked(day.iso, t)) return `${day.weekday} ${formatTime(t)}`;
    }
  }
  return null;
}
