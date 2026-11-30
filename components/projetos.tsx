import Link from "next/link";
import { cases, todasAsImagens } from "@/content/cases";
import { Revelar } from "./revelar";
import { FaixaTrabalho } from "./faixa-trabalho";
import { CartaoSlides } from "./cartao-slides";
import { PostsRevista } from "./posts-revista";
import { TituloDuplo, partesDoTitulo } from "./titulo-duplo";

// Seção Projetos exatamente como no Canva da Nicole:
// - faixa de abertura "Projetos / Onde ideias ganham identidade, propósito e impacto.";
// - projetos com cartão de capa (setinha que passa os slides) à esquerda e cartão com moldura à direita;
// - projetos de fotografia: título e texto no topo e a fileira de fotos embaixo.
export function Projetos() {
  return (
    <section id="projetos" aria-labelledby="projetos-titulo" className="relative">
      <div className="grid-editorial py-14 text-center md:py-20">
        <div className="col-span-full">
          <h2 id="projetos-titulo" className="titulo-script text-[clamp(4rem,14vw,8.5rem)] leading-none">
            Projetos
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-titulo text-xl font-medium md:text-3xl">
            Onde ideias ganham identidade, propósito e impacto.
          </p>
        </div>
      </div>

      <ol>
        {cases.map((c) => {
          const [script, serifa] = partesDoTitulo(c);
          const textos = c.textoCanva ?? [c.rotulo, c.resumo, c.papel];
          const imagens = todasAsImagens(c);
          const titulo = (
            <TituloDuplo
              como="h3"
              script={script}
              serifa={serifa}
              className="text-[clamp(2.25rem,6vw,4.5rem)]"
            />
          );
          const corpo = (
            <div className="mt-6 space-y-4 max-w-md">
              {textos.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          );
          // A linha "Abrir o projeto" leva à página do projeto; fica em todos os formatos.
          const abrir = (
            <Link
              href={`/projetos/${c.slug}`}
              className="mt-5 inline-block text-sm underline underline-offset-4 hover:text-vinho"
            >
              Abrir o projeto {c.titulo}
            </Link>
          );

          if (c.formato === "posts" && c.ensaios) {
            const ids = ["fotografia-de-moda", "brasil-identidade", "tabuleiro", "transicao", "sindrome"];
            const posts = ids.map((id) => c.ensaios!.find((e) => e.id === id)).filter((e): e is NonNullable<typeof e> => !!e);
            const ac = c.artigoCanva;
            const capa = ac && c.ensaios.find((e) => e.id === ac.capaEnsaio);
            const paginas = ac && c.ensaios.find((e) => e.id === ac.paginasEnsaio);
            return (
              <li key={c.slug}>
                <Revelar className="grid-editorial items-start gap-y-6 py-12 md:py-20">
                  <div className="col-span-4 md:col-span-5">{titulo}</div>
                  <div className="col-span-4 md:col-span-6 md:col-start-7 [&>div]:mt-0">
                    {corpo}
                    {abrir}
                  </div>
                  <PostsRevista
                    posts={posts}
                    artigo={ac && capa && paginas ? { titulo: ac.titulo, texto: ac.texto, capa, paginas } : undefined}
                  />
                </Revelar>
              </li>
            );
          }
          if (c.formato === "faixa") {
            return (
              <li key={c.slug}>
                <Revelar className="grid-editorial items-start gap-y-6 py-12 md:py-20">
                  <div className="col-span-4 md:col-span-5">{titulo}</div>
                  <div className="col-span-4 md:col-span-6 md:col-start-7 [&>div]:mt-0">
                    {corpo}
                    {abrir}
                  </div>
                  <FaixaTrabalho titulo={c.titulo} midia={imagens} />
                </Revelar>
              </li>
            );
          }
          return (
            <li key={c.slug}>
              <Revelar className="listras-fundo">
                <div className="grid-editorial items-center gap-y-8 py-12 md:py-20">
                  <div className="col-span-4 md:col-span-6">
                    <CartaoSlides
                      titulo={c.titulo}
                      href={`/projetos/${c.slug}`}
                      midia={imagens}
                      videos={c.videos}
                    />
                  </div>
                  <div className="moldura col-span-4 p-8 md:col-span-5 md:col-start-8 md:p-12">
                    {titulo}
                    {corpo}
                  </div>
                </div>
              </Revelar>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
