import { site } from "@/content/site";

export function Menu() {
  return (
    <nav
      aria-label="Principal"
      className="col-span-full flex items-center justify-between border-b border-areia py-5 text-sm"
    >
      <span className="hidden font-titulo text-base sm:inline">{site.nome}</span>
      <ul className="flex w-full justify-between sm:w-auto sm:gap-6">
        {site.menu.map((item) => (
          <li key={item.href}>
            <a href={item.href} className="underline-offset-4 hover:text-vinho hover:underline">
              {item.rotulo}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
