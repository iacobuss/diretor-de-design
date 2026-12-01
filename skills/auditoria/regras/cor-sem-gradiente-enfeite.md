---
titulo: Sem gradiente e texto em gradiente de enfeite
impacto: MÉDIO
tags: cor, tiques
lint: gradiente
detector: degrade
---

## Sem gradiente e texto em gradiente de enfeite

**Impacto: MÉDIO**

Nada de gradiente roxo-azul por padrão nem texto com background-clip:text. Gradiente só quando representa algo (luz, céu, material).

**Por quê:** Virou assinatura de template; não diz nada da marca.

**Errado:**

```
background:linear-gradient(90deg,#7c3aed,#3b82f6);-webkit-background-clip:text
```

**Certo:**

```
Cor sólida da marca; profundidade por foto ou sobreposição.
```

Referência: Anthropic frontend-design; Hallmark
