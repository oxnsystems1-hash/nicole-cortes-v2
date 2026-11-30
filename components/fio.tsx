"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

// "Fio vinho": uma linha fina na lateral que se desenha conforme a rolagem e liga os capítulos.
// Cada capítulo tem um nó (data-no) que aparece quando o fio chega. Só transform e opacity.
// ScrollTrigger carrega sob demanda. Com reduced motion o fio fica inteiro, parado.
export function Fio({ children }: { children: React.ReactNode }) {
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
            gsap.fromTo(
              "[data-fio-linha]",
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: "none",
                transformOrigin: "top center",
                scrollTrigger: {
                  trigger: raiz.current,
                  start: "top top",
                  end: "bottom bottom",
                  scrub: 0.4,
                },
              },
            );
            gsap.utils.toArray<HTMLElement>("[data-no]").forEach((no) => {
              gsap.from(no, {
                scale: 0,
                opacity: 0,
                duration: 0.5,
                ease: "back.out(2)",
                scrollTrigger: { trigger: no, start: "top 82%", once: true },
              });
            });
          });
        });
        return () => {
          vivo = false;
        };
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        // Fio inteiro e parado.
      });
    },
    { scope: raiz },
  );

  return (
    <div ref={raiz} className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-[10px] z-[5] w-px bg-areia mix-blend-normal md:left-[3%]"
      >
        <div data-fio-linha className="h-full w-full bg-vinho" />
      </div>
      {children}
    </div>
  );
}
