import Link from "next/link";
import { cases } from "@/content/cases";

// Segue a história: leva ao próximo projeto (e, no último, volta ao início da lista).
export function ProximoProjeto({ slug }: { slug: string }) {
  const i = cases.findIndex((c) => c.slug === slug);
  const proximo = cases[(i + 1) % cases.length];
  const ultimo = i === cases.length - 1;
  return (
    <nav aria-label="Próximo projeto" className="grid-editorial border-t border-areia py-16 md:py-24">
      <p className="col-span-4 text-xs uppercase tracking-widest md:col-span-12">
        {ultimo ? "Fim dos projetos · recomeçar" : `Projeto ${String(i + 2).padStart(2, "0")} de ${String(cases.length).padStart(2, "0")}`}
      </p>
      <Link
        href={`/projetos/${proximo.slug}`}
        className="col-span-4 mt-4 font-titulo text-4xl underline-offset-8 hover:text-vinho hover:underline md:col-span-12 md:text-7xl"
      >
        {proximo.titulo} <span aria-hidden>→</span>
      </Link>
      <p className="col-span-4 mt-3 max-w-xl text-sm md:col-span-12">{proximo.resumo}</p>
    </nav>
  );
}
