"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export type Estimate = { revenue: number; hoursSaved: number };

type FunnelContextValue = {
  /** Package chosen in the pricing section, carried into the booking. */
  pkg: string | null;
  setPkg: (pkg: string | null) => void;
  /** Calculator result the visitor chose to bring to the call. */
  estimate: Estimate | null;
  setEstimate: (estimate: Estimate | null) => void;
};

const FunnelContext = createContext<FunnelContextValue | null>(null);

export function FunnelProvider({ children }: { children: ReactNode }) {
  const [pkg, setPkg] = useState<string | null>(null);
  const [estimate, setEstimate] = useState<Estimate | null>(null);
  const value = useMemo(() => ({ pkg, setPkg, estimate, setEstimate }), [pkg, estimate]);
  return <FunnelContext value={value}>{children}</FunnelContext>;
}

export function useFunnel() {
  const ctx = useContext(FunnelContext);
  if (!ctx) throw new Error("useFunnel must be used inside FunnelProvider");
  return ctx;
}
