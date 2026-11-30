import Image from "next/image";
import Link from "next/link";
import { cases, capaDoCase, todasAsImagens } from "@/content/cases";
import { Listras } from "./listras";
import { Revelar } from "./revelar";
import { FaixaTrabalho } from "./faixa-trabalho";
import { TituloDuplo, partesDoTitulo } from "./titulo-duplo";

// Seção Projetos como no Canva: faixa de abertura com listras e, para cada projeto, o cartão da capa
// de um lado e o cartão com moldura bordô (título, tipo de trabalho e meu papel) do outro.
export function Projetos() {
  return (
    <section id="projetos" aria-labelledby="projetos-titulo" className="relative">
      <Listras altura="clamp(3rem, 9vh, 6rem)" />
      <div className="grid-editorial py-14 text-center md:py-20">
        <div className="col-span-full">
          <h2 id="projetos-titulo" className="titulo-script text-[clamp(4rem,14vw,8.5rem)] leading-none">
            Projetos
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-titulo text-xl md:text-3xl">
            Onde ideias ganham identidade, propósito e impacto.
          </p>
        </div>
      </div>
      <Listras altura="clamp(3rem, 9vh, 6rem)" />

      <ol>
        {cases.map((c, i) => {
          const [script, serifa] = partesDoTitulo(c);
          const capa = capaDoCase(c);
          const invertido = i % 2 === 1;
          return (
            <li key={c.slug} className="border-b-0">
              <Revelar className="grid-editorial items-center gap-y-8 py-12 md:py-20">
                {capa && (
                  <Link
                    href={`/projetos/${c.slug}`}
                    tabIndex={-1}
                    aria-hidden
                    className={`col-span-4 block md:col-span-6 ${invertido ? "md:col-start-7 md:row-start-1" : "md:col-start-1"}`}
                  >
                    <div className="relative rounded-[2rem] bg-areia p-3 md:p-4">
                      <div
                        className="relative mx-auto max-h-[480px] overflow-hidden rounded-2xl"
                        style={{
                          aspectRatio: `${capa.largura} / ${capa.altura}`,
                          maxWidth: `${Math.round(480 * (capa.largura / capa.altura))}px`,
                        }}
                      >
                        <Image
                          src={capa.src}
                          alt=""
                          fill
                          sizes="(min-width: 768px) 45vw, 90vw"
                          className="object-cover transition-transform duration-500 motion-safe:hover:scale-[1.03]"
                        />
                      </div>
                      <span
                        aria-hidden
                        className="absolute right-5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-bordo bg-off-white text-bordo"
                      >
                        →
                      </span>
                    </div>
                  </Link>
                )}
                <div
                  className={`moldura col-span-4 p-8 md:p-12 ${capa ? "md:col-span-6" : "md:col-span-8 md:col-start-3"} ${invertido ? "md:col-start-1 md:row-start-1" : "md:col-start-7"}`}
                >
                  <Link href={`/projetos/${c.slug}`} className="block underline-offset-8 hover:underline">
                    <TituloDuplo
                      como="h3"
                      script={script}
                      serifa={serifa}
                      className="text-[clamp(2.25rem,6vw,4.25rem)]"
                    />
                  </Link>
                  <p className="mt-6 text-xs uppercase tracking-widest">{c.rotulo}</p>
                  <p className="mt-4 max-w-md">{c.resumo}</p>
                  <p className="mt-4 max-w-md">
                    <span className="sr-only">Meu papel: </span>
                    {c.papel}
                  </p>
                  <Link
                    href={`/projetos/${c.slug}`}
                    className="mt-6 inline-block py-2 text-sm underline underline-offset-4 hover:text-vinho"
                  >
                    Ver o projeto {c.titulo}
                  </Link>
                </div>
                {(todasAsImagens(c).length > 1 || (c.videos?.length ?? 0) > 0) && (
                  <FaixaTrabalho
                    titulo={c.titulo}
                    midia={todasAsImagens(c)}
                    videos={c.videos}
                    ampliar={(c.ensaios ?? []).some((e) => e.ampliar)}
                  />
                )}
              </Revelar>
              <Listras altura="clamp(1rem, 3vh, 1.75rem)" />
            </li>
          );
        })}
      </ol>
    </section>
  );
}
