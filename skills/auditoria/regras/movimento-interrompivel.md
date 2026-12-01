---
titulo: Interrompível e para fora da tela
impacto: MÉDIO
tags: movimento
---

## Interrompível e para fora da tela

**Impacto: MÉDIO**

Um novo toque cancela a animação anterior; laços param fora da tela (IntersectionObserver) e com a aba escondida.

**Por quê:** Animação que trava a interface ou gasta bateria sem ninguém ver é defeito.

**Errado:**

```
requestAnimationFrame rodando sempre, mesmo com a seção fora da tela.
```

**Certo:**

```
Observar visibilidade e pausar o laço.
```

Referência: charles ux-animation
