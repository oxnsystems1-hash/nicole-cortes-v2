import Image from "next/image";
import { servicos } from "@/content/servicos";
import { ensaiosFotografia } from "@/content/fotografia";
import { Listras } from "./listras";
import { Revelar } from "./revelar";

// Especialidade (o que posso criar para você): seção bordô com a foto de Brasília, como no Canva.
export function Servicos() {
  const brasilia = ensaiosFotografia.find((e) => e.id === "brasilia")?.midia[0];
  return (
    <section
      id="servicos"
      aria-labelledby="servicos-titulo"
      className="secao-escura relative bg-bordo text-off-white"
    >
      <Listras altura="clamp(1.5rem, 4vh, 3rem)" inv />
      {brasilia && (
        <div className="grid-editorial pt-10">
          <div className="relative col-span-full aspect-[21/8] overflow-hidden rounded-[2rem] border-4 border-off-white">
            <Image
              src={brasilia.src}
              alt={brasilia.alt}
              fill
              sizes="(min-width: 768px) 88vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      )}
      <div className="grid-editorial items-start gap-y-8 py-14 md:py-20">
        <Revelar className="col-span-4 md:col-span-5">
          <h2 id="servicos-titulo" className="leading-none">
            <span className="block font-script text-[clamp(3rem,9vw,5.5rem)]">Especialidade</span>{" "}
            <span className="block font-titulo text-2xl font-medium md:text-4xl">
              o que posso criar para você.
            </span>
          </h2>
        </Revelar>
        <p className="col-span-4 max-w-xl md:col-span-6 md:col-start-7">{servicos.paraQuem}</p>
      </div>
      <ul className="grid-editorial gap-y-3 pb-14 md:pb-20">
        {servicos.itens.map((item) => (
          <li
            key={item}
            className="col-span-4 border-t border-off-white/40 pt-3 font-titulo text-xl md:col-span-6 md:text-2xl"
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
