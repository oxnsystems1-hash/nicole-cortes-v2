import type { Case } from "@/content/cases";

type Nivel = "h1" | "h2" | "h3";

// Título em dois tempos, como no Canva: uma palavra em script e a outra em serifa, levemente sobrepostas.
// Por padrão o script vem primeiro ("Casa madá"); com `serifaPrimeiro`, a serifa vem antes ("Sobre Mim", "Portifólio Nicole Côrtes").
// O texto lido por leitores de tela e robôs é o título inteiro.
export function TituloDuplo({
  script,
  serifa,
  como: Tag = "h2",
  id,
  claro = false,
  serifaPrimeiro = false,
  className = "",
}: {
  script: string;
  serifa: string;
  como?: Nivel;
  id?: string;
  claro?: boolean;
  serifaPrimeiro?: boolean;
  className?: string;
}) {
  const cor = claro ? "text-off-white" : "text-bordo";
  const noScript = (
    <span className={`titulo-script block text-[1.3em] ${claro ? "!text-off-white" : ""} ${serifaPrimeiro ? "-mt-[0.3em] ml-[0.5em]" : ""}`}>
      {script}
    </span>
  );
  const naSerifa = (
    <span className={`block text-balance font-titulo font-semibold ${cor} ${serifaPrimeiro ? "" : "-mt-[0.15em] ml-[0.5em]"}`}>
      {serifa}
    </span>
  );
  return (
    <Tag id={id} className={`leading-none ${className}`}>
      {serifaPrimeiro ? naSerifa : noScript} {serifaPrimeiro ? noScript : naSerifa}
    </Tag>
  );
}

/** [script, serifa] de um projeto: o título definido no Canva ou a primeira palavra + o resto. */
export function partesDoTitulo(c: Pick<Case, "titulo" | "tituloDuplo">): [string, string] {
  if (c.tituloDuplo) return c.tituloDuplo;
  const [primeira, ...resto] = c.titulo.split(" ");
  return resto.length ? [primeira, resto.join(" ")] : [c.titulo, ""];
}
