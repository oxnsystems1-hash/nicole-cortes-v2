# Conceito de motion (Fase 0)

Princípio: movimento rápido, delicado e funcional. Não compete com imagem nem com leitura. Sem parallax forte, sem transições que atrapalhem a navegação.

## Regras técnicas (de `CLAUDE.md`)
- Toda animação dentro de `gsap.matchMedia()`, com ramo `(prefers-reduced-motion: reduce)`.
- Com reduced motion: sem animação e sem Lenis. O conteúdo aparece completo e legível.
- Animar só `transform` e `opacity`. Não animar o elemento pinado, só os filhos.
- Componentes com GSAP: `"use client"` e `useGSAP` com `scope`.
- Todo texto existe no HTML do servidor. A animação só muda o estado visual, nunca esconde conteúdo de quem não roda JS.

## Mapa por seção
| Seção | Movimento | Reduced motion |
|---|---|---|
| Abertura | Nome e frase entram com leve subida e fade; círculo vinho aparece por escala | Tudo visível, parado |
| Sobre | Título aparece ao rolar; foto P&B com fade suave | Visível, parado |
| Projetos | Título e número de cada projeto aparecem ao entrar; imagem com troca suave de opacidade; hover com escala sutil (até ~1.03) | Sem hover animado, só estado de foco visível |
| Galeria horizontal | Deslize controlado; no desktop setas discretas e indicação de continuidade; no celular por toque (scroll nativo) | Scroll nativo, sem scrub |
| Página de projeto | Capa em largura total; blocos com fade ao rolar | Visível, parado |
| Processo | Colagem com pequenas sobreposições que aparecem em sequência | Colagem estática |
| Experiência | Itens da lista aparecem com fade | Visível, parado |
| Contato | Nome grande aparece; círculo vinho com escala sutil | Visível, parado |

## Desempenho
- Celular primeiro: 390x844 fluido em aparelhos comuns.
- Carregar GSAP e ScrollTrigger só onde há animação.
- Uma ideia por tela; nada anima tudo ao mesmo tempo.
- Vídeos com poster, `preload="none"`, sem autoplay com som.

## Storytelling (atualização 2026-11-30)
O site é contado em cinco capítulos ligados por um "fio vinho": 01 Olá, 02 De onde venho, 03 O que já criei, 04 O que posso criar, 05 Vamos conversar. Os títulos e as frases-ponte ficam em `content/historia.ts` (rascunho, a Nicole aprova).
- **Fio** (`components/fio.tsx`): linha fina que se desenha com a rolagem (`scaleY`, `scrub`) e nós que aparecem em cada capítulo (`scale` e `opacity`). ScrollTrigger carregado sob demanda.
- **Capítulo** (`components/capitulo.tsx`): nó, número em círculo, "Capítulo N · título" e o h2. **Ponte**: frase que liga ao capítulo seguinte.
- **Ritmo de fundo:** Projetos em carvão (slides escuros alternados, como na referência), o resto em off-white.
- **Sobre:** retrato fixo (`position: sticky`, CSS) enquanto o texto rola.
- **Projetos:** faixa manual de slides com botões anterior e próximo (sem rolagem automática); página de cada projeto termina com "Próximo projeto".
- **Reduced motion:** fio inteiro e parado, tudo visível, sem Lenis.
