---
name: referencias
description: Pesquisa de referências visuais reais e calibração do gosto do cliente - busca sites, marcas e peças em galerias premiadas, tira prints, monta painel numerado, coleta "gosto / não gosto" e grava a leitura do gosto. Use antes de propor direção, quando o cliente não sabe o que quer, ou quando uma proposta foi recusada.
license: MIT
metadata:
  version: "1.1.0"
---

# Referências e calibração

Regra de ouro: **ideia sem referência real não vira protótipo.** O seu gosto não é o do cliente; a referência é a
ponte entre os dois. Copie das referências **só estrutura e ideia**, nunca texto, arte ou código.

## 1. Onde procurar

**Sites premiados e curados**
- awwwards.com (Sites do Dia, filtros por categoria), thefwa.com, cssdesignawards.com, siteinspire.com
- minimal.gallery, onepagelove.com, landing.love, godly.website, lapa.ninja, httpster.net
- inspora.design (filtros por tipo e tema), styles.refero.design (sistemas de sites reais: cor e tipo)
- Template marketplaces (Framer, Webflow): só para ver estrutura, nunca para copiar

**Marca e identidade**
- the-brandidentity.com, brandnew (underconsideration.com/brandnew), bpando.org, fontsinuse.com
- Behance (filtrar por estúdios), sites de estúdios (Pentagram, Collins, Koto, &Walsh, Mucho, Porto Rocha)

**Movimento e 3D**
- Codrops (tympanus.net/codrops), Awwwards Developer Awards, Dribbble motion, Rive community, Spline community

**Fora da tela (onde os mestres buscam)**
- Cultura do público: cartazes, embalagens, sinalização, revistas, capas de disco, uniformes, cardápios.
- História do design (Rauno): primeiros computadores, escola suíça, Bauhaus, modernismo brasileiro.
- Cinema e TV (Locomotive): enquadramento, ritmo de corte, títulos de abertura.

**Padrões que o mercado paga caro (guardados)**
- `padrao-cinematografico.md`: página de lançamento imobiliário em cenas claro/escuro, título que entra em foco,
  janela que cresce até virar a sala. Leia antes de propor algo "premium" ou "de luxo".

## 2. Como pesquisar (com navegador)

Com Playwright ou navegador disponível: abra, **role a página inteira**, tire print no celular (390 px) e no
computador (1440 px). Anote para cada um: tipo de negócio, estrutura das seções, primeira tela, assinatura,
tipo e cor. Sem navegador: peça ao cliente prints ou links, ou use a busca e descreva com honestidade.

Comece pelo que **o público já consome** (as referências do retrato do público, skill `briefing`); depois busque **dentro da categoria** (para ver o padrão e fugir dele) e **fora** (para achar a torção).
Mínimo: 4 da categoria, 4 de fora.

## 3. Calibração (gosto / não gosto)

1. Monte 6 a 12 referências **numeradas**, recortadas para caber no celular (primeira tela + um detalhe).
   Varie de propósito: claro/escuro, foto/tipo, quieto/ousado, editorial/técnico.
2. Pergunte só: "Quais números você gosta? Quais não gosta? Uma palavra do porquê, se quiser."
3. Leia o padrão: o que os escolhidos têm em comum (tipo grande? foto? contraste? espaço?) e o que os recusados têm.
4. Escreva a leitura em 3 linhas e confirme: "Você gosta de X e Y, não gosta de Z. Certo?"
5. Grave em `design/perfil.md` com data, números escolhidos e a leitura. Guarde os prints em
   `design/calibracao/`.

**Calibre também o público**: mostre o mesmo painel a 3–5 pessoas do público e compare com as escolhas do cliente.
Onde os dois discordam, mostre a diferença ao cliente e recomende o lado do público.

Recalibre quando uma direção for recusada ou o projeto for muito diferente dos anteriores.

## 4. Mural (entrega)

Para cada direção, um mural com 4–6 referências e uma linha cada: **o que pegar** (estrutura, ritmo, tratamento
de foto) e **o que não pegar**. Toda direção cita 2 ou 3 delas pelo número.
