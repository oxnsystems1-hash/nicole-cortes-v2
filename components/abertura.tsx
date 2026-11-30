"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { site } from "@/content/site";
import { capitulos } from "@/content/historia";
import { NumeroCirculo } from "./numero-circulo";
import { Menu } from "./menu";
import { Selo } from "./selo";

gsap.registerPlugin(useGSAP);

export function Abertura() {
  const raiz = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "power2.out" } })
          .from("[data-anim='nome'] > span", { yPercent: 30, duration: 0.8, stagger: 0.12 })
          .from("[data-anim='frase']", { y: 16, duration: 0.6 }, "-=0.3")
          .from("[data-anim='circulo']", { scale: 0, opacity: 0, duration: 0.5 }, "-=0.4")
          .from("[data-anim='foto']", { y: 24, duration: 0.8 }, "-=0.5")
          .from("[data-anim='selo']", { scale: 0.6, opacity: 0, duration: 0.6 }, "-=0.4")
          .from(
            "[data-anim='linha']",
            { scaleX: 0, transformOrigin: "left center", duration: 0.9, ease: "power2.inOut" },
            "-=0.6",
          );
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        // Sem animação: tudo visível e parado.
      });
    },
    { scope: raiz },
  );

  return (
    <div
      id="abertura"
      ref={raiz}
      className="relative grid-editorial min-h-[100svh] content-start pb-10"
    >
      <Menu />
      <span
        data-no
        aria-hidden
        className="absolute left-[10px] top-[7.7rem] z-10 -ml-1.5 h-3 w-3 rounded-full bg-vinho ring-4 ring-off-white md:left-[3%] md:top-[9.7rem]"
      />

      <div className="col-span-4 mt-10 md:col-span-7 md:mt-16">
        <div className="mb-4 flex items-center gap-3">
          <NumeroCirculo n={capitulos.abertura.n} />
          <p className="text-xs uppercase tracking-widest">
            Capítulo {capitulos.abertura.n} · {capitulos.abertura.titulo}
          </p>
        </div>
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
        className="relative col-span-3 mt-10 aspect-square w-full md:col-span-5 md:col-start-8 md:mt-16"
      >
        <div className="relative h-full w-full overflow-hidden rounded-full bg-areia">
          <Image
            src={site.fotoAbertura.src}
            alt={site.fotoAbertura.alt}
            width={site.fotoAbertura.largura}
            height={site.fotoAbertura.altura}
            priority
            fetchPriority="high"
            sizes="(min-width: 768px) 40vw, 75vw"
            className="h-full w-full object-cover object-[47%_center]"
          />
        </div>
        <div
          data-anim="selo"
          className="absolute -right-3 -top-3 w-24 md:-right-6 md:-top-6 md:w-36"
        >
          <Selo gatilho="#abertura" className="block w-full" />
        </div>
      </div>

      <div data-anim="linha" className="col-span-full mt-10 h-px bg-areia md:mt-16" />
      <div className="col-span-full flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 pt-3 text-sm">
        <p className="text-xs uppercase tracking-widest">
          Role para continuar <span aria-hidden>↓</span> {capitulos.abertura.ponte}
        </p>
        <nav aria-label="Contato rápido">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <a aria-label={`WhatsApp ${site.contato.whatsappExibicao}`} className="underline-offset-4 hover:text-vinho hover:underline" href={site.contato.whatsappLink}>
                WhatsApp {site.contato.whatsappExibicao}
              </a>
            </li>
            <li>
              <a aria-label={`Instagram ${site.contato.instagramUsuario}`} className="underline-offset-4 hover:text-vinho hover:underline" href={site.contato.instagramLink}>
                Instagram {site.contato.instagramUsuario}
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
  );
}
