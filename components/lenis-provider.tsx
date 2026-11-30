"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";

function subscribe(cb: () => void) {
  const mq = window.matchMedia(query);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

// Lenis só carrega depois da primeira pintura e nunca com reduced motion.
const Lenis = dynamic(() => import("lenis/react").then((m) => ({ default: () => <m.ReactLenis root /> })), {
  ssr: false,
});

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const reduzido = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => true,
  );
  const [pronto, setPronto] = useState(false);

  useEffect(() => {
    const iniciar = () => setPronto(true);
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(iniciar, { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(iniciar, 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      {!reduzido && pronto && <Lenis />}
      {children}
    </>
  );
}
