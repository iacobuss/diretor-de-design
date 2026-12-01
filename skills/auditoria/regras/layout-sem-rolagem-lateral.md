---
titulo: Sem rolagem lateral
impacto: CRÍTICO
tags: layout, celular
---

## Sem rolagem lateral

**Impacto: CRÍTICO**

Nada passa da largura da tela em 360, 390 e 1440 px. Use overflow-x:clip no body como rede, mas corrija a causa.

**Por quê:** Rolagem lateral no celular parece quebrado e tira a confiança.

**Errado:**

```
Título com white-space:nowrap e 120px de fonte.
```

**Certo:**

```
Título com clamp() e quebra; grades com minmax(0,1fr).
```

Referência: checar.mjs (skill pagina)
