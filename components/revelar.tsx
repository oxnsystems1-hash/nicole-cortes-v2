"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

// Faz o bloco aparecer ao entrar na tela (só transform e opacity).
// O ScrollTrigger carrega sob demanda. O texto fica no HTML do servidor; sem JS ou com
// reduced motion, aparece parado.
export function Revelar({
  children,
  className,
  atraso = 0,
}: {
  children: React.ReactNode;
  className?: string;
  atraso?: number;
}) {
  const raiz = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", (ctx) => {
        let vivo = true;
        import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
          if (!vivo || !raiz.current) return;
          gsap.registerPlugin(ScrollTrigger);
          ctx.add(() => {
            gsap.from(raiz.current, {
              y: 24,
              opacity: 0,
              duration: 0.7,
              delay: atraso,
              ease: "power2.out",
              scrollTrigger: { trigger: raiz.current, start: "top 88%", once: true },
            });
          });
        });
        return () => {
          vivo = false;
        };
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        // Sem animação: conteúdo visível e parado.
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
