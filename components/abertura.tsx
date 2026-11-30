"use client";

import Image from "next/image";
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
          .from("[data-anim='nome'] > span", { yPercent: 30, duration: 0.8, stagger: 0.12 })
          .from("[data-anim='frase']", { y: 16, duration: 0.6 }, "-=0.3")
          .from("[data-anim='circulo']", { scale: 0, opacity: 0, duration: 0.5 }, "-=0.4")
          .from("[data-anim='foto']", { y: 24, duration: 0.8 }, "-=0.5");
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
        className="relative col-span-4 mt-10 aspect-square bg-off-white md:col-span-5 md:col-start-8 md:row-span-2 md:mt-16"
      >
        <span
          aria-hidden
          className="absolute left-[46%] top-[4%] aspect-square w-[62%] -translate-x-1/2 rounded-full border border-vinho/40"
        />
        <Image
          src={site.fotoAbertura.src}
          alt={site.fotoAbertura.alt}
          width={site.fotoAbertura.largura}
          height={site.fotoAbertura.altura}
          priority
          sizes="(min-width: 768px) 40vw, 100vw"
          className="relative h-full w-full object-cover object-center mix-blend-multiply"
        />
      </div>

      <p className="col-span-4 mt-10 self-end border-t border-areia pt-3 text-sm uppercase tracking-widest md:col-span-7">
        Role para continuar
      </p>
    </header>
  );
}
