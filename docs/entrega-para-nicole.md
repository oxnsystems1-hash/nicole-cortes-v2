# Como publicar o site na sua conta da Vercel (Nicole)

O site é um Next.js. A Vercel publica direto do repositório, sem configurar nada.

## 1. Criar a conta
1. Entre em https://vercel.com/signup e escolha o plano gratuito (Hobby).
2. Entre com o seu GitHub (crie a conta no GitHub antes, se não tiver).

## 2. Ter o repositório na sua conta do GitHub
O Brenno vai transferir o repositório `nicole-cortes-v2` para o seu GitHub (ou adicionar você como colaboradora).
Você recebe um convite por e-mail: aceite.

## 3. Publicar
1. Na Vercel: Add New > Project.
2. Escolha o repositório `nicole-cortes-v2`. A branch de produção é a branch principal do repositório (hoje `claude/compassionate-clarke-vea70f`; o Brenno pode renomeá-la para `main` antes de transferir).
3. Clique em Deploy. A Vercel detecta o Next.js sozinha.
4. Em Settings > Environment Variables, crie `NEXT_PUBLIC_SITE_URL` com o endereço final do site (por exemplo `https://nicolecortes.vercel.app`) e publique de novo (Deployments > Redeploy).

## 4. Deixar o site público
Em Settings > Deployment Protection, deixe a Vercel Authentication desligada para o site abrir para qualquer pessoa.

## 5. Endereço
Em Settings > Domains você escolhe o endereço `nome.vercel.app` (se estiver livre) ou liga um domínio próprio, se um dia comprar.
O endereço `nicolecortes.vercel.app` hoje está no projeto do Brenno; ele precisa ser removido de lá para você poder usá-lo.

## Como mudar o conteúdo depois
Os textos e os projetos ficam em `content/`; as imagens em `public/`. Qualquer mudança enviada para a branch de produção publica de novo sozinha.
O arquivo `CLAUDE.md` explica as regras do projeto.

## O que não está no repositório
Os arquivos originais pesados (PDFs completos, vídeos originais, fotos em alta) ficam no Drive da Nicole. O site usa só as versões leves em `public/`.
