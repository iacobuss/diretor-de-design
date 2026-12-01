---
titulo: Sem brilho colorido em volta das coisas
impacto: MÉDIO
tags: ia, cor, detalhe
lint: brilho-colorido
detector: brilho-colorido
---

## Sem brilho colorido em volta das coisas

**Impacto: MÉDIO**

Nada de sombra colorida grande (glow) em botões, cartões ou títulos. Sombra, quando existe, é neutra e explica a profundidade.

**Por quê:** O brilho roxo ou azul virou a assinatura do herói escuro gerado por IA. Não organiza nada e deixa a página com cara de demonstração.

**Errado:**

```
box-shadow: 0 10px 40px rgba(99, 102, 241, .55);
```

**Certo:**

```
box-shadow: 0 1px 2px rgb(0 0 0 / .12);  /* ou nenhuma: separe por espaço e cor de fundo */
```

Referência: Adrian Krebs, design slop (2026); 925 Studios, AI slop fonts and gradients (2026)
