---
name: direcao
description: Cria direções criativas para um site ou marca - auditoria da categoria, mundo cultural do público, três direções completas e diferentes (nome, ideia, paleta, tipografia, primeira tela, assinatura, risco), manifesto visual e teste do espelho. Use depois do briefing e das referências, ou quando pedirem "caminhos", "conceito" ou "identidade visual".
license: MIT
metadata:
  version: "1.3.0"
---

# Direção criativa

Uma direção não é uma paleta: é **uma ideia com lógica interna** que decide cor, tipo, imagem, layout e movimento
de uma vez. Pré-requisitos: `PRODUCT.md` e referências calibradas. Sem `PRODUCT.md`, volte ao `briefing`.
Sem referências calibradas, **não pare quando a pessoa pediu as direções**: entregue as três agora, diga numa
linha que a auditoria e o gosto são palpite, e ofereça calibrar (`referencias`) para refinar. Travar o pedido por
causa do processo é burocracia, não direção.

## 1. Auditoria da categoria (Koto, Neumeier)

Olhe 6–10 concorrentes e anote o **padrão da categoria**: cores, fontes, tipo de foto, primeira tela, palavras.
Escreva em duas linhas: "Todo mundo faz ___. O oposto previsível seria ___."
O objetivo não é o oposto previsível (também é clichê): é o **zague que serve ao público**.

## 2. Mundo cultural (de onde as ideias vêm)

1. **Mecanismo único**: o que este negócio faz que outro não faz, numa frase concreta.
2. **Cena do público**: onde ele está, o que vê, o que segura na mão quando decide.
3. **Casa cultural**: que mundo o público já ama? (o bairro, a época, o esporte, a música, a profissão)
4. Liste **7 sistemas visuais concretos** desse mundo: objetos, sinalização, embalagens, uniformes, cartazes,
   materiais, gestos. Ex. para uma padaria de bairro: saco de papel pardo, letreiro pintado à mão, etiqueta de
   preço, balança, farinha no balcão, quadro de giz, toldo listrado.
5. Escolha 2–3 deles para virar direções.

## 2b. Ficha da média (antes das direções)

Escreva em 5 linhas a versão que qualquer gerador faria para este briefing: fonte, cor, primeira tela, ordem das
seções e frase do título. Mostre ao cliente junto das direções: é o que vocês **não** vão fazer. Cada direção
precisa diferir dela em pelo menos 4 dos 5 pontos (teste da média). A porta segura também: segura não é média.
Lista dos padrões de IA e da segunda moda: `diretor-de-design/tiques.md`.

## 3. Três direções completas

Faça **três bem diferentes**, sendo uma a **porta segura** (o padrão da categoria feito com excelência).
Para cada uma:

```
Nome: (duas palavras com imagem, não adjetivo)
Ideia: (uma frase; a "uma coisa" que a pessoa lembra)
Veio de: referências nº __, __ e o sistema visual "__"
Público: o que no retrato do público sustenta esta direção (fato ou palpite)
Contra: o melhor argumento contra ela e como o público pode lê-la errado
Cor: 4–6 tons com nome e hex (60/30/10: ambiente, apoio, acento)
Tipo: título (família, peso, por que) + texto (família); no máximo duas famílias
Imagem: foto / ilustração / tipo como imagem / 3D; como é tratada
Primeira tela no celular: esboço em texto (o que aparece em 390×844)
Assinatura: a única coisa ousada (e onde ela mora)
Movimento: o momento autoral (um) e o tom do resto
Risco honesto: onde pode dar errado para este público
```

**Teste da média**: difere da ficha da média em 4 dos 5 pontos? Cada fonte e cor tem motivo no público ou na ideia
(não vale "porque não é Inter")?
**Teste do espelho**: trocando o nome, a direção serviria para o concorrente? Então troque uma decisão e diga qual.
**Teste da legenda**: se a ideia precisa de explicação para ser entendida, simplifique.
**Teste do tipo de negócio**: a primeira tela respeita o que o tipo pede (skill `briefing`)?

## 4. Manifesto visual (para a escolhida)

Quatro parágrafos curtos, como um movimento artístico: o nome; o que acredita; como trata forma, cor, tipo e
espaço; o que recusa. É o texto que guia tudo depois e que se mostra ao cliente.

## 5. Apresentar

- As três lado a lado, **aplicadas**: primeira tela no celular + uma peça (cartão, post, fachada).
- Faça um protótipo rápido da primeira tela de cada uma em HTML quando possível (é o que mais convence).
- Marque a recomendada e diga por quê em uma frase. **Portão:** o cliente escolhe, recusa ou mistura.
- Misturas: aceite no máximo uma troca por direção ("cor da A com tipo da B"); mais que isso, nova direção.

## 6. Registrar

`DESIGN.md` com os tokens da escolhida (cor, tipo, espaço, raio, sombra, movimento) e uma linha em `LICOES.md`.

### Exemplo de tokens

```css
:root{
  --cor-fundo:#F4F1EA; --cor-texto:#141414; --cor-acento:#D2361F; --cor-apoio:#6B6256;
  --fonte-titulo:"Fraunces", serif; --fonte-texto:"Inter Tight", sans-serif;
  --passo:clamp(1rem,.9rem + .5vw,1.25rem);
  --raio:2px; --dur-rapida:140ms; --dur-estado:240ms; --dur-autoral:700ms;
  --curva-saida:cubic-bezier(.16,1,.3,1);
}
```
