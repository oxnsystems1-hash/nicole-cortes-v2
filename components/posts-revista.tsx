"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { Ensaio } from "@/content/cases";

// Posts da Revista F-word como no Canva: cada post é um cartão separado na fileira.
// Ao clicar, o post abre por dentro (janela) e dá para passar as páginas dele, uma a uma.
export function PostsRevista({
  posts,
  artigo,
}: {
  posts: Ensaio[];
  artigo?: { titulo: string; texto: string; capa: Ensaio; paginas: Ensaio };
}) {
  const [aberto, setAberto] = useState<Ensaio | null>(null);
  const [pagina, setPagina] = useState(0);
  const dialogo = useRef<HTMLDialogElement>(null);
  const palco = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const d = dialogo.current;
    if (!d) return;
    if (aberto && !d.open) d.showModal();
    if (!aberto && d.open) d.close();
  }, [aberto]);

  const abrir = (e: Ensaio) => {
    setPagina(0);
    setAberto(e);
  };

  const ir = (n: number, sentido: 1 | -1) => {
    if (!aberto) return;
    const total = aberto.midia.length;
    setPagina((n + total) % total);
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduzido) return;
    requestAnimationFrame(() => {
      if (palco.current) {
        gsap.fromTo(palco.current, { opacity: 0, x: 24 * sentido }, { opacity: 1, x: 0, duration: 0.4, ease: "power2.out" });
      }
    });
  };

  const total = aberto?.midia.length ?? 0;
  const atual = aberto?.midia[pagina];

  return (
    <div className="col-span-full">
      <ul className="-mx-5 flex gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-5 md:overflow-visible md:px-0">
        {posts.map((p) => {
          const capa = p.midia[0];
          return (
            <li key={p.id} className="w-[44vw] shrink-0 md:w-auto">
              <button
                type="button"
                onClick={() => abrir(p)}
                aria-haspopup="dialog"
                aria-label={`Abrir o post ${p.titulo} (${p.midia.length} páginas)`}
                className="group block w-full text-left"
              >
                <span
                  className="relative block overflow-hidden rounded-2xl bg-areia"
                  style={{ aspectRatio: `${capa.largura} / ${capa.altura}` }}
                >
                  <Image
                    src={capa.src}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 18vw, 44vw"
                    className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                  />
                  <span
                    aria-hidden
                    className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-bordo bg-off-white text-bordo"
                  >
                    →
                  </span>
                </span>
                <span className="mt-3 block text-sm">{p.titulo}</span>
              </button>
            </li>
          );
        })}
      </ul>

      {artigo && (
        <div className="mt-12 grid items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <h4 className="titulo-script text-[clamp(3rem,8vw,5.5rem)] leading-none">{artigo.titulo}</h4>
            <p className="mt-2 font-titulo text-3xl font-semibold text-bordo md:text-5xl">F-WORD</p>
          </div>
          <div className="md:col-span-7">
            <button
              type="button"
              onClick={() => abrir(artigo.paginas)}
              aria-haspopup="dialog"
              aria-label={`Abrir o artigo ${artigo.paginas.titulo}`}
              className="group flex w-full items-start gap-6 text-left"
            >
              <span
                className="relative block w-[34%] shrink-0 overflow-hidden rounded-2xl bg-areia"
                style={{ aspectRatio: `${artigo.capa.midia[0].largura} / ${artigo.capa.midia[0].altura}` }}
              >
                <Image
                  src={artigo.capa.midia[0].src}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 20vw, 34vw"
                  className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                />
              </span>
              <span className="block">{artigo.texto}</span>
            </button>
          </div>
        </div>
      )}

      <dialog
        ref={dialogo}
        onClose={() => setAberto(null)}
        onClick={(ev) => {
          if (ev.target === dialogo.current) setAberto(null);
        }}
        aria-label={aberto ? aberto.titulo : "Post"}
        className="m-auto max-h-[94vh] w-[min(94vw,760px)] rounded-3xl bg-off-white p-4 text-carvao backdrop:bg-black/70 md:p-6"
      >
        {aberto && atual && (
          <div>
            <div className="flex items-start justify-between gap-4">
              <h4 className="font-titulo text-lg font-semibold md:text-2xl">{aberto.titulo}</h4>
              <button
                type="button"
                onClick={() => setAberto(null)}
                className="shrink-0 rounded-full border border-bordo px-4 py-2 text-sm hover:bg-bordo hover:text-off-white"
              >
                Fechar
              </button>
            </div>
            <div
              ref={palco}
              className="relative mx-auto mt-4 w-full overflow-hidden rounded-2xl bg-areia"
              style={{ aspectRatio: `${atual.largura} / ${atual.altura}`, maxHeight: "66vh" }}
            >
              <Image
                src={atual.src}
                alt={atual.alt}
                fill
                sizes="(min-width: 768px) 700px, 94vw"
                className="object-contain"
              />
            </div>
            <div className="mt-4 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => ir(pagina - 1, -1)}
                aria-label="Página anterior"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-bordo text-lg hover:bg-bordo hover:text-off-white"
              >
                <span aria-hidden>←</span>
              </button>
              <p aria-live="polite" className="text-sm">
                <span className="sr-only">Página </span>
                {pagina + 1} / {total}
              </p>
              <button
                type="button"
                onClick={() => ir(pagina + 1, 1)}
                aria-label="Próxima página"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-bordo text-lg hover:bg-bordo hover:text-off-white"
              >
                <span aria-hidden>→</span>
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
