"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useId, useLayoutEffect, useState } from "react";
import { EASE } from "./Motion";
import { Icon, btnPrimary, container } from "./ui";

const LINKS = [
  ["#how", "How it works"],
  ["#results", "Results"],
  ["#pricing", "Pricing"],
  ["#faq", "FAQ"],
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = matchMedia("(min-width: 1024px)");
    const onWide = () => setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  // Next.js keeps visited pages alive, so close the menu when this one is left.
  useLayoutEffect(() => () => setOpen(false), []);

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-white transition-colors duration-200 ${
        scrolled || open ? "border-line" : "border-transparent"
      }`}
    >
      <div className={`${container} flex h-[67px] items-center gap-3`}>
        <Link href="/" className="mr-auto font-display text-xl font-bold tracking-[-0.02em] text-ink lg:mr-0 lg:flex-1">
          Alderway
        </Link>
        <nav aria-label="Main" className="hidden gap-8 text-[0.9375rem] font-medium text-ink lg:flex">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} className="py-2 transition-colors duration-150 hover:text-blue">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2 lg:flex-1 lg:justify-end lg:gap-6">
          <a
            href="#estimate"
            className="hidden py-2 text-[0.9375rem] font-medium text-ink transition-colors duration-150 hover:text-blue lg:block"
          >
            See estimate
          </a>
          <Link href="/book" className={`${btnPrimary} min-h-11! px-5! text-[0.9375rem]!`}>
            Book<span className="hidden sm:inline">&nbsp;a free call</span>
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
            className="-mr-2.5 grid size-11 place-items-center rounded-lg text-ink lg:hidden"
          >
            <Icon name={open ? "close" : "menu"} className="size-6" />
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id={menuId}
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="absolute inset-x-0 top-full border-b border-line bg-white px-5 pt-2 pb-6 shadow-lift lg:hidden"
          >
            {[...LINKS, ["#estimate", "See estimate"]].map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="flex min-h-14 items-center border-b border-line text-lg font-medium text-ink"
              >
                {label}
              </a>
            ))}
            <Link href="/book" className={`${btnPrimary} mt-6 w-full`}>
              Book a free call
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
