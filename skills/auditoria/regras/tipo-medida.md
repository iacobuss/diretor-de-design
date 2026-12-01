---
titulo: Medida de leitura de 60–75 caracteres
impacto: ALTO
tags: tipografia, leitura
---

## Medida de leitura de 60–75 caracteres

**Impacto: ALTO**

Parágrafos com max-width em torno de 65ch, corpo ≥ 16 px no celular, entrelinha 1.4–1.6.

**Por quê:** Linhas longas cansam e fazem a pessoa perder a próxima linha.

**Errado:**

```
p{width:100%} num monitor de 1440 px.
```

**Certo:**

```
p{max-width:65ch;font-size:clamp(1rem,.95rem + .3vw,1.125rem);line-height:1.5}
```

Referência: Bringhurst, The Elements of Typographic Style
