---
titulo: Sem faixa de números grandes lado a lado
impacto: ALTO
tags: ia, layout, verdade
detector: faixa-de-numeros
---

## Sem faixa de números grandes lado a lado

**Impacto: ALTO**

Não monte uma faixa com três ou quatro números grandes ("10k+", "99%", "24/7"). Um número entra quando é real, tem fonte e muda a decisão, e aparece junto do que ele prova.

**Por quê:** A faixa de números é um formato de template e, na maior parte das vezes, os números são inventados ou vagos. O público já desconfia: 58% confiam menos no que acham que foi feito por IA.

**Errado:**

```
<div class="stats"><b>10k+</b> usuários <b>99%</b> satisfação <b>24/7</b> suporte</div>
```

**Certo:**

```
<p>Em 2025 fizemos 312 bolos de casamento (pedidos registrados na planilha da loja).</p>
```

Referência: Adrian Krebs (2026); InterfaceKit (2026); pesquisa Kinsta/Propeller com 1.008 consumidores (2026), citada por Humbl Design
