# Lições de campo: 20 páginas medidas

O que separou as páginas aprovadas das reprovadas num ciclo real de trabalho com cliente: 12 sites modelo
aprovados (seis tipos de negócio, duas versões de cada), 6 versões reprovadas dos mesmos pedidos e 2 sites
que estão no ar e vendem (uma plataforma de educação financeira e uma joalheria). Tudo foi medido no navegador,
no celular (390×844) e no computador (1440×900), com o mesmo script. Use este arquivo no plano (passo 1 da skill
`pagina`) e antes de mostrar (passo 8).

## A régua em números

| Medida (celular, primeira tela) | Aprovadas (mediana e faixa) | Reprovadas | No ar |
|---|---|---|---|
| Parte da tela que é foto ou vídeo | **63%** (22 a 100%) | 37% (3 a 58%) | 87 a 97% |
| Palavras visíveis | **41** (21 a 80) | 58 (20 a 62) | 35 a 86 |
| Famílias de fonte | **2** (uma tem 3) | 2 | 2 a 3 |
| Tamanhos de letra na página | **12** (9 a 23) | 13 | 12 a 19 |
| Altura da página | **6,5 telas** (3,9 a 13,2) | 5,9 | 6,6 a 7,7 |
| Título no celular | 33 a 45 px (frase) ou 98 a 123 px (só o nome) | igual | 39 a 44 px |

O que os números dizem:

- **Foto manda na primeira tela.** Nove em onze aprovadas têm 40% ou mais da primeira tela em foto de verdade
  (prato, rosto, produto, ambiente, palco). As duas abaixo disso usam o produto recortado grande, ou um cartaz
  tipográfico com fotos dentro das letras. Toda reprovada abaixo de 30% caiu por "sem emoção" ou "infantil".
  Regra: `layout-foto-na-primeira-tela` (a nota mede).
- **Menos texto do que parece.** A mediana é 41 palavras. Acima de 55 palavras, a primeira tela vira explicação.
- **O título tem dois jeitos que funcionam:** só o nome, gigante, quando a marca é a imagem (restaurante,
  dentista, estúdio, lançamento), ou uma frase concreta de 30 a 45 px, que diz o que a pessoa ganha.
  Reprovado: frase genérica que serviria para qualquer cidade ("Imóveis de alto padrão em ...").
- **A tipografia não decide sozinha.** Reprovadas e aprovadas usam a mesma quantidade de fontes e tamanhos.
  O que muda é o assunto da página (abaixo).

## O que as aprovadas têm em comum

1. **A interação principal é a do negócio.** Pedir do cardápio com foto, marcar consulta em dias reais, escolher
   o número do tênis, pedir orçamento ao tatuador certo, comprar o lote, comparar dois imóveis e ver o custo por
   mês. Nenhuma pede que a pessoa "brinque" para chegar ao que quer. Regra: `ideia-mecanica-do-negocio`.
2. **Tom pelo valor da compra.** Quanto mais cara e mais pensada a compra (imóvel, tratamento, joia), mais calma,
   clara e séria a página: fundo claro ou escuro profundo, serifa fina ou grotesca leve, um acento sóbrio, dados
   em tabela. Compra de impulso e de diversão (festa, comida, tênis) aceita cor forte, letra pesada e movimento.
   Regra: `publico-tom-pelo-valor`.
3. **Prova concreta perto da ação:** preço "a partir de", tempo de entrega, quantas consultas, número do pé
   esgotado riscado, lote vendido em porcentagem, preço por metro quadrado, documentação conferida.
4. **Uma assinatura só, ligada ao assunto:** câmera que aproxima o prato, retratos dos tatuadores lado a lado,
   tênis que voa da vitrine para a ficha, logo cromado de flyer de festa, prédio que acende andar por andar.
5. **Duas versões do mesmo nicho podem ser opostas e ambas boas:** festival colorido e festa de trap; lançamento
   noturno em 3D e imobiliária clara de dia. O que não pode é a mesma fórmula com outra cor (`ia-formula-da-casa`).

## Por que as reprovadas caíram

| O que foi feito | O que o cliente disse | Regra que evita |
|---|---|---|
| Cardápio em forma de jogo de montar | "entrada feia, não gostei da intenção" | `ideia-mecanica-do-negocio` |
| Nome gigante sobre foto, abas em pílula, galeria 01/04 em todas | "o diretor tem vícios" | `ia-formula-da-casa` |
| Fundo bege apagado, fotos em sépia, desenhos simples feitos à mão | "não gostei de nada" | `layout-foto-na-primeira-tela`, `ia-um-gesto-a-mao` |
| Show em teatro com mapa de poltronas para um público de trap e funk | "aqui acontece muito evento de trap e funk" | `publico-cena-local` |
| Placa amarela que balança e gira, linguagem brincalhona, para quem compra imóvel | "infantil, cômico" | `publico-tom-pelo-valor` |
| Imobiliária séria, mas com foto média e título genérico | aprovada, mas superada pela versão com foto em tela cheia, comparador e custo por mês | `layout-foto-na-primeira-tela` |

Antes deste ciclo, o mesmo cliente já tinha reprovado: página ilustrada sem foto, conceito que precisava de
explicação (tabela de leitura para clínica de olhos, mapa do corpo para tatuagem) e a mesma ideia de tempo (a
hora do dia guiando a página) em várias páginas seguidas (`ia-formula-da-casa`).

## O que os dois sites que vendem ensinam

- **A primeira tela é o produto, não a marca:** um gráfico vivo desenhado na hora (educação financeira), uma joia
  em vídeo na mão de alguém (joalheria). O logo é pequeno.
- **Duas ações, com peso diferente:** uma cheia (a principal) e uma de contorno (a alternativa). Nunca três.
- **Confiança em uma linha:** "de graça, sem recomendação de compra ou venda"; "autenticidade, loja física desde
  2021, pedras naturais". Frases curtas, verificáveis, sem selo.
- **Navegação de produto:** 4 a 7 itens no topo; no celular, a plataforma usa barra de abas embaixo.
- **Detalhes de loja de verdade:** faixa de cupom no topo, aviso de cookies com recusar e aceitar do mesmo
  tamanho, preço com parcela.

## Antes de mostrar (checagem de campo)

- [ ] 40% ou mais da primeira tela do celular é foto ou vídeo do que se vende (ou o produto recortado grande).
- [ ] Até 55 palavras na primeira tela do celular.
- [ ] A interação principal é a mesma que o negócio faz no balcão, no telefone ou na loja.
- [ ] O tom combina com o valor da compra (sério para compra pensada; forte para impulso e diversão).
- [ ] A cena é a do lugar e do público de verdade (o que acontece lá, não o que é bonito em geral).
- [ ] A página não repete 4 ou mais gestos das últimas páginas da casa.
- [ ] Há prova concreta perto da ação (preço, prazo, quantidade, documento).
