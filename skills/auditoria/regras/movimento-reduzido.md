---
titulo: Respeite prefers-reduced-motion
impacto: CRÍTICO
tags: movimento, acessibilidade
lint: reduced-motion
---

## Respeite prefers-reduced-motion

**Impacto: CRÍTICO**

Com movimento reduzido, troque deslocamentos por troca de opacidade ou estado final. A página continua completa.

**Por quê:** Movimento grande causa enjoo em pessoas com distúrbio vestibular.

**Errado:**

```
Animações sem nenhuma media query de movimento reduzido.
```

**Certo:**

```
@media (prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}}
```

Referência: WCAG 2.3.3
