---
titulo: Escuro só por motivo, e nunca com corpo cinza médio
impacto: ALTO
tags: ia, cor, a11y
detector: escuro-cinza
---

## Escuro só por motivo, e nunca com corpo cinza médio

**Impacto: ALTO**

Fundo quase preto só quando a cena de uso pede (noite, mídia, imersão) e está escrito no `DESIGN.md`. No escuro, o corpo do texto tem contraste alto, não cinza médio.

**Por quê:** "Modo escuro permanente com texto cinza e rótulos em caixa alta" é um dos padrões do levantamento de páginas geradas. Para muitos públicos, escuro com vermelho ou neon lê como terror ou balada, não como confiança.

**Errado:**

```
body { background: #0B0B12; } p { color: #8A8A99; }
```

**Certo:**

```
/* padaria de dia, gente na rua no celular: fundo claro de papel, texto quase preto */
```

Referência: Adrian Krebs (2026); regra publico-tres-gostos deste repositório
