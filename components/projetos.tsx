import { cases, todasAsImagens } from "@/content/cases";
import { Listras } from "./listras";
import { Revelar } from "./revelar";
import { FaixaTrabalho } from "./faixa-trabalho";
import { CartaoSlides } from "./cartao-slides";
import { TituloDuplo, partesDoTitulo } from "./titulo-duplo";

// Seção Projetos exatamente como no Canva da Nicole:
// - faixa de abertura "Projetos / Onde ideias ganham identidade, propósito e impacto.";
// - projetos com cartão de capa (setinha que passa os slides) à esquerda e cartão com moldura à direita;
// - projetos de fotografia: título e texto no topo e a fileira de fotos embaixo.
export function Projetos() {
  return (
    <section id="projetos" aria-labelledby="projetos-titulo" className="relative">
      <Listras altura="clamp(3rem, 9vh, 6rem)" />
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
      <Listras altura="clamp(3rem, 9vh, 6rem)" />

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

          if (c.formato === "faixa") {
            return (
              <li key={c.slug}>
                <Revelar className="grid-editorial items-start gap-y-6 py-12 md:py-20">
                  <div className="col-span-4 md:col-span-5">{titulo}</div>
                  <div className="col-span-4 md:col-span-6 md:col-start-7 [&>div]:mt-0">{corpo}</div>
                  <FaixaTrabalho titulo={c.titulo} midia={imagens} />
                </Revelar>
                <Listras altura="clamp(1rem, 3vh, 1.75rem)" />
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
