---
titulo: Não use a fonte que todo gerador escolhe
impacto: ALTO
tags: ia, tipo
lint: fonte-padrao
detector: fonte-padrao
---

## Não use a fonte que todo gerador escolhe

**Impacto: ALTO**

Título e corpo não podem ser Inter, Roboto, Arial, Helvetica, Open Sans, Lato, Poppins, Montserrat ou a fonte do sistema por omissão. Também conta a "segunda moda": Space Grotesk, Geist, Instrument Serif, Playfair Display com Cormorant, DM Sans, Plus Jakarta Sans, Satoshi, Manrope. Pode usar uma delas só com motivo escrito no `DESIGN.md` que venha do público ou da ideia.

**Por quê:** A letra é a primeira coisa que dá voz. A fonte padrão diz "ninguém escolheu". O guia da Anthropic chama isso de convergência para a média: o modelo repete o que é mais comum nos dados. Quando uma fonte é proibida, a próxima mais provável toma o lugar; por isso a lista inclui a segunda moda.

**Errado:**

```
font-family: Inter, system-ui, sans-serif;  /* título e corpo */
```

**Certo:**

```
/* DESIGN.md: título em Fraunces porque a padaria tem receita de família; corpo em Source Serif para leitura longa do cardápio */
--fonte-titulo: "Fraunces", serif;
```

Referência: Anthropic, Prompting for frontend aesthetics (out. 2025); Adrian Krebs, Scoring Show HN submissions for AI design patterns (abr. 2026); Boussioux, Zhao e Cho, arXiv 2609.38183 (Playfair 35% e Cormorant 17% dos títulos; Inter 50% do corpo em 73 sites feitos com IA)
