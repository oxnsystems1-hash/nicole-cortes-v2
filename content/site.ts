// Dados do site. Fatos de docs/contexto.md; nada inventado.
export const site = {
  nome: "Nicole Côrtes",
  nomeCompleto: "Nicole de Souza Côrtes",
  frase:
    "Acredito no poder das ideias para construir narrativas, criar conexões e gerar impacto.",
  cidade: "Brasília, DF",
  // PENDENTE: domínio definitivo (Brenno). Defina NEXT_PUBLIC_SITE_URL na Vercel.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  contato: {
    whatsappExibicao: "(61) 99237-3663",
    whatsappLink: "https://wa.me/5561992373663",
    instagramUsuario: "@nic_cortes_",
    instagramLink: "https://www.instagram.com/nic_cortes_/",
    email: "nicoledscortes@gmail.com",
    // LinkedIn e Behance: não informados.
  },
  menu: [
    { rotulo: "Home", href: "#abertura" },
    { rotulo: "Sobre", href: "#sobre" },
    { rotulo: "Projetos", href: "#projetos" },
    { rotulo: "Especialidade", href: "#servicos" },
    { rotulo: "Contato", href: "#contato" },
  ],
  // Foto original, com fundo (pedido da Nicole: a versão recortada não ficou boa).
  fotoAbertura: {
    src: "/images/nicole-original.jpg",
    largura: 1920,
    altura: 1080,
    alt: "Retrato de Nicole Côrtes: cabelo cacheado escuro e longo, olhar direto para a câmera e sorriso discreto.",
  },
} as const;

// Avisos PENDENTE visíveis na página. Ficam escondidos por padrão; defina NEXT_PUBLIC_MOSTRAR_PENDENTES=1 para exibir.
export const mostrarPendentes = process.env.NEXT_PUBLIC_MOSTRAR_PENDENTES === "1";

// Convite do Contato: rascunho, precisa da aprovação da Nicole.
export const convite = "Tem uma marca, uma ideia ou um projeto em mente? Vamos conversar.";
