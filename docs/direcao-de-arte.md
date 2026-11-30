# Direção de arte (Fase 0)

Fonte: `portfolio_direcao_de_arte_nicole_cortes.pdf` (enviado pelo Brenno em 2026-11-30, com 5 imagens de referência). Decisões em `docs/decisoes.md`. O PDF `docs/referencias.pdf` (30 referências do v1) não é mais a base visual. Conceito: **editorial pessoal, entre o minimalismo e a expressão**. Palavras-chave: editorial, contemporâneo, minimalista, expressivo, sofisticado, autoral.

As referências inspiram atmosfera e composição. Não copiar logos, textos ou marcas delas.

## Cores (tokens)
| Token | Hex | Uso | Proporção |
|---|---|---|---|
| `--off-white` | `#F2F0EA` | fundo principal | ~70% |
| `--carvao` | `#242321` | texto, menus, fundo de projetos com foto de impacto | ~20% |
| `--areia` | `#D8D3C9` | linhas, bordas, caixas de apoio | ~8% |
| `--vinho` | `#722F3D` | assinatura: círculos, numeração, palavra de destaque | ~2% |

- Vinho nunca é fundo predominante. Sem dourado.
- Conferir contraste: vinho sobre off-white para texto pequeno; vinho sobre carvão não serve para texto.

## Tipografia
- **Bodoni Moda**: títulos, nome, frases conceituais. Itálico para frases curtas ou palavras isoladas.
- **Manrope** (regular e medium): texto corrido, menu, legendas, informações técnicas.
- Ambas via `next/font` (sem requisição ao Google no navegador).
- Escala desktop: título principal 100–140 px; título de projeto 56–80; título de seção 36–48; texto 16–18; legenda 11–13; menu 12–14.
- Celular: título principal 48–64 px; texto 15–17 px.

## Elementos gráficos
Três elementos de identidade:
1. **Círculo** (cheio em vinho, só contorno, ou com número pequeno), perto de títulos e imagens.
2. **Numeração editorial** (01, 02, 03), em vinho ou carvão, grande ou discreta.
3. **Colagem fotográfica** (recortes, sobreposições, texturas de papel), só em processo criativo e projetos experimentais.

Apoio: linhas finas em areia (menu, rodapé, fichas técnicas). Estrelas e anotações só de forma pontual.

## Grid e composição
- 12 colunas no desktop, 4 no celular. Margens 5–7% (desktop) e 20–24 px (celular). Entre colunas 16–24 px. Entre seções 100–160 px.
- Assimetria controlada. Imagem principal ocupa 50–70% da largura; texto 30–45%.
- Proporções de imagem: 16:9 horizontal, 4:5 vertical, 1:1 quadrada, 3:4 retrato editorial.

## Fotografia
Mistura de preto e branco com cor. Composição, textura, luz e enquadramento. `next/image` em tudo, com `alt` descritivo. Só usar imagens com autorização registrada.

## Mapa de seções
Rolagem vertical; horizontal só em galerias.

| # | Seção | Conteúdo permitido |
|---|---|---|
| 01 | Abertura | Nome em Bodoni Moda (~45% da largura), a frase da Nicole ("Acredito no poder das ideias…"), foto editorial, menu mínimo, círculo vinho, indicação de scroll. Sem cargo, sem idade. |
| 02 | Sobre | Foto P&B (~35%), texto (40–45%) na voz dela: Publicidade e Propaganda, interesses, família na confecção e pais empreendedores, modelo desde os 16. Sem tom de currículo. Detalhes só do que consta em `docs/contexto.md`. |
| 03 | Projetos | Galeria numerada: nome, rótulo honesto (acadêmico, em equipe, simulado), imagem, descrição curta. Proporções alternadas. |
| 03b | Fotografia e moda | Galeria horizontal de ensaios, com crédito de função de cada ensaio (ex.: Halloween: maquiagem e edição). Só imagens com autorização de imagem registrada. Ensaios de moda: fotografados pela Nicole, modelo colega de trabalho com autorização (registrar por escrito). Halloween: Nicole na maquiagem e na edição. Pijamas infantis: a criança é irmã da Nicole, com autorização. |
| 04 | Página de projeto | Capa, nome e categoria, contexto, conceito, solução, peças (galeria horizontal), conclusão. Papel e créditos conforme skill `case-study`. |
| 05 | Processo | Moodboards, referências, estudos. Aqui entra a colagem. Só material real da Nicole. |
| 06 | Experiência e habilidades | Lista dos projetos com o papel informado por ela. Habilidades em blocos de texto, sem barras de nível. PENDENTE onde faltar dado. |
| 06b | O que posso criar | Serviços como texto real, no tom "o que posso criar para você": lista de `docs/contexto.md` seção 4, sem preços, sem prazos, sem números. |
| 07 | Contato | Nome grande, convite curto, WhatsApp, Instagram, e-mail (LinkedIn só se ela informar), círculo vinho, muito espaço. WhatsApp fixo em todas as telas. |

Além do pedido no PDF: `/sobre-em-texto`, JSON-LD, sitemap, robots e llms.txt seguem `CLAUDE.md`.

## Responsividade
Desktop com 12 colunas e títulos grandes; tablet com grid simplificado e blocos compactos; celular com imagem em largura total e texto abaixo. Validar 390x844 antes de 1440x900.
