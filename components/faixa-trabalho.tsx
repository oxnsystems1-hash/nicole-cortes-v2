"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Midia, Video } from "@/content/cases";

// Faixa horizontal com todos os slides, páginas e fotos de um projeto.
// Rolagem manual e natural: deslizar com o dedo ou o mouse, setas do teclado, ou os botões
// Anterior e Próximo. Sem movimento automático. As imagens (e o alt) estão no HTML.
export function FaixaTrabalho({
  titulo,
  midia,
  videos = [],
  ampliar = false,
  escuro = false,
}: {
  titulo: string;
  midia: Midia[];
  videos?: Video[];
  ampliar?: boolean;
  escuro?: boolean;
}) {
  const botao = escuro
    ? "border-off-white hover:bg-off-white hover:text-carvao aria-disabled:hover:bg-transparent aria-disabled:hover:text-off-white"
    : "border-carvao hover:bg-carvao hover:text-off-white aria-disabled:hover:bg-transparent aria-disabled:hover:text-carvao";
  const faixa = useRef<HTMLDivElement>(null);
  const [inicio, setInicio] = useState(true);
  const [fim, setFim] = useState(false);
  const [atual, setAtual] = useState(1);
  const [auto, setAuto] = useState(true);
  const parado = useRef(false);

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

  // Rolagem automática lenta, só quando a fileira está na tela. Pausa ao passar o mouse, tocar ou focar,
  // e some com prefers-reduced-motion. No fim, volta ao começo e recomeça. O botão "Pausar" liga e desliga.
  useEffect(() => {
    const el = faixa.current;
    if (!el || !auto) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visivel = false;
    let quadro = 0;
    let ultimo = 0;
    let pos = el.scrollLeft;
    let esperaAte = 0;
    const io = new IntersectionObserver(([e]) => {
      visivel = e.isIntersecting;
    });
    io.observe(el);
    const passo = (t: number) => {
      const dt = Math.min(64, t - ultimo);
      ultimo = t;
      if (visivel && !parado.current && t > esperaAte) {
        if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft; // a pessoa mexeu: segue de onde ela parou
        const fim = el.scrollWidth - el.clientWidth;
        if (pos >= fim - 1) {
          esperaAte = t + 1800;
          pos = 0;
          el.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          pos = Math.min(fim, pos + 0.045 * dt);
          el.scrollLeft = pos;
        }
      }
      quadro = requestAnimationFrame(passo);
    };
    quadro = requestAnimationFrame(passo);
    const pausar = () => {
      parado.current = true;
    };
    const retomar = () => {
      parado.current = false;
    };
    let toque = 0;
    const aoTocar = () => {
      parado.current = true;
      window.clearTimeout(toque);
      toque = window.setTimeout(retomar, 4000);
    };
    el.addEventListener("pointerenter", pausar);
    el.addEventListener("pointerleave", retomar);
    el.addEventListener("focusin", pausar);
    el.addEventListener("focusout", retomar);
    el.addEventListener("touchstart", aoTocar, { passive: true });
    return () => {
      cancelAnimationFrame(quadro);
      io.disconnect();
      window.clearTimeout(toque);
      el.removeEventListener("pointerenter", pausar);
      el.removeEventListener("pointerleave", retomar);
      el.removeEventListener("focusin", pausar);
      el.removeEventListener("focusout", retomar);
      el.removeEventListener("touchstart", aoTocar);
    };
  }, [auto]);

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
          <p className="text-xs uppercase tracking-widest">Veja o trabalho · {midia.length} {midia.length === 1 ? "imagem" : "imagens"}{videos.length > 0 && ` e ${videos.length} ${videos.length === 1 ? "vídeo" : "vídeos"}`}</p>
          <p className="mt-1 text-xs">{creditos.join(" · ")}</p>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => setAuto((v) => !v)}
            aria-pressed={!auto}
            className="hidden text-xs underline underline-offset-4 hover:text-vinho motion-safe:inline"
          >
            {auto ? "Pausar rolagem" : "Retomar rolagem"}
          </button>
          <p className="sr-only" aria-live="polite">
            Item {atual} de {midia.length + videos.length}
          </p>
          <span aria-hidden className="hidden text-xs tracking-widest sm:inline">
            {atual} / {midia.length + videos.length}
          </span>
          <button
            type="button"
            aria-label={`Imagem anterior de ${titulo}`}
            onClick={() => !inicio && mover(-1)}
            aria-disabled={inicio}
            className={`flex h-11 w-11 items-center justify-center rounded-full border text-lg aria-disabled:opacity-50 aria-disabled:cursor-default ${botao}`}
          >
            <span aria-hidden>←</span>
          </button>
          <button
            type="button"
            aria-label={`Próxima imagem de ${titulo}`}
            onClick={() => !fim && mover(1)}
            aria-disabled={fim}
            className={`flex h-11 w-11 items-center justify-center rounded-full border text-lg aria-disabled:opacity-50 aria-disabled:cursor-default ${botao}`}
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
        className="-mx-5 mt-4 overflow-x-auto overscroll-x-contain px-5 pb-4 focus-visible:outline-offset-[-3px] scroll-px-5 md:-mx-[6vw] md:scroll-px-[6vw] md:px-[6vw]"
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
                className="relative h-[240px] shrink-0 snap-start overflow-hidden bg-areia rounded-2xl md:h-[340px]"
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
          {videos.map((v) => (
            <li
              key={v.src}
              className="relative h-[360px] shrink-0 snap-start overflow-hidden bg-areia rounded-2xl md:h-[440px]"
              style={{ aspectRatio: `${v.largura} / ${v.altura}` }}
            >
              <video
                controls
                playsInline
                preload="none"
                poster={v.poster}
                aria-label={v.titulo}
                className="h-full w-full object-cover"
              >
                <source src={v.src} type="video/mp4" />
                {v.descricao}
              </video>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
