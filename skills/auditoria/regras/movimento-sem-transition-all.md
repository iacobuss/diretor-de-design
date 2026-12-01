---
titulo: Nunca transition: all
impacto: MÉDIO
tags: movimento, desempenho
lint: transition-all
---

## Nunca transition: all

**Impacto: MÉDIO**

Liste as propriedades que mudam.

**Por quê:** transition:all anima o que não devia (inclusive layout) e esconde bugs.

**Errado:**

```
.botao{transition:all .2s}
```

**Certo:**

```
.botao{transition:background-color .15s,transform .15s}
```

Referência: Vercel Web Interface Guidelines
