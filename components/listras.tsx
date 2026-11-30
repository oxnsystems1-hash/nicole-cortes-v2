import type { CSSProperties } from "react";

// Faixa decorativa de listras verticais (identidade do portfólio da Nicole no Canva).
// Desenhada em CSS, sem imagem de terceiros. `inv` troca as cores (para fundo bordô).
export function Listras({
  altura = "4rem",
  inv = false,
  className = "",
}: {
  altura?: string;
  inv?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      data-listras
      className={`listras ${inv ? "listras-inv" : ""} ${className}`}
      style={{ "--h": altura } as CSSProperties}
    />
  );
}
