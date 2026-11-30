import type { Case } from "@/content/cases";

type Nivel = "h1" | "h2" | "h3";

// Título em dois tempos, como no Canva: a primeira palavra em script e o resto em serifa, levemente sobrepostos.
// O texto lido por leitores de tela e robôs é o título inteiro ("Casa madá").
export function TituloDuplo({
  script,
  serifa,
  como: Tag = "h2",
  id,
  claro = false,
  className = "",
}: {
  script: string;
  serifa: string;
  como?: Nivel;
  id?: string;
  claro?: boolean;
  className?: string;
}) {
  return (
    <Tag id={id} className={`leading-none ${className}`}>
      <span className={`titulo-script block text-[1.3em] ${claro ? "!text-off-white" : ""}`}>{script}</span>{" "}
      <span
        className={`-mt-[0.15em] ml-[0.5em] block font-titulo font-medium ${claro ? "text-off-white" : "text-bordo"}`}
      >
        {serifa}
      </span>
    </Tag>
  );
}

/** [script, serifa] de um projeto: o título definido no Canva ou a primeira palavra + o resto. */
export function partesDoTitulo(c: Pick<Case, "titulo" | "tituloDuplo">): [string, string] {
  if (c.tituloDuplo) return c.tituloDuplo;
  const [primeira, ...resto] = c.titulo.split(" ");
  return resto.length ? [primeira, resto.join(" ")] : [c.titulo, ""];
}
