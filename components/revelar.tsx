"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Faz o bloco aparecer ao entrar na tela (só transform e opacity).
// O texto fica no HTML do servidor; sem JS ou com reduced motion, aparece parado.
export function Revelar({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const raiz = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(raiz.current, {
          y: 24,
          opacity: 0,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: { trigger: raiz.current, start: "top 88%", once: true },
        });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        // Sem animação.
      });
    },
    { scope: raiz },
  );

  return (
    <div ref={raiz} className={className}>
      {children}
    </div>
  );
}
