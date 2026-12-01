---
titulo: HTML semântico
impacto: ALTO
tags: acessibilidade, código
lint: semantica
---

## HTML semântico

**Impacto: ALTO**

Um h1 por página, títulos em ordem, <button> para ação, <a> para navegação, <nav>, <main>, <footer>, lang no <html>.

**Por quê:** Semântica dá navegação de graça a leitor de tela, teclado e busca.

**Errado:**

```
<div class="btn" onclick="enviar()">Enviar</div>
```

**Certo:**

```
<button type="submit">Enviar pedido</button>
```

Referência: WCAG 1.3.1, 4.1.2
