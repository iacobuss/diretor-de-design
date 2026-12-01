---
titulo: Sem emoji como ícone
impacto: BAIXO
tags: acabamento, tiques
lint: emoji-icone
detector: emoji-icone
---

## Sem emoji como ícone

**Impacto: BAIXO**

Não use emoji no lugar de ícone em botões, títulos, listas de serviços ou navegação. Use ícones desenhados no
mesmo traço do sistema, ou nenhum.

**Por quê:** emoji muda de desenho em cada aparelho, quebra a voz da marca e é um tique de template.

**Errado:**

```
<li>🚀 Entrega rápida</li><li>💡 Ideias criativas</li>
```

**Certo:**

```
<li>Entrega em 24 h no Centro</li> (ou um ícone SVG do mesmo traço da marca)
```

Referência: Impeccable craft-floor; Hallmark
