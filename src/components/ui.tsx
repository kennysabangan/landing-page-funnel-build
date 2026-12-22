import type { ReactNode } from "react";

const btn =
  "inline-flex min-h-12 items-center justify-center rounded-lg px-6 text-center text-base font-semibold whitespace-nowrap transition duration-150 active:scale-[0.98]";
export const btnPrimary = `${btn} bg-blue text-white hover:bg-blue-dark disabled:bg-blue/60`;
export const btnOutline = `${btn} border border-line bg-white text-ink hover:border-blue hover:text-blue`;
export const btnWhite = `${btn} bg-white text-ink hover:bg-blue-tint`;

export const container = "mx-auto w-full max-w-[1200px] px-5 sm:px-8";
export const section = "py-20 lg:py-28";

const PATHS = {
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-14v5l3.2 2",
  video: "M3.5 7.5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-9Zm11 3 6-3.5v10l-6-3.5",
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3c2.6 2.4 3.9 5.400 3.900 9s-1.300 6.600-3.900 9c-2.600-2.400-3.900-5.400-3.900-9S9.400 5.400 12 3Z",
  calendar: "M4 7.500a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7.500ZM4 10.500h16M8 3.500v4M16 3.500v4",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7.500 8.500c.8-3.700 3.700-5.500 7.500-5.500s6.700 1.800 7.500 5.500",
  check: "m5 12.500 4.700 4.500L19 7.500",
  left: "m14.500 5-7 7 7 7",
  right: "m9.500 5 7 7-7 7",
  down: "m6 9.500 6 6 6-6",
  plus: "M12 5v14M5 12h14",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "m6 6 12 12M18 6 6 18",
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}

export function Heading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-16">
      <h2 className="text-[2rem] leading-[1.15] font-bold sm:text-[2.5rem]">{title}</h2>
      {children && <p className="max-w-[52ch] text-lg">{children}</p>}
    </div>
  );
}
