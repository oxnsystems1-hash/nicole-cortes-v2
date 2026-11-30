"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import gsap from "gsap";
import type { Midia, Video } from "@/content/cases";

type Slide =
  | { tipo: "imagem"; chave: string; midia: Midia }
  | { tipo: "video"; chave: string; video: Video };

// Cartão de capa do projeto, como no Canva: a capa tem uma setinha redonda e, ao clicar,
// passam os slides/páginas do trabalho ali mesmo, dentro do cartão, até o fim.
// Só o slide atual (e o próximo) carregam; as imagens e os textos alternativos de todos estão no HTML.
// Movimento: troca com fade e leve deslize (transform e opacity), sem animação com reduced motion.
export function CartaoSlides({
  titulo,
  href,
  midia,
  videos = [],
}: {
  titulo: string;
  href: string;
  midia: Midia[];
  videos?: Video[];
}) {
  const slides: Slide[] = [
    ...midia.map((m) => ({ tipo: "imagem" as const, chave: m.src, midia: m })),
    ...videos.map((v) => ({ tipo: "video" as const, chave: v.src, video: v })),
  ];
  const [atual, setAtual] = useState(0);
  const palco = useRef<HTMLDivElement>(null);
  const total = slides.length;
  const primeira = slides[0].tipo === "imagem" ? slides[0].midia : null;
  const proporcao = primeira ? primeira.largura / primeira.altura : 16 / 9;

  const ir = useCallback(
    (destino: number, sentido: 1 | -1) => {
      const novo = (destino + total) % total;
      setAtual(novo);
      const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduzido || !palco.current) return;
      // O novo slide aparece no próximo quadro; animamos só opacity e transform.
      requestAnimationFrame(() => {
        const el = palco.current?.querySelector("[data-ativo='true']");
        if (el) gsap.fromTo(el, { opacity: 0, x: 28 * sentido }, { opacity: 1, x: 0, duration: 0.45, ease: "power2.out" });
      });
    },
    [total],
  );

  const ultimo = atual === total - 1;

  return (
    <div className="rounded-[2rem] bg-areia p-3 md:p-4">
      <div
        ref={palco}
        className="relative mx-auto w-full overflow-hidden rounded-2xl bg-off-white"
        style={{ aspectRatio: `${proporcao}`, maxHeight: "60vh" }}
        role="group"
        aria-roledescription="carrossel"
        aria-label={`Slides do projeto ${titulo}`}
      >
        <ul>
          {slides.map((sl, i) => {
            const ativo = i === atual;
            const proximo = i === (atual + 1) % total;
            return (
              <li
                key={sl.chave}
                data-ativo={ativo}
                hidden={!ativo && !proximo}
                aria-hidden={!ativo}
                className={`absolute inset-0 ${ativo ? "" : "invisible"}`}
              >
                {sl.tipo === "imagem" ? (
                  <Image
                    src={sl.midia.src}
                    alt={sl.midia.alt}
                    fill
                    sizes="(min-width: 768px) 45vw, 90vw"
                    loading={i === 0 ? undefined : "lazy"}
                    className="object-contain"
                  />
                ) : (
                  <video
                    controls
                    playsInline
                    preload="none"
                    poster={sl.video.poster}
                    aria-label={sl.video.titulo}
                    className="h-full w-full bg-black object-contain"
                  >
                    <source src={sl.video.src} type="video/mp4" />
                    {sl.video.descricao}
                  </video>
                )}
              </li>
            );
          })}
        </ul>

        {total > 1 && (
          <>
            {atual > 0 && (
              <button
                type="button"
                onClick={() => ir(atual - 1, -1)}
                aria-label={`Slide anterior de ${titulo}`}
                className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-bordo bg-off-white text-lg text-bordo"
              >
                <span aria-hidden>←</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => ir(atual + 1, 1)}
              aria-label={ultimo ? `Voltar ao primeiro slide de ${titulo}` : `Próximo slide de ${titulo}`}
              className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-bordo bg-off-white text-lg text-bordo"
            >
              <span aria-hidden>{ultimo ? "↺" : "→"}</span>
            </button>
          </>
        )}
      </div>
      <div className="mt-3 flex items-center justify-between px-1 text-xs">
        <p aria-live="polite">
          <span className="sr-only">Slide </span>
          {atual + 1} / {total}
        </p>
        <Link href={href} className="underline underline-offset-4 hover:text-vinho">
          Abrir o projeto {titulo}
        </Link>
      </div>
    </div>
  );
}
