import Image from "next/image";
import { Abertura } from "@/components/abertura";
import { Capitulo, Ponte } from "@/components/capitulo";
import { Fio } from "@/components/fio";
import { Projetos } from "@/components/projetos";
import { Revelar } from "@/components/revelar";
import { Servicos } from "@/components/servicos";
import { capitulos } from "@/content/historia";
import { convite, mostrarPendentes, site } from "@/content/site";
import { fotosSobre, sobre } from "@/content/sobre";

const contatos = [
  { rotulo: "WhatsApp", texto: site.contato.whatsappExibicao, href: site.contato.whatsappLink },
  { rotulo: "Instagram", texto: site.contato.instagramUsuario, href: site.contato.instagramLink },
  { rotulo: "E-mail", texto: site.contato.email, href: `mailto:${site.contato.email}` },
];

export default function Home() {
  const [principal, secundaria] = fotosSobre.midia;
  return (
    <>
      <main id="conteudo">
        <Fio>
          <Abertura />

          <section
            id="sobre"
            aria-labelledby="sobre-titulo"
            className="relative pb-8 pt-24 md:pb-16 md:pt-40"
          >
            <div className="grid-editorial items-start">
              <div className="col-span-4 md:col-span-6 md:col-start-7 md:row-start-1">
                <Capitulo
                  n={capitulos.sobre.n}
                  titulo={capitulos.sobre.titulo}
                  h2={sobre.titulo}
                  h2Id="sobre-titulo"
                />
              </div>

              <Revelar className="relative col-span-3 mt-10 md:sticky md:top-24 md:col-span-4 md:col-start-1 md:row-span-2 md:row-start-1 md:mt-0">
                <div className="relative aspect-[4/5] overflow-hidden bg-areia">
                  <Image
                    src={principal.src}
                    alt={principal.alt}
                    fill
                    sizes="(min-width: 768px) 30vw, 75vw"
                    className="object-cover grayscale"
                  />
                </div>
                <div className="absolute -bottom-8 -right-4 w-[42%] rotate-3 border-4 border-off-white bg-areia md:-right-10">
                  <div className="relative aspect-[3/4]">
                    <Image
                      src={secundaria.src}
                      alt={secundaria.alt}
                      fill
                      sizes="(min-width: 768px) 24vw, 60vw"
                      className="object-cover object-[48%_center]"
                    />
                  </div>
                </div>
              </Revelar>

              <div className="col-span-4 mt-16 max-w-xl space-y-5 md:col-span-6 md:col-start-7 md:row-start-2 md:mt-8">
                {sobre.paragrafos.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {mostrarPendentes && (
                  <p className="border-t border-areia pt-4 text-sm">{sobre.pendente}</p>
                )}
              </div>
            </div>
            <Ponte texto={capitulos.sobre.ponte} />
          </section>

          <Projetos />

          <Servicos />

          <section
            id="contato"
            aria-labelledby="contato-titulo"
            className="relative pb-24 pt-24 md:pb-32 md:pt-40"
          >
            <div className="grid-editorial items-start">
              <div className="col-span-4 md:col-span-5">
                <Capitulo
                  n={capitulos.contato.n}
                  titulo={capitulos.contato.titulo}
                  h2="Contato"
                  h2Id="contato-titulo"
                />
              </div>
              <p className="col-span-4 mt-6 font-titulo text-2xl italic md:col-span-6 md:col-start-7 md:mt-0 md:text-4xl">
                {convite}
              </p>
            </div>

            <ul className="grid-editorial mt-12 md:mt-20">
              {contatos.map((c) => (
                <li key={c.rotulo} className="col-span-4 border-t border-areia py-5 md:col-span-4">
                  <p className="text-xs uppercase tracking-widest">{c.rotulo}</p>
                  <a
                    href={c.href}
                    aria-label={`${c.rotulo} ${c.texto}`}
                    className="mt-2 block break-words font-titulo text-2xl underline-offset-8 hover:text-vinho hover:underline md:text-3xl"
                  >
                    {c.texto}
                  </a>
                </li>
              ))}
            </ul>

            <Revelar className="grid-editorial mt-20 md:mt-32">
              <p
                aria-hidden
                className="titulo-principal col-span-full flex items-center gap-4 md:gap-8"
              >
                <span>
                  Nicole <span className="italic">Côrtes</span>
                </span>
                <span className="inline-block h-6 w-6 shrink-0 rounded-full bg-vinho md:h-12 md:w-12" />
              </p>
            </Revelar>
          </section>
        </Fio>
      </main>

      <footer className="grid-editorial border-t border-areia pb-24 pt-8 text-sm">
        <p className="col-span-4 md:col-span-6">
          © 2026 {site.nomeCompleto}. {site.cidade}.
        </p>
        <ul className="col-span-4 mt-3 flex flex-wrap gap-x-6 gap-y-2 md:col-span-6 md:mt-0 md:justify-end">
          {contatos.map((c) => (
            <li key={c.rotulo}>
              <a className="underline-offset-4 hover:text-vinho hover:underline" href={c.href}>
                {c.rotulo}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </>
  );
}
