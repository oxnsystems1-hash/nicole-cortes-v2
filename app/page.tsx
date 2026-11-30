import { Abertura } from "@/components/abertura";
import { site } from "@/content/site";
import { projetos, sobre } from "@/content/sobre";

export default function Home() {
  return (
    <main id="conteudo">
      <Abertura />

      <section id="sobre" className="grid-editorial py-24 md:py-40">
        <h2 className="titulo-secao col-span-4 md:col-span-5">{sobre.titulo}</h2>
        <div className="col-span-4 mt-8 space-y-5 md:col-span-5 md:col-start-8 md:mt-0">
          {sobre.paragrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="border-t border-areia pt-4 text-sm">{sobre.pendente}</p>
        </div>
      </section>

      <section id="projetos" className="grid-editorial py-24 md:py-40">
        <h2 className="titulo-secao col-span-4 md:col-span-5">{projetos.titulo}</h2>
        <p className="col-span-4 mt-6 text-sm md:col-span-5 md:col-start-8 md:mt-0">
          {projetos.pendente}
        </p>
      </section>

      <section id="contato" className="grid-editorial pb-40 pt-24 md:pt-40">
        <h2 className="titulo-secao col-span-4 md:col-span-5">Contato</h2>
        <ul className="col-span-4 mt-8 space-y-3 md:col-span-5 md:col-start-8 md:mt-0">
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
      </section>
    </main>
  );
}
