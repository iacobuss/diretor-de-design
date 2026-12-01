---
titulo: Foco visível em todo interativo
impacto: CRÍTICO
tags: acessibilidade, foco
lint: outline-none
---

## Foco visível em todo interativo

**Impacto: CRÍTICO**

Todo link, botão e campo mostra foco claro com :focus-visible. Nunca remova o contorno sem pôr outro.

**Por quê:** Quem navega por teclado fica perdido sem foco. É critério WCAG 2.4.7.

**Errado:**

```
button:focus{outline:none}
```

**Certo:**

```
button:focus-visible{outline:2px solid var(--cor-acento);outline-offset:3px}
```

Referência: WCAG 2.2, 2.4.7 e 2.4.11
