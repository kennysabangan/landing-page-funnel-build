import type { ReactNode } from "react";

const btn =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 py-3 text-center text-base font-semibold transition-colors duration-150";
export const btnPrimary = `${btn} bg-accent text-white hover:bg-accent-dark disabled:cursor-wait disabled:bg-accent/70`;
export const btnSecondary = `${btn} border border-line-strong/60 bg-white text-ink hover:border-ink`;

export const container = "mx-auto w-full max-w-6xl px-5 sm:px-8";
export const section = "py-20 sm:py-28";

export function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 10h11m-4-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Check({ className = "size-5 text-good" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="m5 10.5 3.2 3L15 6.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Chevron({ className = "size-5" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2">
      <path d="m7.5 5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Heading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="max-w-2xl">
      <h2 className="font-display text-4xl leading-[1.08] font-medium tracking-[-0.02em] sm:text-5xl">{title}</h2>
      {children && <p className="mt-4 text-lg leading-relaxed text-ink-soft">{children}</p>}
    </div>
  );
}
