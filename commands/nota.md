---
description: Dá nota de 0 a 100 a uma página - metade medida no navegador, metade pelo júri independente
argument-hint: <url ou arquivo.html>
---

Use a skill `auditoria`, seção "Nota", em: $ARGUMENTS

1. Rode `scripts/nota.mjs` da skill `auditoria` com `--saida design/notas/<data de hoje>`.
2. Chame o agente `critico` com os prints gerados, `design/PRODUCT.md` (se houver), o `nota.md` e o caminho do `RUBRICA.md` da skill `critica`. Grave o `juri.json` que ele devolver na mesma pasta.
3. Rode o script de novo com `--juri`.
4. Responda com a nota final e a faixa, a nota de cada metade, as 3 maiores perdas e a mudança que mais sobe a nota. Se houver nota anterior em `design/notas/`, diga quanto mudou.
