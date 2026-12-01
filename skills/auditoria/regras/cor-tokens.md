---
titulo: Cores, fontes e tempos em variáveis
impacto: MÉDIO
tags: cor, sistema
lint: tokens
---

## Cores, fontes e tempos em variáveis

**Impacto: MÉDIO**

Defina tudo em :root (--cor-*, --fonte-*, --dur-*). Componentes usam as variáveis, nunca hex soltos.

**Por quê:** Sistema com nome permite mudar a marca inteira em um lugar e manter consistência.

**Errado:**

```
.botao{background:#c41e12} .link{color:#c41e12} .titulo{color:#c51f13}
```

**Certo:**

```
:root{--cor-acento:#c41e12} .botao{background:var(--cor-acento)}
```

Referência: Design tokens (W3C Design Tokens CG)
