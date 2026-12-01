---
titulo: Não use roxo e índigo por omissão
impacto: ALTO
tags: ia, cor
lint: roxo-padrao
detector: roxo-padrao
---

## Não use roxo e índigo por omissão

**Impacto: ALTO**

O acento da marca não pode ser roxo, índigo ou violeta (matiz de 235 a 290) a menos que a marca já seja roxa ou o público pede roxo, com motivo escrito. Valores de template como `#6366F1`, `#8B5CF6`, `#667EEA` e `#764BA2` são sempre falha.

**Por quê:** O `bg-indigo-500` do Tailwind UI virou o botão de milhões de sites, e os modelos aprenderam com eles. Adam Wathan, criador do Tailwind, pediu desculpas em público por isso em agosto de 2025. Roxo sem motivo lê como "app gerado", não como marca.

**Errado:**

```
.botao { background: linear-gradient(135deg, #6366F1, #8B5CF6); }
```

**Certo:**

```
/* cor tirada do mundo do público: o azulejo da fachada da padaria */
--cor-acento: #1F5A8C;
```

Referência: Adam Wathan (Tailwind), post de 07/08/2025; Anthropic, Improving frontend design through skills (nov. 2025); Booplex, Why every AI-built website is purple (2026)
