import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** False during prerender/SSR and hydration, true afterwards. For client-only values (time, storage). */
export function useMounted() {
  return useSyncExternalStore(noop, () => true, () => false);
}
