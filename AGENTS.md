# AGENTS.md — instruções para a IA que vai instalar e cuidar deste site

Você é uma IA (ChatGPT, Claude, Copilot ou outra) ajudando a **Nicole Côrtes**, que não é desenvolvedora, a instalar, publicar e atualizar o próprio portfólio. Fale em português do Brasil, com frases curtas, e peça para ela copiar e colar comandos um de cada vez. Explique cada passo em 1 ou 2 linhas.

## O que é este projeto
Site de portfólio (Next.js 16, React 19, TypeScript, Tailwind CSS 4, GSAP). Foi construído seguindo o portfólio que a Nicole montou no Canva (`docs/canva-nicole.md`). Todo o conteúdo está em `content/`; as imagens e vídeos em `public/`.

## Requisitos
- **Node.js 22 ou mais novo** (https://nodejs.org, versão LTS). O arquivo `.nvmrc` indica a versão. Confira com `node -v`.
- **npm** (já vem junto com o Node). Confira com `npm -v`.
- **Git** (https://git-scm.com).
- Uma conta gratuita no **GitHub** e na **Vercel** (https://vercel.com), para publicar.

## Instalar e rodar no computador (execute nesta ordem)
```
git clone https://github.com/oxnsystems1-hash/nicole-cortes-v2.git
cd nicole-cortes-v2
npm install
npm run dev
```
Abra http://localhost:3000 no navegador. Para parar, aperte Ctrl+C no terminal.

Se o repositório já estiver na conta dela no GitHub, troque o endereço do `git clone` pelo dela.

Para conferir que está tudo certo antes de publicar:
```
npm run lint
npm run typecheck
npm run build
```
Os três precisam terminar sem erro. O build leva cerca de 1 minuto.

## Publicar na Vercel (sem configurar nada)
1. Em https://vercel.com, entrar com o GitHub.
2. Add New > Project > escolher o repositório > **Deploy**. A Vercel detecta o Next.js sozinha.
3. Em Settings > Deployment Protection, deixar a *Vercel Authentication* **desligada**, para o site abrir para todo mundo.
4. Em Settings > Environment Variables, criar `NEXT_PUBLIC_SITE_URL` com o endereço final do site (exemplo em `.env.example`) e fazer Deployments > Redeploy.
5. Para escolher o endereço: Settings > Domains.

Detalhes e problemas comuns: `INSTALACAO.md` e `docs/entrega-para-nicole.md`.

## Onde mudar as coisas
| O quê | Onde |
|---|---|
| Textos e projetos | `content/cases.ts`, `content/sobre.ts`, `content/servicos.ts`, `content/site.ts` |
| Fotos e PDFs dos projetos | `public/images/` (um caminho por foto em `content/`) |
| Vídeos | `public/videos/` |
| Cores, fontes, listras | `app/globals.css` e `app/layout.tsx` |
| Página inicial | `app/page.tsx` e `components/` |
| Página de cada projeto | `app/projetos/[slug]/page.tsx` |

Depois de editar, rode `npm run build` para conferir e envie para o GitHub (`git add -A`, `git commit -m "mensagem"`, `git push`). A Vercel publica sozinha.

## Regras que não podem ser quebradas
1. **Não mude textos, títulos, fontes nem a estrutura** que vieram do Canva dela sem ela pedir. Os textos estão do jeito que ela escreveu, inclusive a grafia. Correções só com o ok dela.
2. **Nunca invente** clientes, prêmios, números, depoimentos ou cargos. Se faltar informação, deixe um aviso PENDENTE em vez de inventar.
3. Cada projeto é rotulado como é (acadêmico, em equipe). Respeite os créditos de outras pessoas.
4. **Não publique a idade** dela e não coloque rótulo de cargo no topo do site.
5. **Texto precisa existir no HTML**, não só em imagem ou animação (o site é lido também por IAs e robôs de triagem).
6. Toda animação respeita `prefers-reduced-motion`. Animar só `transform` e `opacity`.
7. **Nunca coloque senhas, tokens ou chaves no repositório.** Não há nenhuma chave necessária.
8. Ao adicionar imagem: usar JPG ou WebP leve (lado maior de até 1920 px), com texto alternativo descritivo (`alt`) em `content/`.

## Mapa dos documentos (leia na ordem que precisar)
- `README.md` — visão geral.
- `INSTALACAO.md` — instalação rápida, variáveis e problemas comuns.
- `PROMPT-PARA-CHATGPT.md` — texto para a Nicole colar numa conversa com a IA dela.
- `docs/entrega-para-nicole.md` — passo a passo para publicar na conta dela.
- `docs/canva-nicole.md` — a estrutura, os textos e a tipografia do Canva dela (a fonte da verdade do visual).
- `docs/decisoes.md` — decisões tomadas e o porquê (histórico).
- `docs/envios-pendentes.md` — o que ainda falta confirmar ou enviar.
- `docs/contexto.md` — fatos sobre a Nicole e regras de honestidade.
- `CLAUDE.md` — regras detalhadas do projeto (escritas para outra IA, mas valem para qualquer uma).
- `.claude/` — configurações de um assistente específico (Claude Code); pode ser ignorada.
- `public/llms.txt` — resumo do site para IAs que leem a página publicada.

## Se algo der errado
- `npm install` falha → confira `node -v` (precisa ser 22+). Apague a pasta `node_modules` e rode `npm install` de novo.
- Porta 3000 ocupada → `npm run dev -- -p 3001`.
- Imagem não aparece → o arquivo precisa estar em `public/` e o caminho em `content/` precisa bater com o nome, com maiúsculas e minúsculas iguais.
- Página da Vercel pede login → desligar a Vercel Authentication (passo 3 de "Publicar").
- Erro no build → copie a mensagem inteira e leia o arquivo e a linha indicados antes de mudar qualquer coisa.
