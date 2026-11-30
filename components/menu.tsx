import { site } from "@/content/site";

export function Menu() {
  return (
    <nav
      aria-label="Principal"
      className="col-span-full flex items-center justify-between border-b border-areia py-5 text-sm"
    >
      <span className="font-titulo text-base">{site.nome}</span>
      <ul className="flex gap-6">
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
