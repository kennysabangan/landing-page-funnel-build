"use client";

import { MotionConfig, animate, inView } from "motion/react";
import { useLayoutEffect, useRef, type ReactNode } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

export function Motion({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/**
 * Fades content up the first time it scrolls into view. The server always sends it
 * visible; it is only hidden once scripts are running and it is still below the fold.
 */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const done = useRef(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (
      !el ||
      done.current ||
      el.getBoundingClientRect().top < window.innerHeight ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    el.style.opacity = "0";
    const stop = inView(
      el,
      () => {
        done.current = true;
        animate(
          el,
          { opacity: [0, 1], transform: ["translateY(20px)", "translateY(0px)"] },
          { duration: 0.5, ease: EASE, delay },
        ).then(() => {
          el.style.transform = "";
        });
      },
      { amount: 0.15 },
    );
    return () => {
      stop();
      el.style.opacity = "";
    };
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
