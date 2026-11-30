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
    { rotulo: "Sobre", href: "#sobre" },
    { rotulo: "Projetos", href: "#projetos" },
    { rotulo: "Contato", href: "#contato" },
  ],
  // Retrato recortado (fundo branco, fundido ao off-white por multiply) e original.
  fotoAbertura: {
    src: "/images/nicole-abertura.jpg",
    largura: 1920,
    altura: 1080,
    alt: "Retrato de Nicole Côrtes: cabelo cacheado escuro e longo, olhar direto para a câmera e sorriso discreto.",
  },
  fotoOriginal: "/images/nicole-original.jpg",
} as const;
