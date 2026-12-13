import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export const btnPrimary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-center text-base font-semibold text-white shadow-[0_8px_24px_-8px_rgb(194_65_12/0.6)] transition hover:bg-brand-dark active:scale-[0.98]";
export const btnSecondary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-ink/15 bg-white px-6 py-3 text-center text-base font-semibold text-ink transition hover:border-ink/40";

export function CtaLink({
  children,
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: "primary" | "secondary" }) {
  return (
    <Link className={`${variant === "primary" ? btnPrimary : btnSecondary} ${className}`} {...props}>
      {children}
    </Link>
  );
}

export function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 10h11m-4-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Check({ className = "size-5 text-leaf" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="m5 10.5 3.2 3L15 6.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Stars({ className = "size-4" }: { className?: string }) {
  return (
    <span className="inline-flex text-sun-500" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className={className} fill="currentColor">
          <path d="M10 1.8l2.5 5.2 5.7.8-4.1 4 1 5.7L10 14.8l-5.1 2.7 1-5.7-4.1-4 5.7-.8L10 1.8z" />
        </svg>
      ))}
    </span>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-display text-xl font-semibold tracking-tight text-ink ${className}`}>
      <span aria-hidden="true" className="relative inline-block size-7 rounded-full bg-gradient-to-br from-sun-500 to-brand">
        <span className="absolute inset-x-1 bottom-1.5 h-0.5 rounded bg-white/90" />
      </span>
      <span>
        Lumenridge <span className="font-normal text-ink-soft">Solar</span>
      </span>
    </span>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-brand">{children}</p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  center = true,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="font-display text-3xl leading-[1.1] font-semibold tracking-tight text-ink sm:text-[2.6rem]">
        {title}
      </h2>
      {intro && <p className="mt-4 text-lg leading-relaxed text-ink-soft">{intro}</p>}
    </div>
  );
}

export function DemoNotice() {
  return (
    <div className="bg-ink px-4 py-2 text-center text-[13px] leading-snug text-white/85">
      Portfolio demo by Kenneth Sabangan. Lumenridge Solar is a fictional business; reviews, prices and data are samples.
    </div>
  );
}

export function Footer({ className = "" }: { className?: string }) {
  return (
    <footer className={`mt-auto border-t border-line bg-paper ${className}`}>
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Logo />
          <p className="mt-2 max-w-sm text-sm text-ink-soft">
            Fictional solar installer created for a landing page and funnel demo. Not a real company.
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm text-ink-soft sm:items-end">
          <a className="hover:text-ink" href="mailto:hello@scalesolving.com">hello@scalesolving.com</a>
          <p>
            Built by{" "}
            <a
              href="https://github.com/kennysabangan"
              className="font-semibold text-ink underline decoration-sun-500 decoration-2 underline-offset-4 hover:text-brand"
            >
              Kenneth Sabangan
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
