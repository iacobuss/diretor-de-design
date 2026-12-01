---
titulo: Sem cartão com borda colorida de um lado só
impacto: MÉDIO
tags: ia, detalhe
lint: borda-lateral
detector: borda-lateral
---

## Sem cartão com borda colorida de um lado só

**Impacto: MÉDIO**

Não destaque cartões, citações ou avisos com uma borda grossa colorida só na esquerda ou no topo.

**Por quê:** Um designer ouvido por Adrian Krebs disse que a borda colorida na esquerda é quase tão certeira para reconhecer design de IA quanto o travessão é para reconhecer texto de IA.

**Errado:**

```
.destaque { border-left: 4px solid #8B5CF6; border-radius: 8px; }
```

**Certo:**

```
.destaque { font-size: 1.25rem; }  /* destaque pela tipografia ou pelo lugar na página */
```

Referência: Adrian Krebs, design slop (2026)
