// Cases do portfólio. Formato da skill `case-study`.
// Só fatos dos materiais da Nicole e de docs/contexto.md. Nada de resultados, clientes ou números não confirmados.
// `pendencias` é interno (não aparece no site): ver docs/envios-pendentes.md.

import { ensaiosFotografia } from "./fotografia";
import {
  ensaiosCasaMada,
  ensaiosCapivarinha,
  ensaiosOtherside,
  ensaiosPoster,
  ensaiosFword,
  ensaiosBrandbook,
  textosFword,
  textosBrandbook,
  videosCasaMada,
} from "./projetos-midia";

export type Midia = {
  src: string;
  alt: string;
  credito: string;
  autorizacaoImagem: "confirmada" | "pendente";
  /** Dimensões reais do arquivo, para reservar espaço (sem CLS). */
  largura: number;
  altura: number;
};

/** Grupo de fotos de um mesmo ensaio (usado na galeria da página do case). */
export type Ensaio = {
  id: string;
  titulo: string;
  descricao?: string;
  /** Imagens com texto (páginas, posts): cada uma abre em tamanho maior. */
  ampliar?: boolean;
  midia: Midia[];
};

/** Texto integral publicado em HTML (artigos, documentos). */
export type TextoCompleto = {
  titulo: string;
  credito: string;
  paragrafos: string[];
};

/** Vídeo comprimido, com poster e sem autoplay. */
export type Video = {
  src: string;
  poster: string;
  titulo: string;
  /** Descrição em texto do que o vídeo mostra (também para quem não assiste). */
  descricao: string;
  credito: string;
  autorizacaoImagem: "confirmada" | "pendente";
  largura: number;
  altura: number;
};

export type Case = {
  slug: string;
  titulo: string;
  /** Título em dois tempos como no Canva: [palavra em script, resto em serifa]. */
  tituloDuplo?: [string, string];
  /** Textos do cartão do projeto, exatamente como estão no Canva da Nicole (nada reescrito). */
  textoCanva?: string[];
  /** "faixa": projeto de fotografia, com a fileira de fotos (como no Canva). Padrão: cartão de capa com setas. */
  formato?: "cartao" | "faixa" | "posts";
  /** Revista: o artigo da Nicole (cartão com a capa e o parágrafo do Canva). */
  artigoCanva?: { titulo: string; texto: string; capaEnsaio: string; paginasEnsaio: string };
  /** Fora do portfólio da Nicole (ela tirou do Canva): não aparece na lista, no sitemap nem tem página. */
  oculto?: boolean;
  ano: string;
  rotulo: string;
  papel: string;
  creditos: string[];
  /** Só para trabalho em equipe: nomes das pessoas (usado no JSON-LD). */
  equipe?: string[];
  /** Pessoas creditadas como autoras de textos ou imagens do projeto (JSON-LD: contributor). */
  autores?: string[];
  /** false quando a Nicole não é a autora única do material (JSON-LD sem `creator`). */
  criadoraUnica?: boolean;
  resumo: string;
  descricao: string[];
  destaques: { titulo: string; itens: string[] };
  midia: Midia[];
  /** Galerias agrupadas por ensaio (cases de fotografia). */
  ensaios?: Ensaio[];
  videos?: Video[];
  textos?: TextoCompleto[];
  pendencias: string[];
};

/** Monta um projeto a partir de um ensaio de fotografia (cada ensaio é um projeto próprio). */
function caseDeEnsaio(
  id: string,
  d: {
    slug: string;
    rotulo: string;
    papel: string;
    tituloDuplo?: [string, string];
    textoCanva?: string[];
    formato?: "cartao" | "faixa" | "posts";
    /** Números (1, 2, 3...) das únicas fotos que entram, na ordem do slide da Nicole. Sem isso, entram todas. */
    selecionadas?: number[];
    oculto?: boolean;
    resumo: (fotos: number) => string;
    descricao: string[];
    pendencias: string[];
    criadoraUnica?: boolean;
    autores?: string[];
  },
): Case {
  const ensaio = ensaiosFotografia.find((e) => e.id === id);
  if (!ensaio) throw new Error(`Ensaio não encontrado: ${id}`);
  const midia = d.selecionadas ? d.selecionadas.map((i) => ensaio.midia[i - 1]) : ensaio.midia;
  const n = midia.length;
  return {
    slug: d.slug,
    titulo: ensaio.titulo,
    tituloDuplo: d.tituloDuplo,
    textoCanva: d.textoCanva,
    formato: d.formato,
    oculto: d.oculto,
    ano: "2025 e 2026",
    rotulo: d.rotulo,
    papel: d.papel,
    creditos: [],
    criadoraUnica: d.criadoraUnica,
    autores: d.autores,
    resumo: d.resumo(n),
    descricao: d.descricao,
    destaques: {
      titulo: "Sobre o ensaio",
      itens: [`${n} ${n === 1 ? "foto" : "fotos"}`, ...Array.from(new Set(midia.map((m) => m.credito)))],
    },
    midia: [],
    ensaios: [{ ...ensaio, descricao: undefined, midia }],
    pendencias: d.pendencias,
  };
}

