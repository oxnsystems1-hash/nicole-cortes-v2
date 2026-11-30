// Texto "sobre" a partir das respostas CONFIRMADAS pela Nicole (1, 2, 3, 5, 6 e 12)
// e de fatos de docs/contexto.md. Precisa da aprovação final dela antes de publicar.
import type { Ensaio } from "./cases";

// Fotos pessoais da Nicole (pasta "Fotos minhas" do Drive). Uso autorizado: Brenno, 2026-11-30.
const credito = "Arquivo pessoal de Nicole Côrtes";
const foto = (n: string, largura: number, altura: number, alt: string) => ({
  src: `/images/sobre/${n}.jpg`,
  alt,
  credito,
  autorizacaoImagem: "confirmada" as const,
  largura,
  altura,
});

export const fotosSobre: Ensaio = {
  id: "sobre",
  titulo: "Fotos pessoais",
  midia: [
    foto("01", 1067, 1600, "Retrato de Nicole com cabelo cacheado e longo, regata branca e jaqueta jeans, com a mão na cabeça, sobre fundo claro."),
    foto("02-girada", 1600, 900, "Autorretrato de Nicole com cabelo ondulado solto e alças rosa no pescoço, olhando para a câmera, em frente a uma parede clara com janelas de madeira."),
    foto("03", 1200, 1600, "Nicole de vestido longo vermelho no corredor central de uma igreja, com teto de madeira e arranjos de flores brancas."),
    foto("04", 1200, 1600, "Nicole de perfil, de cabelo longo e ondulado e blusa clara, diante de plantas e uma luminária acesa."),
    foto("05", 900, 1600, "Retrato de Nicole com cabelo longo e liso, batom vermelho e blusa preta, em um ambiente com papel de parede floral."),
    foto("06", 1600, 900, "Autorretrato de Nicole com cabelo cacheado e batom vermelho, em um cômodo com papel de parede floral."),
  ],
};

export const sobre = {
  titulo: "Sobre",
  paragrafos: [
    "Cresci no meio de empreendedores e aprendi cedo que o mercado muda o tempo todo: é preciso estar sempre inovando e se atualizando.",
    "Desde criança estive ligada à confecção de roupas, o trabalho da minha família. No começo, nem tinha tanto interesse. Conforme fui crescendo, me apaixonei cada vez mais pela área e, principalmente, pela moda. Uma amiga me indicou para a agência dela e assim comecei como modelo, aos 16 anos.",
    "Estudo Publicidade e Propaganda porque o curso reúne várias coisas de que gosto e me deixa aprender sobre áreas diferentes. Tenho experiências em criação de conteúdo, produção audiovisual e estratégias para redes sociais. Quando olho uma foto, um look ou uma campanha, percebo a cenografia, o estilo da fotografia e os looks, e observo se tudo se compõe e transmite o mesmo pensamento.",
    "Quero que quem vê o meu trabalho sinta a originalidade dele, se identifique e tenha a confiança de que combina com essa pessoa.",
  ],
  pendente:
    "PENDENTE: aprovação final da Nicole. Respostas ainda marcadas como sugestão (perguntas 4, 7 a 11 e 13 a 16) ficaram de fora.",
} as const;
