"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Arrow } from "../ui";

/** Sticky bottom CTA on small screens, shown once the hero CTA scrolls away. */
export function MobileStickyCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const nearBottom = window.innerHeight + window.scrollY > document.body.scrollHeight - 160;
      setShow(window.scrollY > 560 && !nearBottom);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-12px_rgb(15_27_45/0.25)] backdrop-blur transition-transform duration-300 md:hidden ${
        show ? "visible translate-y-0" : "invisible translate-y-full"
      }`}
      aria-hidden={!show}
    >
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold leading-tight text-ink">Free battery upgrade</p>
          <p className="text-xs leading-tight text-ink-soft">$4,800 value · ends Jan 31</p>
        </div>
        <Link
          href="/get-started"
          tabIndex={show ? 0 : -1}
          className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-brand px-5 text-[15px] font-semibold text-white"
        >
          Check my home <Arrow />
        </Link>
      </div>
    </div>
  );
}
