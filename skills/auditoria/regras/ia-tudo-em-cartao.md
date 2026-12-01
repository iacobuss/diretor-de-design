---
titulo: Nem tudo é cartão
impacto: MÉDIO
tags: ia, layout
detector: tudo-em-cartao
---

## Nem tudo é cartão

**Impacto: MÉDIO**

Use cartão só para o que é uma unidade (um produto, um post). Seções, textos e listas se separam por espaço, linha ou grade. Cartão dentro de cartão é falha.

**Por quê:** Caixas arredondadas com borda fina e sombra suave em tudo tiram a hierarquia: tudo pesa igual. É o visual dos componentes padrão (shadcn/ui) sem personalizar.

**Errado:**

```
<div class="card"><div class="card">Texto</div></div>  <!-- 14 caixas iguais na página -->
```

**Certo:**

```
<section>  <!-- título, texto e uma lista; o único cartão é o do produto, porque o produto é uma unidade -->
```

Referência: regards.design (2026); Adrian Krebs (2026); Developers Digest (2026)
