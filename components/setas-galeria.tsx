"use client";

// Setas discretas (só desktop) que rolam a faixa de fotos de um ensaio.
// O deslize suave é do navegador e vira salto direto com prefers-reduced-motion.
export function SetasGaleria({ faixaId, titulo }: { faixaId: string; titulo: string }) {
  function rolar(direcao: 1 | -1) {
    const el = document.getElementById(faixaId);
    if (!el) return;
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: direcao * el.clientWidth * 0.8,
      behavior: reduzido ? "auto" : "smooth",
    });
  }

  const classe =
    "h-11 w-11 rounded-full border border-carvao text-lg hover:bg-carvao hover:text-off-white";

  return (
    <div className="hidden shrink-0 gap-2 md:flex">
      <button
        type="button"
        onClick={() => rolar(-1)}
        aria-label={`${titulo}: fotos anteriores`}
        className={classe}
      >
        <span aria-hidden>←</span>
      </button>
      <button
        type="button"
        onClick={() => rolar(1)}
        aria-label={`${titulo}: próximas fotos`}
        className={classe}
      >
        <span aria-hidden>→</span>
      </button>
    </div>
  );
}
