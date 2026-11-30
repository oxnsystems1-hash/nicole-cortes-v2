# Instalação rápida do site

Guia de pronta instalação. Duas formas: rodar no computador e publicar na Vercel.
Se uma IA (ChatGPT ou outra) vai instalar por você, peça para ela ler primeiro o arquivo `AGENTS.md`.

## A. Publicar na Vercel (o caminho mais curto)
1. Tenha o repositório `nicole-cortes-v2` na sua conta do GitHub.
2. Entre em https://vercel.com (plano gratuito) com o GitHub.
3. Add New > Project > escolha o repositório > **Deploy**. Não mude nenhuma configuração: a Vercel detecta o Next.js.
4. Quando terminar, abra o endereço que a Vercel mostrar.
5. Em Settings > Deployment Protection, deixe a *Vercel Authentication* **desligada**, para o site abrir para todo mundo.
6. (Recomendado) Em Settings > Environment Variables, crie:
   - `NEXT_PUBLIC_SITE_URL` = o endereço final, por exemplo `https://nicolecortes.vercel.app`
   Depois faça Deployments > Redeploy. Isso acerta o sitemap e os dados estruturados.
7. Para trocar o endereço: Settings > Domains.

## B. Rodar no computador
Precisa de Node.js 22 ou mais novo (https://nodejs.org) e do Git.

```
git clone <endereço do repositório>
cd nicole-cortes-v2
npm install
npm run dev
```
Abra http://localhost:3000.

Para conferir antes de publicar:
```
npm run lint
npm run typecheck
npm run build
npm run start      # roda o build em http://localhost:3000
```

## Variáveis de ambiente
| Nome | Para que serve | Obrigatória |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Endereço final do site (sitemap, robots e dados estruturados) | Não, mas recomendada |
| `NEXT_PUBLIC_MOSTRAR_PENDENTES` | `1` mostra avisos de PENDENTE na página | Não (deixe vazia) |

Nenhuma chave secreta é necessária. Não guarde senhas ou tokens no repositório.

## Mudar o conteúdo
- Textos e projetos: pasta `content/` (`cases.ts`, `sobre.ts`, `servicos.ts`, `site.ts`).
- Imagens e vídeos: `public/images/` e `public/videos/`.
- Cores, fontes e listras: `app/globals.css` e `app/layout.tsx`.
Depois de mudar, envie para a branch de produção e a Vercel publica sozinha.

## Se algo der errado
- **Página pede login da Vercel:** desligue a Vercel Authentication (passo A5).
- **`npm install` falha:** confira a versão do Node (`node -v` deve ser 22 ou mais).
- **Imagem ou vídeo não aparece:** o arquivo precisa estar em `public/` e o caminho em `content/` precisa bater com o nome.
- **Endereço errado no sitemap:** defina `NEXT_PUBLIC_SITE_URL` e publique de novo.

Mais detalhes: `README.md`, `docs/entrega-para-nicole.md` e `CLAUDE.md`.
