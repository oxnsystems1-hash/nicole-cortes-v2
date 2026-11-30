import { servicos } from "@/content/servicos";
import { Revelar } from "./revelar";

export function Servicos() {
  return (
    <section id="servicos" aria-labelledby="servicos-titulo" className="py-24 md:py-40">
      <div className="grid-editorial">
        <h2 id="servicos-titulo" className="titulo-secao col-span-4 md:col-span-5">
          {servicos.titulo}
        </h2>
        <p className="col-span-4 mt-6 max-w-md md:col-span-5 md:col-start-8 md:mt-0">
          {servicos.paraQuem}
        </p>
      </div>
      <ol className="mt-12 md:mt-20">
        {servicos.itens.map((item, i) => (
          <li key={item} className="border-t border-areia last:border-b">
            <Revelar className="grid-editorial items-baseline py-6 md:py-8">
              <span
                aria-hidden
                className="col-span-1 font-titulo text-2xl text-vinho md:col-span-2 md:text-4xl"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="col-span-3 font-titulo text-2xl md:col-span-8 md:text-4xl">{item}</p>
            </Revelar>
          </li>
        ))}
      </ol>
    </section>
  );
}
