import Link from "next/link";
import type { ReactNode } from "react";
import { container } from "../ui";

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-surface">
      <header className="border-b border-line bg-white">
        <div className={`${container} flex h-14 items-center justify-between sm:h-16`}>
          <Link href="/" className="inline-flex min-h-11 items-center text-xl font-semibold tracking-[-0.022em] text-ink">
            Alderway
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center text-sm font-medium text-body transition-colors duration-150 hover:text-blue"
          >
            Back to website
          </Link>
        </div>
      </header>
      <main className="flex-1 px-4 pt-4 pb-12 sm:px-8 sm:pt-10">{children}</main>
    </div>
  );
}

/** One short message with its next steps: missing page, load error, nothing booked yet. */
export function Notice({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[600px] rounded-lg border border-line bg-white px-5 py-10 text-center shadow-card sm:px-14 sm:py-14">
      <h1 className="text-2xl leading-tight font-semibold">{title}</h1>
      <p className="mx-auto mt-3 max-w-[44ch]">{text}</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">{children}</div>
    </div>
  );
}
