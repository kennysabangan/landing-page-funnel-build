"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo, btnPrimary } from "../ui";
import { BRAND } from "@/lib/funnel";

const NAV = [
  { href: "#how", label: "How it works" },
  { href: "#reviews", label: "Reviews" },
  { href: "#pricing", label: "Packages" },
  { href: "#faq", label: "FAQ" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-white/90 backdrop-blur-md transition-colors ${
        scrolled ? "border-line" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link href="/" aria-label="Lumenridge Solar home" className="shrink-0">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-[15px] font-medium text-ink-soft">
            {NAV.map((n) => (
              <li key={n.href}>
                <a className="transition hover:text-ink" href={n.href}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-4">
          <a href={BRAND.phoneHref} className="hidden text-[15px] font-semibold text-ink md:inline">
            {BRAND.phone}
          </a>
          <Link href="/get-started" className={`${btnPrimary} whitespace-nowrap !min-h-10 !px-4 !py-2 !text-sm sm:!px-5`}>
            <span className="sm:hidden">Free quote</span>
            <span className="hidden sm:inline">Get my free quote</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
