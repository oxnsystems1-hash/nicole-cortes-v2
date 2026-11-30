import type { Metadata } from "next";
import Link from "next/link";
import { cases } from "@/content/cases";
import { site } from "@/content/site";
import { sobre } from "@/content/sobre";
import { servicos } from "@/content/servicos";
import { mostrarPendentes } from "@/content/site";

export const metadata: Metadata = {
  title: `Resumo em texto | ${site.nome}`,
  description: `Resumo em texto simples de ${site.nomeCompleto}: sobre, projetos e contato.`,
};

export default function SobreEmTexto() {
  return (
    <main id="conteudo" className="mx-auto max-w-2xl px-5 py-12">
      <h1 className="font-titulo text-4xl">{site.nomeCompleto}</h1>
      <p className="mt-2">{site.frase}</p>
      <p className="mt-2">Brasília, DF.</p>

      <h2 className="mt-10 font-titulo text-2xl">{sobre.titulo}</h2>
      {sobre.paragrafos.map((p) => (
        <p key={p} className="mt-3">
          {p}
        </p>
      ))}

      {mostrarPendentes && <p className="mt-4 text-sm">{sobre.pendente}</p>}

      <h2 className="mt-10 font-titulo text-2xl">Projetos</h2>
      {cases.map((c) => (
        <section key={c.slug} className="mt-6">
          <h3 className="font-titulo text-xl">
            <Link className="underline" href={`/projetos/${c.slug}`}>
              {c.titulo}
            </Link>
          </h3>
          <p>Tipo: {c.rotulo}.</p>
          <p>Meu papel: {c.papel}</p>
          {c.creditos.length > 0 && <p>Créditos: {c.creditos.join("; ")}.</p>}
          <p>{c.resumo}</p>
        </section>
      ))}

      <h2 className="mt-10 font-titulo text-2xl">{servicos.titulo}</h2>
      <p className="mt-3">{servicos.paraQuem}</p>
      <ul className="mt-3 list-disc space-y-1 pl-5">
        {servicos.itens.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h2 className="mt-10 font-titulo text-2xl">Contato</h2>
      <ul className="mt-3 space-y-1">
        <li>WhatsApp: <a className="underline" href={site.contato.whatsappLink}>{site.contato.whatsappExibicao}</a></li>
        <li>Instagram: <a className="underline" href={site.contato.instagramLink}>{site.contato.instagramUsuario}</a></li>
        <li>E-mail: <a className="underline" href={`mailto:${site.contato.email}`}>{site.contato.email}</a></li>
      </ul>
      <p className="mt-10"><Link className="underline" href="/">Voltar para a página inicial</Link></p>
    </main>
  );
}
