// Numeração editorial dentro de um círculo (elementos de identidade da direção de arte).
export function NumeroCirculo({
  n,
  escuro = false,
  className = "",
}: {
  n: string;
  escuro?: boolean;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border text-xs tracking-widest ${
        escuro ? "border-areia text-areia" : "border-vinho text-vinho"
      } ${className}`}
    >
      {n}
    </span>
  );
}
