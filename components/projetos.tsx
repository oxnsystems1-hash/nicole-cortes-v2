import Image from "next/image";
import Link from "next/link";
import { cases, capaDoCase, todasAsImagens } from "@/content/cases";
import { capitulos } from "@/content/historia";
import { Capitulo, Ponte } from "./capitulo";
import { Revelar } from "./revelar";
import { FaixaTrabalho } from "./faixa-trabalho";

export function Projetos() {
  return (
    <section
      id="projetos"
      aria-labelledby="projetos-titulo"
      className="secao-escura relative bg-carvao py-24 text-off-white md:py-40"
    >
      <div className="grid-editorial">
        <div className="col-span-4 md:col-span-5">
          <Capitulo
            n={capitulos.projetos.n}
            titulo={capitulos.projetos.titulo}
            h2="Projetos"
            h2Id="projetos-titulo"
            escuro
          />
        </div>
        <p className="col-span-4 mt-6 text-sm md:col-span-5 md:col-start-8 md:mt-0">
          Cada projeto traz o tipo de trabalho e o papel que tive.
        </p>
      </div>

      <ol className="mt-12 md:mt-20">
        {cases.map((c, i) => (
          <li key={c.slug} className="border-t border-off-white/25 last:border-b">
            <Revelar className="grid-editorial items-start py-8 md:py-12">
              <span
                aria-hidden
                className="col-span-4 font-titulo text-4xl text-areia md:col-span-2 md:text-6xl"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="col-span-4 mt-2 md:col-span-6 md:mt-0">
                <h3 className="font-titulo text-3xl md:text-5xl">
                  <Link
                    href={`/projetos/${c.slug}`}
                    className="underline-offset-8 hover:underline"
                  >
                    {c.titulo}
                  </Link>
                </h3>
                <p className="mt-3 text-xs uppercase tracking-widest">{c.rotulo}</p>
                <p className="mt-4 max-w-xl">{c.resumo}</p>
                <p className="mt-3 max-w-xl text-sm">
                  <span className="font-medium">Meu papel: </span>
                  {c.papel}
                </p>
              </div>
              {(() => {
                const capa = capaDoCase(c);
                if (!capa) return null;
                // A capa mantém a proporção real da imagem (slide 16:9, pôster vertical etc.), sem cortar.
                return (
                  <Link
                    href={`/projetos/${c.slug}`}
                    tabIndex={-1}
                    aria-hidden
                    className="col-span-4 mt-6 block md:col-span-4 md:mt-0"
                  >
                    <div
                      className="relative mx-auto max-h-[520px] overflow-hidden bg-off-white/10"
                      style={{ aspectRatio: `${capa.largura} / ${capa.altura}`, maxWidth: `${Math.round(520 * (capa.largura / capa.altura))}px` }}
                    >
                      <Image
                        src={capa.src}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 33vw, 90vw"
                        className="object-cover transition-transform duration-500 motion-safe:hover:scale-[1.03]"
                      />
                    </div>
                  </Link>
                );
              })()}
              {(todasAsImagens(c).length > 1 || (c.videos?.length ?? 0) > 0) && (
                <FaixaTrabalho
                  titulo={c.titulo}
                  midia={todasAsImagens(c)}
                  videos={c.videos}
                  ampliar={(c.ensaios ?? []).some((e) => e.ampliar)}
                  escuro
                />
              )}
            </Revelar>
          </li>
        ))}
      </ol>
      <Ponte texto={capitulos.projetos.ponte} escuro />
    </section>
  );
}
