---
titulo: Escala fluida e títulos com limite
impacto: MÉDIO
tags: tipografia, responsivo
---

## Escala fluida e títulos com limite

**Impacto: MÉDIO**

Tamanhos com clamp(); título de exibição até ~6rem no computador; letter-spacing nunca abaixo de -0.04em; quebras à mão nos títulos.

**Por quê:** Título que estoura no celular ou vira parede no computador quebra a hierarquia.

**Errado:**

```
h1{font-size:120px}
```

**Certo:**

```
h1{font-size:clamp(2.5rem,1.5rem + 5vw,6rem);text-wrap:balance}
```

Referência: Utopia (escala fluida)
