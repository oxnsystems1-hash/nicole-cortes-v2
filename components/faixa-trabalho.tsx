"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Midia } from "@/content/cases";

// Velocidade da rolagem automática (px por segundo).
const VELOCIDADE = 45;

// Faixa horizontal com todos os slides, páginas e fotos de um projeto.
// Rola sozinha (vai e volta), para ao passar o mouse, tocar ou focar, e tem botão de pausa.
// Com reduced motion não rola sozinha: fica só a rolagem manual. O conteúdo (imagens e alt) está no HTML.
export function FaixaTrabalho({
  titulo,
  midia,
  ampliar = false,
}: {
  titulo: string;
  midia: Midia[];
  ampliar?: boolean;
}) {
  const faixa = useRef<HTMLDivElement>(null);
  const [pausado, setPausado] = useState(false);
  const [semMovimento, setSemMovimento] = useState(true);
  const pausadoRef = useRef(false);

  useEffect(() => {
    pausadoRef.current = pausado;
  }, [pausado]);

  useEffect(() => {
    const el = faixa.current;
    if (!el) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setSemMovimento(mq.matches);
    if (mq.matches) return;

    let raf = 0;
    let ultimo = 0;
    let pos = el.scrollLeft;
    let direcao = 1;
    let visivel = false;
    let interagindo = false;
    let retomar: ReturnType<typeof setTimeout> | undefined;

    const io = new IntersectionObserver(([e]) => {
      visivel = e.isIntersecting;
    });
    io.observe(el);

    const parar = () => {
      interagindo = true;
      clearTimeout(retomar);
    };
    const soltar = () => {
      clearTimeout(retomar);
      retomar = setTimeout(() => {
        pos = el.scrollLeft;
        interagindo = false;
      }, 3000);
    };
    const aoRolar = () => {
      if (interagindo) pos = el.scrollLeft;
    };

    el.addEventListener("pointerenter", parar);
    el.addEventListener("pointerleave", soltar);
    el.addEventListener("pointerdown", parar);
    el.addEventListener("focusin", parar);
    el.addEventListener("focusout", soltar);
    el.addEventListener("wheel", parar, { passive: true });
    el.addEventListener("touchstart", parar, { passive: true });
    el.addEventListener("touchend", soltar);
    el.addEventListener("scroll", aoRolar, { passive: true });

    const tick = (t: number) => {
      if (ultimo && visivel && !interagindo && !pausadoRef.current) {
        const max = el.scrollWidth - el.clientWidth;
        pos += (direcao * VELOCIDADE * (t - ultimo)) / 1000;
        if (pos >= max) {
          pos = max;
          direcao = -1;
        } else if (pos <= 0) {
          pos = 0;
          direcao = 1;
        }
        el.scrollLeft = pos;
      }
      ultimo = t;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(retomar);
      io.disconnect();
      el.removeEventListener("pointerenter", parar);
      el.removeEventListener("pointerleave", soltar);
      el.removeEventListener("pointerdown", parar);
      el.removeEventListener("focusin", parar);
      el.removeEventListener("focusout", soltar);
      el.removeEventListener("wheel", parar);
      el.removeEventListener("touchstart", parar);
      el.removeEventListener("touchend", soltar);
      el.removeEventListener("scroll", aoRolar);
    };
  }, []);

  const creditos = [...new Set(midia.map((m) => m.credito))];

  return (
    <div className="col-span-full mt-8 md:mt-10">
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-widest">Veja o trabalho · {midia.length} {midia.length === 1 ? "imagem" : "imagens"}</p>
          <p className="mt-1 text-xs">{creditos.join(" · ")}</p>
        </div>
        {!semMovimento && (
          <button
            type="button"
            aria-pressed={pausado}
            onClick={() => setPausado((p) => !p)}
            className="shrink-0 rounded-full border border-carvao px-4 py-2 text-xs uppercase tracking-widest hover:bg-carvao hover:text-off-white"
          >
            {pausado ? "Retomar rolagem" : "Pausar rolagem"}
          </button>
        )}
      </div>

      <div
        ref={faixa}
        role="group"
        tabIndex={0}
        aria-label={`Imagens do projeto ${titulo}`}
        className="-mx-5 mt-4 overflow-x-auto overscroll-x-contain px-5 pb-4 md:-mx-[6vw] md:px-[6vw]"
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
                className="relative h-[240px] shrink-0 overflow-hidden bg-areia md:h-[340px]"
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
