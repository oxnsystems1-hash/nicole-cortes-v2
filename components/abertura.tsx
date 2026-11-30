"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { site } from "@/content/site";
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
          .from("[data-anim='nome'] > span", { yPercent: 25, opacity: 0, duration: 0.8, stagger: 0.14 }, "-=0.3")
          .from("[data-anim='frase']", { y: 16, opacity: 0, duration: 0.6 }, "-=0.3");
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
          <span className="block font-titulo text-[clamp(3.25rem,15vw,9.5rem)] font-medium tracking-tight text-bordo">
            Portfólio
          </span>{" "}
          <span className="titulo-script -mt-[0.1em] block text-[clamp(3.5rem,16vw,10rem)]">
            Nicole Côrtes
          </span>
        </h1>
        <p
          data-anim="frase"
          className="col-span-full mx-auto mt-8 max-w-xl font-titulo text-lg italic md:text-2xl"
        >
          {site.frase}
        </p>
      </div>

      <div data-anim="base">
        <Listras altura="clamp(4rem, 14vh, 8rem)" />
      </div>
      <div className="grid-editorial py-4">
        <div className="col-span-full flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 text-sm">
          <p className="text-xs uppercase tracking-widest">
            Role para continuar <span aria-hidden>↓</span>
          </p>
          <nav aria-label="Contato rápido">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              <li>
                <a aria-label={`WhatsApp ${site.contato.whatsappExibicao}`} className="underline-offset-4 hover:text-vinho hover:underline" href={site.contato.whatsappLink}>
                  WhatsApp {site.contato.whatsappExibicao}
                </a>
              </li>
              <li>
                <a aria-label={`E-mail ${site.contato.email}`} className="underline-offset-4 hover:text-vinho hover:underline" href={`mailto:${site.contato.email}`}>
                  {site.contato.email}
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}
