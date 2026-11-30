"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { site } from "@/content/site";
import { Menu } from "./menu";

export function Abertura() {
  const raiz = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "power2.out" } })
          .from("[data-anim='nome'] > span", { yPercent: 30, opacity: 0, duration: 0.8, stagger: 0.12 })
          .from("[data-anim='frase']", { y: 16, opacity: 0, duration: 0.6 }, "-=0.3")
          .from("[data-anim='circulo']", { scale: 0, opacity: 0, duration: 0.5 }, "-=0.4")
          .from("[data-anim='foto']", { opacity: 0, duration: 0.8 }, "-=0.5");
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        // Sem animação: tudo visível e parado.
      });
    },
    { scope: raiz },
  );

  return (
    <header ref={raiz} className="grid-editorial min-h-[100svh] content-start pb-10">
      <Menu />

      <div className="col-span-4 mt-10 md:col-span-7 md:mt-16">
        <p className="mb-4 text-xs uppercase tracking-widest">01</p>
        <h1 data-anim="nome" className="titulo-principal">
          <span className="block">Nicole</span>{" "}
          <span className="block italic">Côrtes</span>
        </h1>
        <div className="mt-8 flex items-start gap-4">
          <span
            data-anim="circulo"
            aria-hidden
            className="mt-1 block h-5 w-5 shrink-0 rounded-full bg-vinho"
          />
          <p data-anim="frase" className="max-w-md font-titulo text-xl italic md:text-2xl">
            {site.frase}
          </p>
        </div>
      </div>

      <div
        data-anim="foto"
        className="col-span-4 mt-10 flex aspect-[4/5] items-start bg-areia p-4 md:col-span-5 md:col-start-8 md:row-span-2 md:mt-16"
      >
        <p className="text-xs">{site.fotoAbertura.nota}</p>
      </div>

      <p className="col-span-4 mt-10 self-end border-t border-areia pt-3 text-xs uppercase tracking-widest md:col-span-7">
        Role para continuar
      </p>
    </header>
  );
}
