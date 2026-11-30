import Link from "next/link";
import { cases } from "@/content/cases";
import { Revelar } from "./revelar";

export function Projetos() {
  return (
    <section id="projetos" aria-labelledby="projetos-titulo" className="py-24 md:py-40">
      <div className="grid-editorial">
        <h2 id="projetos-titulo" className="titulo-secao col-span-4 md:col-span-5">
          Projetos
        </h2>
        <p className="col-span-4 mt-6 text-sm md:col-span-5 md:col-start-8 md:mt-0">
          Cada projeto traz o papel que tive e o que ele é: acadêmico, em equipe ou outro.
        </p>
      </div>

      <ol className="mt-12 md:mt-20">
        {cases.map((c, i) => (
          <li key={c.slug} className="border-t border-areia last:border-b">
            <Revelar className="grid-editorial items-start py-8 md:py-12">
              <span
                aria-hidden
                className="col-span-4 font-titulo text-4xl text-vinho md:col-span-2 md:text-6xl"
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
                <Link
                  href={`/projetos/${c.slug}`}
                  aria-hidden
                  tabIndex={-1}
                  className="mt-5 inline-block py-2 text-sm underline underline-offset-4 hover:text-vinho"
                >
                  Ver o projeto {c.titulo}
                </Link>
              </div>
              <div
                className={`col-span-4 mt-6 flex aspect-[4/3] items-end bg-areia p-3 text-xs md:col-span-4 md:mt-0 ${
                  i % 2 ? "md:aspect-[3/4]" : "md:aspect-[16/9]"
                }`}
              >
                PENDENTE: imagens do projeto
              </div>
            </Revelar>
          </li>
        ))}
      </ol>
    </section>
  );
}
