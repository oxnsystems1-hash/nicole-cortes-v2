# Portfólio — Nicole Côrtes (v2)

@AGENTS.md
@docs/contexto.md
@docs/decisoes.md

## Stack
- Next.js 16 (App Router) + TypeScript estrito + Tailwind CSS 4. Esta versão do Next tem mudanças de API: consulte `node_modules/next/dist/docs/` e o Context7 antes de usar recursos novos.
- GSAP + ScrollTrigger via `@gsap/react` (`useGSAP`); Lenis via `lenis/react`.
- `next/image` para toda imagem; vídeos comprimidos com poster, sem autoplay com som.
- Deploy na Vercel (preview primeiro; produção só com ok explícito do Brenno).

## Comandos
- Dev: `npm run dev` · Lint: `npm run lint` · Tipos: `npm run typecheck` · Build: `npm run build`
- Mídia: `scripts/processar-midia.sh` (converte `entrada/` para web em `assets-originais/` e `public/`).

## Regras inegociáveis
- Mobile first: validar em 390x844 antes de 1440x900.
- Toda animação dentro de `gsap.matchMedia()` com ramo `(prefers-reduced-motion: reduce)`. Com reduced motion, não ativar o Lenis.
- Componentes com GSAP começam com `"use client"` e usam `useGSAP` com `scope`.
- Animar só `transform` e `opacity`; não animar o elemento pinado, só os filhos.
- Conteúdo em `content/` (arquivos de dados), nunca dentro dos componentes.
- Nunca inventar clientes, prêmios, números ou depoimentos. Faltou dado: espaço reservado marcado PENDENTE.
- Todo case rotulado como é (acadêmico, em equipe, simulado). Só os papéis que a Nicole informou.
- Sem rótulo de cargo no topo ("publicitária", "freelancer", "estudante"). Não publicar a idade.
- Legível por IAs e robôs de triagem: todo conteúdo (sobre, cases, serviços, contato) existe como texto real no HTML renderizado no servidor, mesmo com animação desligada. Nada de texto só em imagem, canvas ou revelado apenas por JS. Um `h1` por página, títulos em ordem, links com texto claro, `alt` descritivo.
- Dados estruturados (JSON-LD `Person` e `CreativeWork` por case) só com fatos de `docs/contexto.md`: sem idade, sem cargo inventado, sem números. Também `sitemap.xml`, `robots.txt` liberando os rastreadores de IA, `llms.txt` público e uma página `/sobre-em-texto` simples, sem efeitos, com o resumo e os cases.
- Não copiar logos, textos ou marcas das referências. Só usar imagens com autorização registrada.
- Não ler nem editar `.env*`, `private/`. `assets-originais/` e `entrada/` não vão ao git.
- Nunca `bypassPermissions`. Nunca gravar token em arquivo versionado.

## Direção de arte
- A estética vem das referências da Nicole (`docs/decisoes.md`), nunca de um estilo escolhido pela IA. `frontend-design` ajuda a executar com qualidade, não a decidir o look. Na dúvida, perguntar.
- Skills do projeto: `legibilidade-ia` (antes de fechar cada fase), `case-study` (ao editar cases), GSAP (todo motion), `design:design-critique` e `design:accessibility-review` (ao fim de cada tela).

## Fluxo
- Cada fase: plan mode, plano curto, aprovação do Brenno, implementação, verificação, um commit.
- Verificação: capturas Playwright 390x844 e 1440x900 (com uma passada em reduced motion), lint, typecheck, build, Lighthouse no build de produção e os 3 subagentes revisores.
- Na dúvida sobre o que ele quer, perguntar antes de fazer. Não mudar o que não foi pedido.
- Comunicação: português do Brasil, frases curtas, explicar decisões em 1–2 linhas.
