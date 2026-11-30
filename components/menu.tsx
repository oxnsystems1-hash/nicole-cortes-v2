import { site } from "@/content/site";

// Menu como no Canva: nome à esquerda, seções ao centro e Instagram à direita.
export function Menu() {
  return (
    <nav
      aria-label="Principal"
      className="col-span-full flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4 text-sm"
    >
      <a href="#abertura" className="font-titulo text-xl text-bordo md:text-2xl">
        Portifólio
      </a>
      <ul className="order-3 flex uppercase w-full justify-between sm:order-none sm:w-auto sm:gap-8">
        {site.menu.map((item) => (
          <li key={item.href}>
            <a href={item.href} className="underline-offset-4 hover:text-vinho hover:underline">
              {item.rotulo}
            </a>
          </li>
        ))}
      </ul>
      <a
        href={site.contato.instagramLink}
        className="italic underline underline-offset-4 hover:text-vinho"
      >
        {site.contato.instagramUsuario}
      </a>
    </nav>
  );
}
