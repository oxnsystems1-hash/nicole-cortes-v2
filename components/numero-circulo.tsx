// Numeração editorial dentro de um círculo vinho (elementos de identidade da direção de arte).
export function NumeroCirculo({ n, className = "" }: { n: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-vinho text-xs tracking-widest text-vinho ${className}`}
    >
      {n}
    </span>
  );
}
