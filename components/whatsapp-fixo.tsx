import { site } from "@/content/site";

export function WhatsappFixo() {
  return (
    <a
      href={site.contato.whatsappLink}
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-carvao px-5 py-3 text-sm font-medium text-off-white focus-visible:outline-off-white focus-visible:outline-offset-0 focus-visible:ring-4 focus-visible:ring-vinho transition-transform hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100 md:bottom-8 md:right-8"
    >
      <span aria-hidden className="h-2 w-2 rounded-full bg-vinho ring-1 ring-off-white" />
      Falar no WhatsApp
    </a>
  );
}
