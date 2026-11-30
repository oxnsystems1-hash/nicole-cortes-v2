"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Menu } from "./menu";
import { Listras } from "./listras";

gsap.registerPlugin(useGSAP);

// Capa como no Canva: faixas de listras bordô em cima e embaixo e o título no meio.
// Movimento discreto: as faixas "abrem" (scaleY) e o título sobe com fade. Só transform e opacity.
export function Abertura() {
  const raiz = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "power2.out" } })
          .from("[data-anim='topo']", { scaleY: 0, transformOrigin: "top center", duration: 0.7 })
          .from("[data-anim='base']", { scaleY: 0, transformOrigin: "bottom center", duration: 0.7 }, "<")
          .from("[data-anim='nome'] > span", { yPercent: 25, opacity: 0, duration: 0.8, stagger: 0.14 }, "-=0.3");
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        // Sem animação: tudo visível e parado.
      });
    },
    { scope: raiz },
  );

  return (
    <div id="abertura" ref={raiz} className="relative flex min-h-[100svh] flex-col">
      <div className="grid-editorial">
        <Menu />
      </div>
      <div data-anim="topo">
        <Listras altura="clamp(4rem, 14vh, 8rem)" />
      </div>

      <div className="grid-editorial flex-1 content-center py-12 text-center md:py-16">
        <h1 data-anim="nome" className="col-span-full leading-none">
          <span className="block font-titulo text-[clamp(3.25rem,15vw,9.5rem)] font-semibold text-bordo">
            Portifólio
          </span>{" "}
          <span className="titulo-script -mt-[0.1em] block text-[clamp(3.5rem,16vw,10rem)]">
            Nicole Côrtes
          </span>
        </h1>
      </div>

      <div data-anim="base">
        <Listras altura="clamp(4rem, 14vh, 8rem)" />
      </div>
    </div>
  );
}
