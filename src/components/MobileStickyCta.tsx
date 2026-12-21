"use client";

import { useEffect, useState } from "react";
import { Arrow, btnPrimary } from "./ui";

/** Bottom CTA on small screens, hidden while the hero CTA or the funnel is on screen. */
export function MobileStickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setShow(visible.size === 0);
    });
    for (const id of ["hero-cta", "book", "footer"]) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div
      inert={!show}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-300 md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <a href="#book" className={`${btnPrimary} w-full`}>
        Book a free funnel review <Arrow />
      </a>
    </div>
  );
}
