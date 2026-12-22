import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "../ui";

export function Shell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-dvh bg-surface px-4 pt-3 pb-12 sm:px-8">
      <div className="mx-auto max-w-[1060px]">
        <Link
          href="/"
          className="-ml-1 mb-2 inline-flex min-h-11 items-center gap-1 pr-2 text-sm font-semibold text-blue hover:text-blue-dark"
        >
          <Icon name="left" className="size-4" />
          Back
        </Link>
        {children}
      </div>
    </main>
  );
}
