"use client";

import { ReactLenis } from "lenis/react";
import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";

function subscribe(cb: () => void) {
  const mq = window.matchMedia(query);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

// Com reduced motion o Lenis não é ativado (regra do projeto).
export function LenisProvider({ children }: { children: React.ReactNode }) {
  const reduzido = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => true,
  );
  // Lenis fica como irmão (sem envolver os filhos) para não remontar a página.
  return (
    <>
      {!reduzido && <ReactLenis root />}
      {children}
    </>
  );
}
