"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Arrow } from "../ui";

/** Floating offer pill on md+ screens after the hero. */
export function DesktopStickyCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const nearBottom = window.innerHeight + window.scrollY > document.body.scrollHeight - 220;
      setShow(window.scrollY > 700 && !nearBottom);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed right-6 bottom-6 z-40 hidden transition-all duration-300 md:block ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none invisible translate-y-4 opacity-0"
      }`}
      aria-hidden={!show}
    >
      <div className="flex items-center gap-4 rounded-full border border-line bg-white py-2 pr-2 pl-5 shadow-[0_18px_40px_-16px_rgb(15_27_45/0.35)]">
        <p className="text-sm text-ink">
          <strong className="font-semibold">Free $4,800 battery</strong>
          <span className="text-ink-soft"> · ends Jan 31</span>
        </p>
        <Link
          href="/get-started"
          tabIndex={show ? 0 : -1}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand px-5 text-sm font-semibold text-white hover:bg-brand-dark"
        >
          See my savings <Arrow />
        </Link>
      </div>
    </div>
  );
}
