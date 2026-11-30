---
name: legibilidade-ia
description: Checklist para o portfólio ser lido por IAs e robôs de triagem (HTML sem JS, JSON-LD honesto, sitemap, robots, llms.txt). Use ao criar ou alterar seções, metadados ou animações que escondam texto.
---
# Legibilidade para IAs e robôs

Verifique no HTML **sem JavaScript** (`curl` da página, ou Playwright com JS desligado):

1. Todo texto de sobre, cases, serviços e contato está no HTML renderizado no servidor. Nada só em imagem, canvas ou revelado apenas por JS. Animação só altera `transform`/`opacity`; o texto continua no DOM e visível com reduced motion.
2. Um `h1` por página; títulos em ordem (`h2`, `h3`); links com texto claro; `alt` descritivo em toda imagem informativa; `lang="pt-BR"`.
3. JSON-LD (`Person`, `CreativeWork` por case) com **apenas fatos de `docs/contexto.md`**: sem idade, sem cargo inventado, sem números, papel e rótulo do case exatamente como informados.
4. `app/sitemap.ts`, `app/robots.ts` (liberar GPTBot, ClaudeBot, PerplexityBot, Google-Extended e similares), `public/llms.txt`, metadados e Open Graph por página.
5. Página `/sobre-em-texto`: resumo e cases em texto simples, sem efeitos, com contato (WhatsApp, Instagram, e-mail).
6. Conteúdo sempre vindo de `content/`; o que faltar fica como PENDENTE visível no texto, nunca inventado.

Reporte o que passou, o que falhou e o que não deu para testar. Não afirme que uma ferramenta específica de triagem lê o site.
