"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Midia } from "@/content/cases";

// Faixa horizontal com todos os slides, páginas e fotos de um projeto.
// Rolagem manual e natural: deslizar com o dedo ou o mouse, setas do teclado, ou os botões
// Anterior e Próximo. Sem movimento automático. As imagens (e o alt) estão no HTML.
export function FaixaTrabalho({
  titulo,
  midia,
  ampliar = false,
  escuro = false,
}: {
  titulo: string;
  midia: Midia[];
  ampliar?: boolean;
  escuro?: boolean;
}) {
  const botao = escuro
    ? "border-off-white hover:bg-off-white hover:text-carvao disabled:hover:bg-transparent disabled:hover:text-off-white"
    : "border-carvao hover:bg-carvao hover:text-off-white disabled:hover:bg-transparent disabled:hover:text-carvao";
  const faixa = useRef<HTMLDivElement>(null);
  const [inicio, setInicio] = useState(true);
  const [fim, setFim] = useState(false);
  const [atual, setAtual] = useState(1);

  const atualizar = useCallback(() => {
    const el = faixa.current;
    if (!el) return;
    setInicio(el.scrollLeft <= 2);
    setFim(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
    const itens = Array.from(el.querySelectorAll("li"));
    const esquerda = el.getBoundingClientRect().left;
    const i = itens.findIndex((li) => li.getBoundingClientRect().right > esquerda + 24);
    setAtual(Math.max(1, i + 1));
  }, []);

  useEffect(() => {
    const el = faixa.current;
    if (!el) return;
    atualizar();
    el.addEventListener("scroll", atualizar, { passive: true });
    window.addEventListener("resize", atualizar);
    return () => {
      el.removeEventListener("scroll", atualizar);
      window.removeEventListener("resize", atualizar);
    };
  }, [atualizar]);

  const mover = (sentido: 1 | -1) => {
    const el = faixa.current;
    if (!el) return;
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: sentido * el.clientWidth * 0.8, behavior: reduzido ? "auto" : "smooth" });
  };

  const creditos = [...new Set(midia.map((m) => m.credito))];

  return (
    <div className="col-span-full mt-8 md:mt-10">
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-widest">Veja o trabalho · {midia.length} {midia.length === 1 ? "imagem" : "imagens"}</p>
          <p className="mt-1 text-xs">{creditos.join(" · ")}</p>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <span aria-hidden className="hidden text-xs tracking-widest sm:inline">
            {atual} / {midia.length}
          </span>
          <button
            type="button"
            aria-label={`Imagem anterior de ${titulo}`}
            onClick={() => mover(-1)}
            disabled={inicio}
            className={`flex h-11 w-11 items-center justify-center rounded-full border text-lg disabled:opacity-30 ${botao}`}
          >
            <span aria-hidden>←</span>
          </button>
          <button
            type="button"
            aria-label={`Próxima imagem de ${titulo}`}
            onClick={() => mover(1)}
            disabled={fim}
            className={`flex h-11 w-11 items-center justify-center rounded-full border text-lg disabled:opacity-30 ${botao}`}
          >
            <span aria-hidden>→</span>
          </button>
        </div>
      </div>

      <div
        ref={faixa}
        role="group"
        tabIndex={0}
        aria-label={`Imagens do projeto ${titulo}`}
        className="-mx-5 mt-4 overflow-x-auto overscroll-x-contain px-5 pb-4 [scroll-snap-type:x_proximity] scroll-px-5 md:-mx-[6vw] md:scroll-px-[6vw] md:px-[6vw]"
      >
        <ul className="flex items-start gap-3 md:gap-4">
          {midia.map((m) => {
            const imagem = (
              <Image
                src={m.src}
                alt={m.alt}
                fill
                sizes={`(min-width: 768px) ${Math.round(340 * (m.largura / m.altura))}px, ${Math.round(240 * (m.largura / m.altura))}px`}
                loading="lazy"
                fetchPriority="low"
                className="object-cover"
              />
            );
            return (
              <li
                key={m.src}
                className="relative h-[240px] shrink-0 snap-start overflow-hidden bg-off-white/10 md:h-[340px]"
                style={{ aspectRatio: `${m.largura} / ${m.altura}` }}
              >
                {ampliar ? (
                  <a
                    href={m.src}
                    target="_blank"
                    rel="noopener"
                    className="absolute inset-0 block focus-visible:outline-offset-[-4px]"
                  >
                    {imagem}
                    <span className="sr-only"> (abre em tamanho maior, em nova aba)</span>
                  </a>
                ) : (
                  imagem
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
