---
titulo: Conteúdo visível sem JavaScript
impacto: ALTO
tags: acessibilidade, robustez
---

## Conteúdo visível sem JavaScript

**Impacto: ALTO**

O conteúdo aparece sem JS; o JS só melhora (anima, carrega mais). Nada começa com opacity:0 esperando script.

**Por quê:** Script que falha ou demora deixa a página em branco.

**Errado:**

```
.secao{opacity:0} /* o JS revela */
```

**Certo:**

```
.js .secao{opacity:0} com a classe js posta pelo próprio script, ou animação só em CSS.
```

Referência: Progressive enhancement
