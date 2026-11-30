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
  textosFword,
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

export const cases: Case[] = [
  {
    slug: "casa-mada",
    titulo: "Casa Madá",
    ano: "2026",
    rotulo: "Projeto acadêmico para cliente real: estratégia de conteúdo e posicionamento",
    papel:
      "Participei de todas as etapas: planejamento, estratégia, criação e edição. Todos os vídeos do projeto foram feitos por mim.",
    creditos: [],
    resumo:
      "Diagnóstico e estratégia de comunicação para uma pizzaria de fermentação natural.",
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
    ano: "2026",
    rotulo: "Projeto acadêmico (disciplina de tráfego pago)",
    papel:
      "Participei de todas as etapas: planejamento, estratégia, criação e edição.",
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
    ano: "2026",
    rotulo: "Projeto acadêmico em equipe",
    papel: "Conversas com a marca e análise SWOT, dentro de um trabalho dividido entre a equipe.",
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
      "O trabalho foi dividido entre as seis pessoas da equipe. A Nicole ficou com as conversas com a marca e com a análise SWOT.",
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
      "No PDF, o nome de Mariane Teles aparece junto da lâmina de SWOT. Confirmar com a Nicole o crédito da análise.",
      "Confirmar se é projeto acadêmico e se a marca é real ou criada pela equipe.",
      "Ano.",
    ],
  },
  {
    slug: "revista-f-word",
    titulo: "Revista F-word",
    ano: "2026",
    rotulo: "Conteúdo editorial para Instagram (@FWORDBR)",
    papel:
      "Autora do artigo “Brasil: mercado de moda sem identidade?”, publicado, e criadora de todos os posts que foram publicados.",
    autores: ["Bianca Mei", "Duda Lucena", "Luke Xavier"],
    criadoraUnica: false,
    creditos: [
      "Post sobre o Met Gala e O Diabo Veste Prada 2: texto de Bianca Mei",
      "Post sobre Anitta e a era Equilibrium: texto de Duda Lucena",
      "Post sobre fotografia de moda: texto de Luke Xavier",
    ],
    resumo:
      "Posts de moda e cultura pop para o Instagram da revista, que levam ao site com os artigos completos.",
    descricao: [
      "Posts para o Instagram da revista F-word (@FWORDBR) que resumem artigos de moda e cultura pop e levam o leitor ao artigo completo no site.",
      "Os temas dos posts incluem o sistema da moda e o Met Gala, a fotografia de moda e a identidade da moda brasileira, além de um post que ensina a acessar o site.",
    ],
    destaques: {
      titulo: "Posts",
      itens: [
        "A moda como instrumento de posicionamento: Anitta e a era Equilibrium",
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
    slug: "poster-de-show",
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
  {
    slug: "fotografia",
    titulo: "Fotografia",
    ano: "2025 e 2026",
    rotulo: "Ensaios fotográficos",
    criadoraUnica: false,
    papel:
      "Fotografei os ensaios de moda, vela para todos, pijamas infantis e Brasília. No ensaio de Halloween, o trabalho foi em conjunto: fiz a maquiagem e a edição das fotos.",
    creditos: [],
    resumo:
      "Ensaios de moda, Halloween, projeto vela para todos, pijamas infantis e Brasília.",
    descricao: [
      "Série de ensaios fotográficos. Nos ensaios de moda, a modelo é uma colega de trabalho da Nicole, que autorizou o uso das imagens.",
      "No ensaio de Halloween, o trabalho foi em conjunto, e a Nicole ficou com a maquiagem e a edição das fotos.",
    ],
    destaques: {
      titulo: "Ensaios",
      itens: [
        "Fotografia de moda",
        "Ensaio de Halloween",
        "Projeto vela para todos",
        "Pijamas infantis",
        "Brasília",
      ],
    },
    midia: [],
    ensaios: ensaiosFotografia,
    pendencias: [
      "Confirmar com a Nicole o rótulo do case (encomenda, projeto pessoal ou acadêmico).",
      "Vídeo do projeto vela para todos: versão leve.",
      "Halloween 01 é um recorte horizontal baixo (1179x334): confirmar se a Nicole tem a versão inteira.",
    ],
  },
];

/** Todas as imagens do case, na ordem (usado na faixa de visualização da lista de projetos). */
export function todasAsImagens(c: Case): Midia[] {
  return [...c.midia, ...(c.ensaios ?? []).flatMap((e) => e.midia)];
}

/** Primeira imagem do case (capa na lista de projetos). */
export function capaDoCase(c: Case): Midia | undefined {
  return c.midia[0] ?? c.ensaios?.[0]?.midia[0];
}

export function pegarCase(slug: string) {
  return cases.find((c) => c.slug === slug);
}
