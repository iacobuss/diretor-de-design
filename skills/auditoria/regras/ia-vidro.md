---
titulo: Sem vidro e desfoque como enfeite
impacto: MÉDIO
tags: ia, detalhe
detector: vidro
---

## Sem vidro e desfoque como enfeite

**Impacto: MÉDIO**

`backdrop-filter: blur` só onde há conteúdo real passando por baixo (um menu fixo sobre fotos). Cartões de vidro em fundo liso são falha.

**Por quê:** O vidro é um dos padrões que o levantamento de 1.590 páginas usa para marcar design gerado. Em fundo liso ele não mostra nada e custa desempenho no celular.

**Errado:**

```
.cartao { background: rgba(255,255,255,.04); backdrop-filter: blur(10px); }
```

**Certo:**

```
.cartao { background: var(--cor-papel); }  /* superfície sólida, com papel na hierarquia */
```

Referência: Adrian Krebs (2026); regards.design, How to make a website look less vibe coded (2026)
