// The ROI model behind the calculator. Every assumption is also shown on the page.

export const CLOSE_RATE = 0.25;
export const HOURS_AUTOMATED = 0.65;
export const WEEKS_PER_MONTH = 52 / 12;
export const LIFT = { cautious: 0.2, typical: 0.38 } as const;

export type Scenario = keyof typeof LIFT;

export type CalcInput = {
  visitors: number;
  conversion: number; // percent
  value: number; // dollars per customer
  hours: number; // manual follow-up hours per week
  scenario: Scenario;
};

export type CalcResult = {
  leadsNow: number;
  leadsAfter: number;
  revenue: number;
  hoursSaved: number;
};

export function calculate({ visitors, conversion, value, hours, scenario }: CalcInput): CalcResult {
  const now = visitors * (conversion / 100);
  const leadsNow = Math.round(now);
  const leadsAfter = Math.round(now * (1 + LIFT[scenario]));
  return {
    leadsNow,
    leadsAfter,
    // Uses the rounded lead counts so the figures on screen add up.
    revenue: Math.round(((leadsAfter - leadsNow) * CLOSE_RATE * value) / 10) * 10,
    hoursSaved: Math.round(hours * WEEKS_PER_MONTH * HOURS_AUTOMATED),
  };
}

export const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
