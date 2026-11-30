import { Abertura } from "@/components/abertura";
import { Projetos } from "@/components/projetos";
import { convite, mostrarPendentes, site } from "@/content/site";
import { Servicos } from "@/components/servicos";
import { GaleriaEnsaio } from "@/components/galeria-ensaio";
import { fotosSobre, sobre } from "@/content/sobre";

export default function Home() {
  return (
    <>
    <main id="conteudo">
      <Abertura />

      <section id="sobre" aria-labelledby="sobre-titulo" className="grid-editorial py-24 md:py-40">
        <h2 id="sobre-titulo" className="titulo-secao col-span-4 md:col-span-5">{sobre.titulo}</h2>
        <div className="col-span-4 mt-8 space-y-5 md:col-span-5 md:col-start-8 md:mt-0">
          {sobre.paragrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {mostrarPendentes && (
            <p className="border-t border-areia pt-4 text-sm">{sobre.pendente}</p>
          )}
        </div>
        <div className="col-span-full mt-16 grid grid-cols-1">
          <GaleriaEnsaio ensaio={fotosSobre} />
        </div>
      </section>

      <Projetos />

      <Servicos />

      <section id="contato" aria-labelledby="contato-titulo" className="grid-editorial pb-40 pt-24 md:pt-40">
        <h2 id="contato-titulo" className="titulo-secao col-span-4 md:col-span-5">Contato</h2>
        <div className="col-span-4 mt-8 md:col-span-5 md:col-start-8 md:mt-0">
        <p className="mb-6 font-titulo text-2xl italic md:text-3xl">{convite}</p>
        <ul className="space-y-3">
          <li>
            WhatsApp: <a className="underline underline-offset-4 hover:text-vinho" href={site.contato.whatsappLink}>{site.contato.whatsappExibicao}</a>
          </li>
          <li>
            Instagram: <a className="underline underline-offset-4 hover:text-vinho" href={site.contato.instagramLink}>{site.contato.instagramUsuario}</a>
          </li>
          <li>
            E-mail: <a className="underline underline-offset-4 hover:text-vinho" href={`mailto:${site.contato.email}`}>{site.contato.email}</a>
          </li>
        </ul>
        </div>
      </section>
    </main>
    <Rodape />
    </>
  );
}

function Rodape() {
  return (
    <footer className="grid-editorial border-t border-areia py-8 text-sm">
      <p className="col-span-4 md:col-span-12">
        © 2026 {site.nomeCompleto}. {site.cidade}.
      </p>
    </footer>
  );
}
