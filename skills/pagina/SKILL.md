---
name: pagina
description: Constrói sites e páginas com direção de arte - escolhe a estrutura pelo tipo de negócio, desenha a primeira tela antes do resto, aplica tokens, tipografia, cor, layout e o piso técnico (celular, acessibilidade, desempenho) e verifica no navegador. Use para criar, refazer ou melhorar site, landing, portfólio, loja ou seção.
license: MIT
metadata:
  version: "1.4.0"
---

# Página e site

Pré-requisitos: `PRODUCT.md` e uma direção escolhida com tokens (`DESIGN.md`). Sem direção, chame `direcao`.

## 1. Plano antes do código

Escreva em 10 linhas, mostre e só então codifique:
- **Estrutura** (escolha em `estruturas.md` pelo tipo de negócio e modo) e a ordem das seções, uma frase cada.
- **Primeira tela no celular**: o que aparece em 390×844. Regra: em 5 segundos, quem é, o que faz, para quem, uma
  prova e a ação.
- **Assinatura**: onde mora a única ousadia.
- **Tokens**: cor, tipo, escala, espaço, raio, movimento (do `DESIGN.md`).
- **Ritmo**: quais seções são densas e quais respiram.
- **Ordem pela matéria**: a sequência vem do que o público precisa para decidir, nunca do molde herói, logos,
  3 recursos, 1-2-3, depoimentos, 3 planos, FAQ, faixa final.
- **Gesto à mão**: o elemento que só este projeto tem, e onde ele aparece.
- Revise o plano contra a ficha da média e os sinais de `diretor-de-design/tiques.md`. Tire um acessório.
- Confira o plano contra os números de `campo.md` (foto na primeira tela, palavras, famílias de letra, tom pelo
  valor da compra, interação principal = ação do negócio).

## 2. Primeira tela primeiro

Construa só a primeira tela, verifique em 390, 360 e 1440, mostre. **Portão.** Depois, o resto.

## 3. Tipografia

- No máximo duas famílias. Título com caráter, escolhido pela intenção (Koto), nunca fonte de sistema.
- Escala fluida com `clamp()`; título de exibição até ~6rem no computador; espaçamento entre letras ≥ -0.04em.
- Texto ≥ 16 px no celular, medida de 60–75 caracteres, entrelinha 1.4–1.6 no texto, 0.9–1.1 nos títulos grandes.
- Quebre títulos à mão nos pontos de sentido (`<br>` ou `text-wrap: balance`), sem palavra sozinha na última linha.
- Fontes variáveis quando houver; `font-display: swap`; pré-carregue só a do título.

## 4. Cor

- 60/30/10 (ambiente, apoio, acento). **Uma coisa mais alta** por tela.
- Teste em cinza: a hierarquia funciona sem cor? Contraste AA (4.5:1 texto, 3:1 título grande e ícone).
- Defina em OKLCH quando puder (variações previsíveis); neutros puxados para a temperatura da marca, nunca cinza puro.
- Claro ou escuro pela cena de uso, não pela moda.

## 5. Layout e espaço

- Grade de 4 colunas no celular, 12 no computador; contêiner com largura máxima.
- Mais espaço acima do título que abaixo (ele pertence ao que vem depois).
- Alterne densidade: uma seção cheia, uma vazia. Uma tela ≈ 80 palavras.
- Imagens grandes e inteiras; nada de miniatura quando o trabalho é a prova.
- Hierarquia por tamanho e posição antes de cor e caixa.

## 6. Componentes com estado

Todo interativo tem: normal, passar o mouse (só ponteiro fino), foco visível, ativo, desabilitado, carregando,
erro e sucesso. Formulário: rótulo visível, erro junto do campo, mensagem que diz como resolver.
Superfícies do navegador também são design: `::selection`, `caret-color`, barra de rolagem, `theme-color`,
favicon, imagem de compartilhamento (og:image 1200×630).

## 7. Construção

- Escolha a pilha pela necessidade: HTML/CSS puro ou **Astro** para site de conteúdo (rápido, zero JS por padrão);
  **Next.js** para app ou loja com lógica; Webflow/Framer quando o cliente vai editar sozinho.
- Siga `piso.md` (regras verificáveis). Movimento pela skill `movimento`.
- Imagens: AVIF/WebP, `srcset`, `width/height` para não pular, `loading="lazy"` fora da primeira tela,
  `fetchpriority="high"` na imagem principal.

## 8. Verificar no navegador (sempre, antes de mostrar)

Rode `node scripts/checar.mjs <url>` (nesta skill; precisa do Playwright): prints em 390, 360 e 1440, rolagem lateral,
erros de console, imagens quebradas, alvos pequenos, foco, título e og:image. Rode também o detector de cara de IA
(`auditoria/scripts/cara-de-ia.mjs`): com 2 sinais ou mais, corrija ou registre o motivo antes de mostrar.
Passe pela lista "Antes de mostrar" de `campo.md`. Depois **olhe os prints** e chame `critica` e `auditoria`. Corrija tudo que quebrar o piso.

## Arquivos desta skill

- `estruturas.md`: 20 estruturas de página e qual tipo de negócio pede cada uma; seções por tipo.
- `scripts/checar.mjs`: a checagem automática do passo 8.
- `campo.md`: lições de campo de 20 páginas medidas (aprovadas, reprovadas e dois sites no ar): faixas de
  números, o que as aprovadas têm em comum e a lista "Antes de mostrar".
- `piso.md`: o piso técnico e de ofício (regras que podem ser verificadas).
