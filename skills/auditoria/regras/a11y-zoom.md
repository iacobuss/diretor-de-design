---
titulo: Nunca bloqueie o zoom
impacto: CRÍTICO
tags: acessibilidade, celular
lint: zoom-bloqueado
---

## Nunca bloqueie o zoom

**Impacto: CRÍTICO**

A meta viewport não tem user-scalable=no nem maximum-scale=1.

**Por quê:** Bloquear zoom exclui quem precisa ampliar o texto.

**Errado:**

```
<meta name="viewport" content="width=device-width, maximum-scale=1, user-scalable=no">
```

**Certo:**

```
<meta name="viewport" content="width=device-width, initial-scale=1">
```

Referência: WCAG 1.4.4
