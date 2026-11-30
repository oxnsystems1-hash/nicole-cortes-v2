import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cases, pegarCase } from "@/content/cases";
import { site } from "@/content/site";
import { Listras } from "@/components/listras";
import { TituloDuplo, partesDoTitulo } from "@/components/titulo-duplo";
import { GaleriaEnsaio } from "@/components/galeria-ensaio";
import { VideosProjeto } from "@/components/videos-projeto";
import { ProximoProjeto } from "@/components/proximo-projeto";

const slugsFotografia = new Set([
  "fotografia-de-moda",
  "ensaio-de-halloween",
  "projeto-vela-para-todos",
  "pijamas-infantis",
  "brasilia",
]);

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const c = pegarCase((await params).slug);
  if (!c) return {};
  return { title: `${c.titulo} | ${site.nome}`, description: c.resumo };
}

export default async function PaginaProjeto({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const c = pegarCase((await params).slug);
  if (!c) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: c.titulo,
    description: c.resumo,
    genre: c.rotulo,
    url: `${site.url}/projetos/${c.slug}`,
    // Em trabalho em equipe, ninguém é "criador" único: todos entram como colaboradores.
    ...(c.equipe
      ? { contributor: c.equipe.map((name) => ({ "@type": "Person", name })) }
      : c.criadoraUnica === false
        ? c.autores
          ? { contributor: c.autores.map((name) => ({ "@type": "Person", name })) }
          : {}
        : { creator: { "@type": "Person", name: site.nomeCompleto } }),
  };

  return (
    <main id="conteudo">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Listras altura="clamp(2rem, 6vh, 3.5rem)" />
      <div className="grid-editorial">
        <nav
          aria-label="Navegação do projeto"
          className="col-span-full flex items-center justify-between border-b border-areia py-5 text-sm"
        >
          <Link href="/" className="font-titulo text-base">
            {site.nome}
          </Link>
          <Link href="/#projetos" className="hover:text-vinho hover:underline underline-offset-4">
            Todos os projetos
          </Link>
        </nav>

        <header className="col-span-4 mt-12 md:col-span-8 md:mt-20">
          <p className="text-xs uppercase tracking-widest">{c.rotulo}</p>
          <TituloDuplo
            como="h1"
            script={partesDoTitulo(c)[0]}
            serifa={partesDoTitulo(c)[1]}
            className="mt-4 text-[clamp(3rem,11vw,7rem)]"
          />
        </header>

        {(c.ensaios && c.ensaios.length > 0) || (c.videos && c.videos.length > 0) ? (
          <section
            aria-labelledby="fotos-titulo"
            className="col-span-4 mt-10 md:col-span-full md:mt-16"
          >
            <h2 id="fotos-titulo" className="titulo-secao">
              {slugsFotografia.has(c.slug) ? "Fotos do projeto" : "Material do projeto"}
            </h2>
            <div className="mt-8 grid grid-cols-1">
              {c.ensaios?.map((e, i) => (
                <GaleriaEnsaio key={e.id} ensaio={e} primeira={i === 0} />
              ))}
              {c.videos && c.videos.length > 0 && <VideosProjeto videos={c.videos} />}
            </div>
          </section>
        ) : null}

        <section className="col-span-4 mt-12 md:col-span-5 md:mt-24">
          <h2 className="titulo-secao">Meu papel</h2>
          <p className="mt-4">{c.papel}</p>
          {c.creditos.length > 0 && (
            <>
              <h2 className="titulo-secao mt-10">Créditos</h2>
              <ul className="mt-4 space-y-1">
                {c.creditos.map((nome) => (
                  <li key={nome}>{nome}</li>
                ))}
              </ul>
            </>
          )}
        </section>

        <section className="col-span-4 mt-12 space-y-5 md:col-span-5 md:col-start-8 md:mt-24">
          <h2 className="titulo-secao">Sobre o projeto</h2>
          {c.descricao.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <h3 className="pt-4 font-titulo text-2xl">{c.destaques.titulo}</h3>
          <ul className="list-disc space-y-2 pl-5">
            {c.destaques.itens.map((it) => (
              <li key={it}>{it}</li>
            ))}
          </ul>
        </section>
      </div>

      {c.textos && c.textos.length > 0 && (
        <div className="grid-editorial pt-24">
          {c.textos.map((t) => (
            <article key={t.titulo} className="col-span-4 md:col-span-7 md:col-start-3">
              <h2 className="titulo-secao">{t.titulo}</h2>
              <p className="mt-3 text-xs uppercase tracking-widest">{t.credito}</p>
              <div className="mt-8 space-y-5">
                {t.paragrafos.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}

      <ProximoProjeto slug={c.slug} />

      <div className="grid-editorial pb-32 pt-8">
        <Link
          href="/#projetos"
          className="col-span-full text-sm underline underline-offset-4 hover:text-vinho"
        >
          Voltar para os projetos
        </Link>
      </div>
    </main>
  );
}
