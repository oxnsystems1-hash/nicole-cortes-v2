import Image from "next/image";
import { Abertura } from "@/components/abertura";
import { Listras } from "@/components/listras";
import { Projetos } from "@/components/projetos";
import { Revelar } from "@/components/revelar";
import { Servicos } from "@/components/servicos";
import { TituloDuplo } from "@/components/titulo-duplo";
import { mostrarPendentes, site } from "@/content/site";
import { fotosSobre, sobre } from "@/content/sobre";

const contatos = [
  { rotulo: "Número", texto: site.contato.whatsappExibicao, href: site.contato.whatsappLink, nome: "WhatsApp" },
  { rotulo: "Instagram", texto: site.contato.instagramUsuario, href: site.contato.instagramLink, nome: "Instagram" },
  { rotulo: "E-mail", texto: site.contato.email, href: `mailto:${site.contato.email}`, nome: "E-mail" },
];

export default function Home() {
  // Foto do Sobre como no Canva: autorretrato com papel de parede floral.
  const foto = fotosSobre.midia[fotosSobre.midia.length - 1];
  return (
    <>
      <main id="conteudo">
        <Abertura />

        <section id="sobre" aria-labelledby="sobre-titulo" className="relative">
          <Listras altura="clamp(3rem, 9vh, 6rem)" />
          <div className="grid-editorial items-center gap-y-10 py-14 md:py-24">
            <Revelar className="col-span-4 md:col-span-7">
              <TituloDuplo
                script="Sobre"
                serifa="Mim"
                id="sobre-titulo"
                className="text-[clamp(3rem,9vw,6rem)]"
              />
              <div className="mt-8 max-w-2xl space-y-5">
                {sobre.paragrafos.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {mostrarPendentes && (
                  <p className="border-t border-areia pt-4 text-sm">{sobre.pendente}</p>
                )}
              </div>
            </Revelar>
            <Revelar className="col-span-4 md:col-span-4 md:col-start-9">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-areia md:aspect-[4/5]">
                <Image
                  src={foto.src}
                  alt={foto.alt}
                  fill
                  sizes="(min-width: 768px) 30vw, 90vw"
                  className="object-cover object-[60%_center]"
                />
              </div>
            </Revelar>
          </div>
          <Listras altura="clamp(3rem, 9vh, 6rem)" />
        </section>

        <Projetos />

        <Servicos />

        <section
          id="contato"
          aria-labelledby="contato-titulo"
          className="secao-escura relative bg-bordo text-off-white"
        >
          <Listras altura="clamp(3rem, 9vh, 6rem)" inv />
          <div className="grid-editorial py-16 text-center md:py-28">
            <Revelar className="col-span-full">
              <h2 id="contato-titulo" className="leading-none">
                <span className="block font-script text-[clamp(3.5rem,13vw,8rem)]">Obrigada!</span>{" "}
                <span className="mt-3 block font-titulo text-2xl font-medium md:mt-5 md:text-5xl">
                  Vamos criar algo memorável.
                </span>
              </h2>
            </Revelar>
            <ul className="col-span-full mt-12 grid gap-8 text-left md:mx-auto md:max-w-4xl md:grid-cols-3">
              {contatos.map((c) => (
                <li key={c.rotulo}>
                  <p className="text-xs uppercase tracking-widest">{c.rotulo}:</p>
                  <a
                    href={c.href}
                    aria-label={`${c.nome} ${c.texto}`}
                    className="mt-2 block break-words text-lg underline underline-offset-4 hover:opacity-80"
                  >
                    {c.texto}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <Listras altura="clamp(3rem, 9vh, 6rem)" inv />
        </section>
      </main>

      <footer className="grid-editorial pb-24 pt-8 text-sm">
        <p className="col-span-4 md:col-span-6">
          © 2026 {site.nomeCompleto}. {site.cidade}.
        </p>
        <ul className="col-span-4 mt-3 flex flex-wrap gap-x-6 gap-y-2 md:col-span-6 md:mt-0 md:justify-end">
          {contatos.map((c) => (
            <li key={c.rotulo}>
              <a className="underline-offset-4 hover:text-vinho hover:underline" href={c.href}>
                {c.nome}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </>
  );
}
