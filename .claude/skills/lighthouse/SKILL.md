---
name: lighthouse
description: Roda auditoria Lighthouse mobile e desktop no build de produção local.
disable-model-invocation: true
---
1. Rode `npm run build` e depois `npm run start` em segundo plano (nunca audite o `next dev`).
2. (Neste container: `export CHROME_PATH=/opt/pw-browsers/chromium`.) Rode `npx lighthouse http://localhost:3000 --output=json --output-path=./reports/lh-mobile.json --quiet --chrome-flags="--headless --no-sandbox"` e a versão desktop com `--preset=desktop` e `lh-desktop.json`. Confira as flags com `npx lighthouse --help` se algo falhar.
3. Resuma Performance, Accessibility, Best Practices, SEO, LCP, CLS, TBT e os 5 maiores problemas. Reporte os números reais.
4. Encerre o servidor. `reports/` está no .gitignore.
