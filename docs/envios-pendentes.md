# Envios e pendências por case (Fase 2)

**Atualização 2026-11-30:** o Brenno confirmou que tudo o que está no Drive foi autorizado (ver `docs/decisoes.md`). Todo o material do Drive entrou no site: páginas dos PDFs (Casa Madá 19, Capivarinha 13, Otherside 19, pôster 1, F-word 5 posts e artigo), 2 vídeos da Casa Madá comprimidos, 50 fotos de Fotografia e 6 fotos pessoais no Sobre. Os itens de autorização abaixo ficam como histórico; o que ainda depende de gente está marcado **CONFIRMAR** ou **ENVIAR**.

Os textos dos cases vêm dos PDFs do Drive. As imagens e vídeos pesados não dá para baixar pela sessão: o que está marcado **ENVIAR** precisa ser mandado no chat (JPG comprimido, de preferência com a ordem em que devem aparecer). Cases sem imagem mostram o espaço "PENDENTE: imagens do projeto".

Itens marcados **CONFIRMAR** dependem da Nicole.

## Casa Madá
- Confirmado (Brenno): projeto acadêmico feito para cliente real; todos os vídeos são da Nicole; ano 2026. Já está no site.
- Vídeos `.mov` do Drive entraram comprimidos (2,7 MB e 5,2 MB, 720p, com poster, sem autoplay).
- CONFIRMAR: autorização da Casa Madá (proprietária) para usar logo, mascotes, fotos do espaço, imagem da proprietária no depoimento e o nome da marca como cliente.
- CONFIRMAR por escrito, se quiserem publicar: que a cliente ficou satisfeita e pediu ajuda em desenvolvimentos futuros. Por enquanto essa frase não está no site.
- Páginas do PDF que dá para usar sem imagem de terceiros: diagnóstico (pontos fortes e fracos), "Qual estratégia?" e posicionamento. As páginas com referências de outras marcas e prints de plataformas ficam de fora.

## Capivarinha
- Confirmado (Brenno): ano 2026, disciplina de tráfego pago. Já está no site. As 13 páginas do PDF chegaram.
- CONFIRMAR: autorização da marca Capivarinha para usar as páginas (ilustrações, logo, produtos) e citar o nome.
- Única página sem arte da marca nem logos de terceiros: "Apresentação". As demais têm ilustrações da marca, logos de plataformas (Meta, TikTok, Google), personagens de terceiros ou foto de criança.
- AVISAR a Nicole: a página "Resultado esperado" tem o texto "Corner Café" quase invisível no canto superior esquerdo.
- CONFIRMAR: se houve outras pessoas na autoria.

## Otherside
- ENVIAR: capa e 3 a 6 páginas-chave do PDF `otherside.pdf` (12 MB). Evitar as páginas com dados de mercado se ela não quiser expor números.
- CONFIRMAR: no PDF, o nome de Mariane Teles aparece junto da lâmina de SWOT. Quem fez a análise? O papel dela (conversas com a marca e análise SWOT) está publicado como ela informou.
- CONFIRMAR: é projeto acadêmico? A marca é real ou criada pela equipe?
- CONFIRMAR: ano.

## Revista F-word
- Confirmado (Nicole, via Brenno): o artigo dela é "Brasil: mercado de moda sem identidade?" (há um documento no Drive); todos os posts são de autoria dela; ano 2026. Já está no site.
- Os PDFs dos posts e o documento do artigo estão no Drive, mas a sessão não baixa arquivos do Drive (ver "Gerais").
- CONFIRMAR: como creditar os textos de terceiros que aparecem nos posts (Bianca Mei, Luke Xavier) e se a versão com crédito de Duda Lucena entra.

## Pôster de show
- Confirmado (Nicole, via Brenno): exercício de anúncios na faculdade; ano 2026. Já está no site como "Exercício acadêmico de anúncios".
- O PDF está no Drive (acesso bloqueado, ver "Gerais").
- CONFIRMAR: se partiu de um modelo pronto.

## Fotografia
- Confirmado (Nicole, via Brenno): Nicole fotografou vela para todos, pijamas infantis e Brasília; Halloween segue como maquiagem e edição; autorizações de imagem de todas as pessoas existem; ano 2025 e 2026. Já está no site.
- Fotos no site (2026-11-30): 50 JPGs baixados do Drive e convertidos (lado maior 1920 px, sem EXIF/GPS): moda 29, Halloween 8, vela para todos 10, pijamas infantis 2, Brasília 1. Créditos: "Foto: Nicole Côrtes" (moda, vela, pijamas, Brasília) e "Maquiagem e edição: Nicole Côrtes" (Halloween).
- Não entraram: RAW do Halloween (`IMG_0046.CR2`) e o vídeo do vela para todos.
- ENVIAR: vídeo do projeto vela para todos, versão leve.
- CONFIRMAR: Halloween 01 é um recorte horizontal baixo (1179x334). A Nicole tem a versão inteira?
- GUARDAR por escrito, fora do git, as autorizações de imagem.

## Gerais
- Foto principal da Abertura: já está no site (foto original em círculo).
- Domínio: definir e configurar `NEXT_PUBLIC_SITE_URL` na Vercel. Até lá, sitemap e dados estruturados apontam para `localhost`.
- Aprovação final do texto "Sobre" pela Nicole.
- Acesso ao Drive: resolvido. A sessão lista pelo conector e baixa com `curl` em `drive.usercontent.google.com`. Arquivos ficam em `entrada/` (fora do git).
- Já baixados em `entrada/pdfs/` (ainda não publicados): pôster de show, `otherside.pdf` (19 páginas), 4 PDFs da F-word. Falta escolher quais páginas entram e resolver os CONFIRMAR de cada case. Não baixados: PDFs de Casa Madá (32 MB) e Capivarinha (24 MB), até a autorização das marcas; vídeos `.mov` da Casa Madá; fotos pessoais da pasta "Fotos minhas".
