# Nicole Côrtes — portfólio

Site de portfólio de Nicole de Souza Côrtes (Brasília, DF). Next.js 16 (App Router), TypeScript, Tailwind CSS 4, GSAP.
A estrutura, os textos e a tipografia seguem o portfólio que ela montou no Canva (`docs/canva-nicole.md`).

**Texto pronto para colar no ChatGPT: `PROMPT-PARA-CHATGPT.md`.** **Para IAs e para quem vai instalar: `AGENTS.md` (passo a passo completo) e `INSTALACAO.md` (instalação rápida).** Para publicar na sua conta da Vercel, veja também `docs/entrega-para-nicole.md`.

## Rodar no computador
```
npm install
npm run dev        # http://localhost:3000
npm run build      # build de produção
npm run lint
npm run typecheck
```

## Onde mudar as coisas
- Textos e projetos: `content/` (`cases.ts`, `sobre.ts`, `servicos.ts`, `site.ts`). Nada de texto fica dentro dos componentes.
- Imagens e vídeos: `public/images/` e `public/videos/`.
- Cores, fontes e listras: `app/globals.css` e `app/layout.tsx`.
- Endereço do site: variável `NEXT_PUBLIC_SITE_URL` na Vercel (usada em sitemap e dados estruturados).

## Regras do projeto
Veja `CLAUDE.md` e `docs/decisoes.md` (decisões e histórico). Pendências de conteúdo: `docs/envios-pendentes.md`.
