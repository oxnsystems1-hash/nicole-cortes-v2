import { NumeroCirculo } from "./numero-circulo";
import { Revelar } from "./revelar";

// Cabeçalho padrão de capítulo: nó no fio, número em círculo, "Capítulo N · título curto" e o h2.
// A seção que o usa precisa ser `relative` (o nó é posicionado nela).
export function Capitulo({
  n,
  titulo,
  h2,
  h2Id,
  escuro = false,
  className = "",
}: {
  n: string;
  titulo: string;
  h2: string;
  h2Id: string;
  escuro?: boolean;
  className?: string;
}) {
  return (
    <>
      {/* O nó fica fora do Revelar: o transform do GSAP viraria o ancestral de posicionamento. */}
      <span
        data-no
        aria-hidden
        className={`absolute left-[10px] top-[7.25rem] z-10 -ml-1.5 -mt-1.5 h-3 w-3 rounded-full ${escuro ? "bg-areia" : "bg-vinho"} ring-4 md:left-[3%] md:top-[11.25rem] ${
          escuro ? "ring-carvao" : "ring-off-white"
        }`}
      />
      <Revelar className={className}>
      <div className="flex items-center gap-3">
        <NumeroCirculo n={n} escuro={escuro} />
        <p className="text-xs uppercase tracking-widest">Capítulo {n} · {titulo}</p>
      </div>
      <h2 id={h2Id} className="titulo-secao mt-4">
        {h2}
      </h2>
      </Revelar>
    </>
  );
}

// Frase que liga um capítulo ao próximo.
export function Ponte({ texto, escuro = false }: { texto: string; escuro?: boolean }) {
  if (!texto) return null;
  return (
    <Revelar className="grid-editorial mt-20 md:mt-32">
      <p
        className={`col-span-4 font-titulo text-2xl italic md:col-span-8 md:col-start-5 md:text-5xl ${
          escuro ? "text-off-white" : ""
        }`}
      >
        {texto} <span aria-hidden className={escuro ? "text-areia" : "text-vinho"}>↓</span>
      </p>
    </Revelar>
  );
}