const todosOsCases: Case[] = [
  {
    slug: "casa-mada",
    titulo: "Casa Madá",
    tituloDuplo: ["Casa", "madá"],
    textoCanva: ["Projeto Acadêmico para cliente real", "Diagnóstico e estratégia de comunicação oara uma pizzaria de fermentação natural em taguatinga.", "Participei na criação dos conteúdos organicos, planejamento, criação e edição."],
    ano: "2026",
    rotulo: "Projeto acadêmico para cliente real",
    papel:
      "Participei da criação dos conteúdos orgânicos, do planejamento, da criação e da edição. Todos os vídeos do projeto foram feitos por mim.",
    creditos: [],
    resumo:
      "Diagnóstico e estratégia de comunicação para uma pizzaria de fermentação natural em Taguatinga.",
    descricao: [
      "O material faz o diagnóstico da pizzaria: pizzas de longa fermentação e massa leve, sabores que mudam todo mês, atendimento acolhedor e pouca comunicação estruturada.",
      "A oportunidade identificada é transformar o processo artesanal em um dos pilares da comunicação, mostrando como as pizzas são feitas e explicando a fermentação.",
      "A proposta inclui objetivos de posicionamento, marketing orgânico, sugestões de plataformas de agendamento e um plano de conteúdo. O posicionamento parte da ideia de “casa de mãe” e da sensação de se sentir em casa.",
    ],
    destaques: {
      titulo: "O que o projeto traz",
      itens: [
        "Diagnóstico com pontos fortes e pontos fracos",
        "Objetivos: posicionamento, valor do produto, comunicação, fidelização e visibilidade local",
        "Sugestão de plataformas de agendamento (Tagme e Mesa Web)",
        "Plano de conteúdo: depoimento da proprietária, modo de preparo, vídeo de tendência, carrossel de sabores e post do evento do mês",
        "Texto de posicionamento da marca",
      ],
    },
    midia: [],
    ensaios: ensaiosCasaMada,
    videos: videosCasaMada,
    pendencias: [
      "Confirmar por escrito, se quiserem publicar, que a cliente ficou satisfeita e pediu ajuda em desenvolvimentos futuros. Por enquanto essa frase não está no site.",
    ],
  },
  {
    slug: "capivarinha",
    titulo: "Capivarinha",
    tituloDuplo: ["Estratégia", "capivarinha"],
    textoCanva: ["Projeto Acadêmico diciplina de tráfego pago.", "Plano de mídia paga de 30 dias para uma marca independente de ilustração e papelaria.", "Participei do planejamento, estratégia, criação do projeto."],
    ano: "2026",
    rotulo: "Projeto acadêmico, disciplina de tráfego pago",
    papel:
      "Participei do planejamento, da estratégia e da criação do projeto.",
    creditos: [],
    resumo:
      "Plano de mídia paga de 30 dias para uma marca independente de ilustração e papelaria.",
    descricao: [
      "Planejamento de uma estratégia de mídia paga para a Capivarinha, marca brasileira independente de ilustração e papelaria criativa, de Porto Alegre. O foco não é criar identidade visual nem novas peças, e sim estruturar como os materiais que a marca já usa podem entrar em campanhas de anúncios.",
      "A campanha proposta destaca os bottons sortidos em uma ideia inspirada nos blind boxes, produtos surpresa que despertam curiosidade e incentivam a coleção, com divulgação em Instagram e TikTok.",
      "Os investimentos são simulados: o material prevê um orçamento de R$ 10.000,00 em 30 dias, dividido entre Meta Ads, TikTok Ads e Google Ads. Não há resultados reais de campanha.",
    ],
    destaques: {
      titulo: "O que o projeto traz",
      itens: [
        "Diagnóstico, análise SWOT e análise de concorrência",
        "Estratégia por plataforma (Meta, TikTok e Google Ads)",
        "Campanha de bottons sortidos no estilo blind box",
        "Cronograma de 30 dias e investimento simulado",
        "Indicadores previstos: alcance, impressões, CPM, cliques, CTR, CPC, CPA e ROAS",
      ],
    },
    midia: [],
    ensaios: ensaiosCapivarinha,
    pendencias: [
      "Na página 'Resultado esperado' do PDF há o texto 'Corner Café' quase invisível no canto superior esquerdo (sobra de modelo). Avisar a Nicole.",
      "Confirmar se houve outras pessoas na autoria.",
    ],
  },
  {
    slug: "otherside",
    titulo: "Otherside",
    tituloDuplo: ["Otherside", "estratégia de marca"],
    textoCanva: ["Projeto Acadêmico em equipe.", "Brandbook de estratégia de marca de moda alternativa, feito em equipe de seis pessoas.", "Participei das pesquisa e reebranding da marca, analise de mercado e criação de posicionamento."],
    ano: "2026",
    rotulo: "Projeto acadêmico em equipe",
    papel: "Participei da pesquisa e do rebranding da marca, da análise de mercado e da criação do posicionamento, dentro de um trabalho dividido entre a equipe.",
    creditos: [
      "João Lucas Peixoto",
      "Mariane Teles",
      "Natan Barreto",
      "Nicole Côrtes",
      "Sarah de Castro",
      "Yasmin Gama",
    ],
    equipe: [
      "João Lucas Peixoto",
      "Mariane Teles",
      "Natan Barreto",
      "Nicole Côrtes",
      "Sarah de Castro",
      "Yasmin Gama",
    ],
    resumo:
      "Brandbook de estratégia de marca de moda alternativa, feito em equipe de seis pessoas.",
    descricao: [
      "Brandbook de estratégia de marca para a Otherside, uma marca de roupas que se apresenta como ferramenta de expressão e usa o manifesto “Inconforme-se”.",
      "O trabalho foi dividido entre as seis pessoas da equipe. Nicole participou da pesquisa e do rebranding da marca, da análise de mercado e da criação do posicionamento.",
    ],
    destaques: {
      titulo: "O que o brandbook traz",
      itens: [
        "Manifesto",
        "Análise de mercado e de concorrência",
        "Análise SWOT",
        "Missão, visão e valores",
        "Arquétipos e personas",
        "Identidade visual e paleta",
        "Ativações: campanha de lançamento em colaboração com uma plataforma de música, listening parties e pop-ups",
      ],
    },
    midia: [],
    ensaios: ensaiosOtherside,
    pendencias: [
      "O papel agora vem do Canva dela (pesquisa, rebranding, análise de mercado e posicionamento). No PDF, o nome de Mariane Teles aparece junto da lâmina de SWOT: não afirmar que a análise SWOT é dela até confirmar.",
      "Confirmar se é projeto acadêmico e se a marca é real ou criada pela equipe.",
      "Ano.",
    ],
  },
  {
    slug: "revista-f-word",
    titulo: "Revista F-word",
    tituloDuplo: ["Revista", "F-WORD"],
    formato: "posts",
    artigoCanva: {
      titulo: "Artigo",
      texto:
        "A moda brasileira possui características próprias que se destacam internacionalmente, como o uso de cores vibrantes, estampas tropicais e referências culturais nacionais. Assim, mesmo sofrendo influência externa, o Brasil também contribui para a diversidade da moda mundial. A crise da originalidade não significa o fim da criatividade, mas a transformação da moda em um sistema acelerado de referências, pertencimento e repetição digital.",
      capaEnsaio: "brasil-identidade",
      paginasEnsaio: "artigo",
    },
    textoCanva: ["Projeto Acadêmico e conteúdo editorial para @fwordbr", "Criação de marca e posts de moda e cultura para o instagram da revista, que levaram ao site com artigos completos.", "Participei criação da marca, e no design do instagram."],
    ano: "2026",
    rotulo: "Projeto acadêmico e conteúdo editorial para @fwordbr",
    papel:
      "Participei da criação da marca e do design do Instagram. Criei todos os posts publicados e escrevi o artigo “Brasil: mercado de moda sem identidade?”, publicado.",
    autores: ["Bianca Mei", "Duda Lucena", "Luke Xavier"],
    criadoraUnica: false,
    creditos: [
      "Post sobre o Met Gala e O Diabo Veste Prada 2: texto de Bianca Mei",
      "Post sobre Anitta e a era Equilibrium: texto de Duda Lucena",
      "Post sobre fotografia de moda: texto de Luke Xavier",
    ],
    resumo:
      "Criação de marca e posts de moda e cultura para o Instagram da revista, que levaram ao site com artigos completos.",
    descricao: [
      "Posts para o Instagram da revista F-word (@FWORDBR) que resumem artigos de moda e cultura pop e levam o leitor ao artigo completo no site.",
      "Os temas dos posts incluem o sistema da moda e o Met Gala, a fotografia de moda e a identidade da moda brasileira, além de um post que ensina a acessar o site.",
    ],
    destaques: {
      titulo: "Posts",
      itens: [
        "A moda como instrumento de posicionamento: Anitta e a era Equilibrium",
        "Síndrome de meia-noite em Paris: por que a geração Z está obcecada pelos anos 2000",
        "A moda virou tabuleiro de interesses financeiros",
        "Fotografia de moda nunca foi só sobre roupa",
        "O Brasil tem identidade?",
        "Como acessar o nosso site",
        "Artigo: Brasil: mercado de moda sem identidade?",
      ],
    },
    midia: [],
    ensaios: ensaiosFword,
    textos: textosFword,
    pendencias: [
      "Confirmar o link de publicação do artigo da Nicole antes de citá-lo.",
    ],
  },
  {
    slug: "brandbook-f-word",
    titulo: "Brandbook F-word",
    tituloDuplo: ["Brandbook", "F-WORD"],
    textoCanva: [
      "Brandbook da revista F-word: missão e propósito, tom e voz, moodboard, logo, paleta, tipografia e público-alvo.",
      "Participei criação da marca",
    ],
    ano: "2026",
    rotulo: "Projeto acadêmico: brandbook da marca da revista F-word",
    papel: "Participei da criação da marca.",
    creditos: [],
    criadoraUnica: false,
    resumo: "Brandbook (guia de marca) da revista F-word: missão e propósito, tom e voz, moodboard, logo, paleta, tipografia e público-alvo.",
    descricao: [
      "Brandbook da revista F-word (@FWORDBR): reúne missão e propósito, tom e voz, moodboard, logo e conceito, paleta de cores, tipografia e público-alvo da marca.",
      "A Nicole participou da criação da marca, como informou no portfólio dela.",
    ],
    destaques: {
      titulo: "O que o brandbook traz",
      itens: ["Missão e propósito", "Tom e voz", "Moodboard", "Logo e conceito", "Paleta", "Tipografia", "Público-alvo", "Do’s e dont’s"],
    },
    midia: [],
    ensaios: ensaiosBrandbook,
    textos: textosBrandbook,
    pendencias: [
      "O PDF não traz créditos de quem fez o brandbook; o papel vem do Canva da Nicole (participou da criação da marca). Confirmar o texto do cartão com ela.",
    ],
  },
  {
    slug: "poster-de-show",
    oculto: true,
    titulo: "Pôster de show",
    ano: "2026",
    rotulo: "Exercício acadêmico de anúncios",
    papel:
      "Participei de todas as etapas: planejamento, estratégia, criação e edição.",
    creditos: [],
    resumo: "Pôster de divulgação de show, em vermelho e bege.",
    descricao: [
      "Peça gráfica de divulgação de um show em Brasília, em vermelho e bege.",
    ],
    destaques: { titulo: "Peça", itens: ["Pôster de show em vermelho e bege"] },
    midia: [],
    ensaios: ensaiosPoster,
    pendencias: [
      "Confirmar se partiu de um modelo pronto (o arquivo se chama Red and Beige Bold Simple Music Concert Poster).",
    ],
  },
  caseDeEnsaio("moda", {
    slug: "fotografia-de-moda",
    tituloDuplo: ["Fotografia", "de moda"],
    selecionadas: [9, 12, 26, 14, 16],
    textoCanva: ["Projeto Acadêmico da matéria de Fotografia, o projeto tinha que ser desempenhado para que trabalhesse recursos basicos da fotografia como luzes e proporções."],
    formato: "faixa",
    rotulo: "Projeto acadêmico da matéria de Fotografia",
    papel:
      "Fotografei e participei de todas as etapas: planejamento, criação e edição. A modelo é uma colega de trabalho, que autorizou o uso das imagens.",
    resumo: () => "Projeto da matéria de Fotografia para trabalhar recursos básicos da fotografia, como luzes e proporções.",
    descricao: [
      "Ensaio de moda fotografado por Nicole. A modelo é uma colega de trabalho, que autorizou o uso das imagens.",
      "Nicole participou de todas as etapas: planejamento, criação, fotografia e edição das imagens.",
    ],
    pendencias: [],
  }),
  caseDeEnsaio("halloween", {
    slug: "ensaio-de-halloween",
    tituloDuplo: ["Ensaio", "halloween"],
    selecionadas: [5, 4, 2, 3, 6],
    textoCanva: ["Projeto Acadêmico da matéria de Fotografia em grupo para desenvolver um ensaio com o tema halloween, que escolhemos o personagem Tate Langdon numa versão mais fashion."],
    formato: "faixa",
    rotulo: "Projeto acadêmico da matéria de Fotografia, em grupo",
    papel: "Trabalho em conjunto: fiz a maquiagem e a edição das fotos.",
    resumo: () => "Ensaio em grupo com o tema Halloween, que escolheu o personagem Tate Langdon em uma versão mais fashion. Fiz a maquiagem e a edição das fotos.",
    descricao: [
      "Ensaio de Halloween feito em conjunto. Nicole ficou com a maquiagem e a edição das fotos.",
    ],
    pendencias: ["Quem fotografou, para creditar (o ensaio foi em conjunto)."],
    criadoraUnica: false,
    autores: ["Nicole Côrtes"],
  }),
  caseDeEnsaio("vela-para-todos", {
    slug: "projeto-vela-para-todos",
    tituloDuplo: ["Projeto", "vela para todos"],
    selecionadas: [9, 6, 8, 7, 10],
    textoCanva: ["Projeto Acadêmico da matéria de Fotografia que fotografei o projeto social \"vela para todos\", que incluia pessoas com deficiência no esporte."],
    formato: "faixa",
    rotulo: "Projeto acadêmico da matéria de Fotografia",
    papel: "Fotografei e participei de todas as etapas: planejamento, criação e edição.",
    resumo: () => "Fotografei o projeto social “vela para todos”, que incluía pessoas com deficiência no esporte.",
    descricao: [
      "Série de fotos do projeto vela para todos, fotografada por Nicole, que participou de todas as etapas: planejamento, criação e edição.",
    ],
    pendencias: [
      "Vídeo do projeto vela para todos: a Nicole o filmou e o fez (confirmado), mas o arquivo não está na pasta do Drive (só as 10 fotos). Enviar o vídeo para publicar, com a menção ao vídeo no papel.",
    ],
  }),
  caseDeEnsaio("pijamas-infantis", {
    slug: "pijamas-infantis",
    oculto: true,
    rotulo: "Ensaio fotográfico",
    papel: "Fotografei e participei de todas as etapas: planejamento, criação e edição.",
    resumo: (n) => `Ensaio de pijamas infantis fotografado por Nicole, com ${n} fotos.`,
    descricao: [
      "Ensaio de pijamas infantis fotografado por Nicole, que participou de todas as etapas: planejamento, criação e edição.",
    ],
    pendencias: [],
  }),
  caseDeEnsaio("brasilia", {
    slug: "brasilia",
    oculto: true,
    rotulo: "Fotografia",
    papel: "Fotografei e participei de todas as etapas: criação e edição.",
    resumo: () => "Fotografia de Brasília feita por Nicole.",
    descricao: ["Fotografia de Brasília feita por Nicole, que participou de todas as etapas: criação e edição."],
    pendencias: [],
  }),
];

/** Todas as imagens do case, na ordem (usado na faixa de visualização da lista de projetos). */
export function todasAsImagens(c: Case): Midia[] {
  return [...c.midia, ...(c.ensaios ?? []).flatMap((e) => e.midia)];
}

/** Primeira imagem do case (capa na lista de projetos). */
export function capaDoCase(c: Case): Midia | undefined {
  return c.midia[0] ?? c.ensaios?.[0]?.midia[0];
}

/** Projetos do portfólio (sem os que a Nicole tirou do Canva). */
const ORDEM = [
  "brandbook-f-word",
  "revista-f-word",
  "casa-mada",
  "otherside",
  "fotografia-de-moda",
  "capivarinha",
  "ensaio-de-halloween",
  "projeto-vela-para-todos",
];
export const cases: Case[] = todosOsCases
  .filter((c) => !c.oculto)
  .sort((a, b) => ORDEM.indexOf(a.slug) - ORDEM.indexOf(b.slug));

export function pegarCase(slug: string) {
  return cases.find((c) => c.slug === slug);
}
