---
titulo: Anime só transform e opacity
impacto: ALTO
tags: movimento, desempenho
lint: anima-layout
---

## Anime só transform e opacity

**Impacto: ALTO**

Não anime width, height, top, left, margin ou padding. Use transform, opacity, filter e clip-path.

**Por quê:** Propriedades de layout recalculam a página a cada quadro e travam no celular (INP).

**Errado:**

```
.menu{transition:left .3s}
```

**Certo:**

```
.menu{transition:transform .3s var(--curva-saida)}
```

Referência: web.dev (animações de alto desempenho)
