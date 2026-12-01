---
titulo: Imagem com alt útil
impacto: ALTO
tags: acessibilidade, imagem
lint: img-sem-alt
---

## Imagem com alt útil

**Impacto: ALTO**

Toda <img> tem alt: descrição útil quando informa, alt="" quando é decorativa.

**Por quê:** Leitor de tela lê o nome do arquivo quando falta alt.

**Errado:**

```
<img src="IMG_2034.jpg">
```

**Certo:**

```
<img src="salao.jpg" alt="Salão cheio numa sexta à noite">
```

Referência: WCAG 1.1.1
