"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

// Selo circular com texto em volta (círculo vinho + texto curvo), inspirado na referência 1.
// Decorativo: o nome e as informações já estão em texto no HTML. Gira conforme o scroll.
export function Selo({ gatilho, className = "" }: { gatilho: string; className?: string }) {
  const el = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", (ctx) => {
        let vivo = true;
        import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
          if (!vivo || !el.current) return;
          gsap.registerPlugin(ScrollTrigger);
          ctx.add(() => {
            gsap.to(el.current, {
              rotation: 200,
              ease: "none",
              transformOrigin: "50% 50%",
              scrollTrigger: { trigger: el.current?.closest("header") ?? gatilho, start: "top top", end: "bottom top", scrub: true },
            });
          });
        });
        return () => {
          vivo = false;
        };
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        // Selo parado.
      });
    },
    { scope: el },
  );

  return (
    <svg
      ref={el}
      aria-hidden
      focusable="false"
      viewBox="0 0 120 120"
      className={className}
    >
      <defs>
        <path id="selo-curva" d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" />
      </defs>
      <circle cx="60" cy="60" r="58" fill="#F2F0EA" />
      <circle cx="60" cy="60" r="24" fill="#722F3D" />
      <text fontSize="9.5" fill="#242321" style={{ fontFamily: "var(--font-manrope)" }}>
        <textPath href="#selo-curva" textLength="292" lengthAdjust="spacing">NICOLE CÔRTES · PORTFÓLIO · 2026 ·</textPath>
      </text>
    </svg>
  );
}
