---
titulo: A primeira tela não é título, frase e dois botões no centro
impacto: ALTO
tags: ia, layout
detector: heroi-centralizado
---

## A primeira tela não é título, frase e dois botões no centro

**Impacto: ALTO**

No computador, a primeira tela não pode ser só título grande centralizado, frase e botões empilhados. Ela é composta pelo tipo de negócio: o produto, a foto, o trabalho ou o dado real ocupam espaço, e o texto se alinha a uma grade.

**Por quê:** É o primeiro sinal da lista de quase todo designer que comentou sites gerados. A página vira um cartaz genérico que serviria a qualquer empresa.

**Errado:**

```
<section style="text-align:center"><h1>…</h1><p>…</p><a>Começar</a> <a>Ver demo</a></section>
```

**Certo:**

```
<section class="abertura">  <!-- foto do forno ocupando 60% à direita, título alinhado à esquerda, horário da fornada como prova -->
```

Referência: Adrian Krebs (2026); InterfaceKit, Why AI-generated websites all look the same (2026); regards.design (2026)
