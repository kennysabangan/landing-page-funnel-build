"use client";

import { useFunnel } from "./FunnelContext";
import { btnPrimary, btnSecondary } from "./ui";

/** Goes to the funnel with this package attached to the booking. */
export function PackageCta({ name, primary }: { name: string; primary: boolean }) {
  const { setPkg } = useFunnel();
  return (
    <a href="#book" onClick={() => setPkg(name)} className={`${primary ? btnPrimary : btnSecondary} w-full`}>
      Discuss the {name}
    </a>
  );
}
