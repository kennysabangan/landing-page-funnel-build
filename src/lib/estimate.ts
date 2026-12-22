// The one-sentence model shown under the result. Assumptions, not measured results.
export const RATES = { enquiry: 0.02, lift: 0.38, close: 0.25 };

export const monthlyLift = (visitors: number, value: number) =>
  Math.round(visitors * RATES.enquiry * RATES.lift * RATES.close * value);
