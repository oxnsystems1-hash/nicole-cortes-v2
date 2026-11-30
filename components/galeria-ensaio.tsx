import Image from "next/image";
import type { Ensaio } from "@/content/cases";
import { SetasGaleria } from "./setas-galeria";

// Altura da faixa (px): a largura de cada foto segue a proporção real, sem cortar.
const ALTURA_CEL = 320;
const ALTURA_DESK = 480;

// Faixa horizontal com scroll nativo (toque no celular). Server Component: só as setas são client.
export function GaleriaEnsaio({
  ensaio,
  primeira = false,
}: {
  ensaio: Ensaio;
  /** Só a primeira imagem da página pode ter priority. */
  primeira?: boolean;
}) {
  const creditos = [...new Set(ensaio.midia.map((m) => m.credito))];
  const faixaId = `faixa-${ensaio.id}`;
  const rolavel = ensaio.midia.length > 1;

  return (
    <div className="col-span-full mt-12 first:mt-0 md:mt-16">
      <div className="flex items-end justify-between gap-6">
        <div>
          <h3 className="font-titulo text-3xl md:text-4xl">{ensaio.titulo}</h3>
          {ensaio.descricao && <p className="mt-2 max-w-xl text-sm">{ensaio.descricao}</p>}
          <p className="mt-2 text-xs uppercase tracking-widest">
            {creditos.join(" · ")} · {ensaio.midia.length}{" "}
            {ensaio.midia.length === 1 ? "foto" : "fotos"}
          </p>
        </div>
        {rolavel && <SetasGaleria faixaId={faixaId} titulo={ensaio.titulo} />}
      </div>

      <div
        id={faixaId}
        role="group"
        tabIndex={rolavel && !ensaio.ampliar ? 0 : undefined}
        aria-label={`Fotos: ${ensaio.titulo}`}
        className="-mx-5 mt-5 overflow-x-auto overscroll-x-contain px-5 pb-4 [scroll-snap-type:x_proximity] scroll-px-5 focus-visible:outline-offset-[-3px] md:-mx-[6vw] md:scroll-px-[6vw] md:px-[6vw]"
      >
        <ul className="flex items-start gap-3 md:gap-4">
          {ensaio.midia.map((m, i) => {
            const proporcao = m.largura / m.altura;
            const larguraDesk = Math.round(ALTURA_DESK * proporcao);
            const larguraCel = Math.round(ALTURA_CEL * proporcao);
            return (
              <li
                key={m.src}
                className="relative h-[320px] shrink-0 snap-start overflow-hidden bg-areia md:h-[480px]"
                style={{ aspectRatio: `${m.largura} / ${m.altura}` }}
              >
                {(() => {
                  const imagem = (
                    <Image
                      src={m.src}
                      alt={m.alt}
                      fill
                      sizes={`(min-width: 768px) ${larguraDesk}px, ${larguraCel}px`}
                      priority={primeira && i === 0}
                      fetchPriority={primeira && i === 0 ? "high" : "low"}
                      className="object-cover transition-transform duration-500 motion-safe:hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  );
                  return ensaio.ampliar ? (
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
                  );
                })()}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
