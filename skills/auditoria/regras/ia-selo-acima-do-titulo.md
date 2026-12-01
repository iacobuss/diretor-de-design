---
titulo: Sem selo em forma de pílula acima do título
impacto: MÉDIO
tags: ia, layout
detector: selo-acima-do-titulo
---

## Sem selo em forma de pílula acima do título

**Impacto: MÉDIO**

Nada de pílula do tipo "✨ Novo: …" acima do título principal. Se há novidade real, ela é o título ou uma linha da frase.

**Por quê:** O selo acima do h1 é um dos padrões medidos em páginas geradas. Ele empurra o título para baixo e repete o que o título deveria dizer.

**Errado:**

```
<span class="badge">✨ Novo: IA que organiza suas contas</span>
<h1>…</h1>
```

**Certo:**

```
<h1>Agora o app separa as contas da casa sozinho</h1>
```

Referência: Adrian Krebs (2026)
