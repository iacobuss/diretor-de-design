---
titulo: Sem rótulo em caixa alta acima de todo título
impacto: MÉDIO
tags: layout, tiques
lint: rotulo-caixa-alta
detector: rotulo-acima
---

## Sem rótulo em caixa alta acima de todo título

**Impacto: MÉDIO**

Não ponha "SERVIÇOS", "SOBRE" etc. pequenos e espaçados acima de cada título. Rótulo só quando é navegação real.

**Por quê:** Repete o título, vira ruído e é tique de IA.

**Errado:**

```
<span class="eyebrow">SERVIÇOS</span><h2>Nossos serviços</h2>
```

**Certo:**

```
<h2>O que eu faço pela sua loja</h2>
```

Referência: Impeccable (eyebrows); Hallmark
