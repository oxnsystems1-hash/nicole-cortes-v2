import type { Video } from "@/content/cases";

// Vídeos comprimidos, com poster, sem autoplay e sem carregar antes do clique (preload="none").
// A descrição fica em texto no HTML para quem não assiste.
export function VideosProjeto({ videos }: { videos: Video[] }) {
  return (
    <div className="col-span-full mt-12 md:mt-16">
      <h3 className="font-titulo text-3xl md:text-4xl">Vídeos</h3>
      <ul className="mt-6 grid gap-10 md:grid-cols-2 md:gap-8">
        {videos.map((v) => (
          <li key={v.src}>
            <video
              controls
              playsInline
              preload="none"
              poster={v.poster}
              width={v.largura}
              height={v.altura}
              aria-label={v.titulo}
              className="mx-auto block h-auto w-full max-w-[calc(70vh*9/16)] bg-areia"
              style={{ aspectRatio: `${v.largura} / ${v.altura}` }}
            >
              <source src={v.src} type="video/mp4" />
              {v.descricao}
            </video>
            <p className="mt-3 text-sm font-medium">{v.titulo}</p>
            <p className="mt-1 text-sm">{v.descricao}</p>
            <p className="mt-1 text-xs uppercase tracking-widest">{v.credito}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
