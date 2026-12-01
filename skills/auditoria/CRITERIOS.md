# Critérios da nota medida (`scripts/nota.mjs`)

A nota medida vai de 0 a 100. O navegador abre a página em três telas: celular de 390×844, celular de 360×740 e
computador de 1440×900. A página também é aberta com movimento reduzido. Um arquivo local é servido por http,
para a página se comportar como no ar.

Cada verificação vale de 0 a 1 e tem um peso dentro da categoria. A nota da categoria vai de 0 a 10. A nota
geral soma as categorias pelos pesos abaixo.

Os limites vêm de fontes públicas. Quando a fonte não dá número, vale o padrão do diretor, com o motivo escrito.

## Conteúdo

- [Categorias e pesos](#categorias-e-pesos)
- [Verificações](#verificações)
- [Travas](#travas)
- [Faixas da nota](#faixas-da-nota)
- [Nota final com o júri](#nota-final-com-o-júri)
- [O que a nota medida não vê](#o-que-a-nota-medida-não-vê)
- [Fontes](#fontes)

## Categorias e pesos

| Categoria | Peso | Por quê |
|---|---|---|
| Primeira tela | 15 | Em 5 segundos a pessoa decide se fica. Quase todo público chega pelo celular. |
| Celular | 15 | Rolagem lateral e alvos pequenos fazem a pessoa desistir. |
| Leitura e contraste | 15 | O que não se lê não vende. |
| Acessibilidade | 15 | É lei em muitos lugares e amplia o público. |
| Sistema visual | 10 | Poucas fontes, cores e tamanhos dão a cara de marca, não de colagem. |
| Desempenho | 5 | A página lenta perde gente antes de aparecer. Medido sem rede lenta, então pesa menos. |
| Acabamento técnico | 10 | O link compartilhado no WhatsApp, a aba do navegador, o console. |
| Cara de IA e tiques | 15 | Os sinais do detector (`cara-de-ia.mjs`) e as falhas do verificador (`lint.mjs`). A página que parece feita por gerador perde confiança. |

## Verificações

| Categoria | Verificação | Bom (1) | Ruim (0) | Fonte |
|---|---|---|---|---|
| Primeira tela | h1 visível sem rolar (390) | sim | não | Regra `layout-primeira-tela` |
| | Botão visível sem rolar (390) | sim | não | Regra `layout-primeira-tela` |
| | Palavras na primeira tela | até 80 | 160 ou mais | Padrão do diretor: quem chega lê pouco |
| | Corpo do título no celular | 32 px ou mais | 20 px ou menos | Padrão do diretor |
| Celular | Sem rolagem lateral em 390 e 360 | sim | não | WCAG 1.4.10 (refluxo) |
| | Alvos com 24×24 px ou mais | todos | nenhum | WCAG 2.5.8, nível AA. Links dentro de parágrafo são exceção |
| | Alvos com 44×44 px | todos | nenhum | WCAG 2.5.5, nível AAA, e Apple HIG (44 pt) |
| | Corpo do texto no celular | 16 px ou mais | 13 px ou menos | Padrão do diretor. Abaixo de 16 px o iOS dá zoom nos campos |
| Leitura | Contraste AA | 100% dos textos | 80% ou menos | WCAG 1.4.3: 4,5:1, ou 3:1 em texto grande (24 px, ou 18,66 px em negrito) |
| | Texto sobre foto, degradê, canvas ou vídeo | não entra na nota | | Vai para "conferir no olho" |
| | Medida no computador | 35 a 90 caracteres por linha | fora disso | Bringhurst (45 a 75) e Butterick (45 a 90), com folga para colunas estreitas |
| | Entrelinha do corpo | 1,35 ou mais | menos | Butterick (120% a 145%) |
| Acessibilidade | `lang` no `<html>` | sim | não | WCAG 3.1.1 |
| | Um h1 só | sim | não | Regra `a11y-semantica` |
| | Títulos sem pular nível | sim | 3 pulos | WCAG 1.3.1 |
| | Imagens com alt | todas | nenhuma | WCAG 1.1.1 |
| | Campos com rótulo | todos | nenhum | WCAG 1.3.1 e 3.3.2 |
| | Botões e links com nome | todos | nenhum | WCAG 4.1.2 |
| | Foco visível em 12 toques de Tab | todos | nenhum | WCAG 2.4.7. O estilo com foco é comparado ao estilo sem foco |
| | Movimento reduzido: nenhum texto escondido | 0 | 6 ou mais | WCAG 2.3.3 e regra `movimento-reduzido` |
| | Marcos `main` e `nav` | os dois | nenhum | WCAG 1.3.1 |
| Sistema visual | Famílias de letra (mono e system-ui fora da conta) | até 2 | 5 ou mais | Regra `tipo-duas-familias` |
| | Cores diferentes em texto e fundo | até 12 | 28 ou mais | Regra `cor-tokens` |
| | Tamanhos de letra diferentes | até 8 | 16 ou mais | Regra `tipo-escala` |
| | Avisos de cor ou fonte fora das variáveis | 0 | 6 ou mais | Regra `cor-tokens` |
| Desempenho | Peso baixado | até 1,5 MB | 5 MB ou mais | Padrão do diretor para o 4G brasileiro |
| | Pedidos de rede | até 40 | 120 ou mais | Padrão do diretor |
| | Maior pintura (LCP) | até 2,5 s | 4 s ou mais | web.dev, Core Web Vitals |
| | Mudança de layout (CLS) | até 0,1 | 0,25 ou mais | web.dev, Core Web Vitals |
| | Elementos na página | até 1.500 | 3.000 ou mais | Lighthouse, "Avoid an excessive DOM size" |
| Acabamento | `<title>`, description, og:image, favicon, viewport | cada um presente | ausente | Regra `detalhe-superficies` |
| | theme-color | presente | ausente | Vale meio peso |
| | Imagens quebradas | nenhuma | alguma | |
| | Erros no console e pedidos que falharam | 0 | 4 ou mais | |
| Cara de IA | Sinais do detector (peso 4) | 0 | 4 ou mais | `cara-de-ia.mjs`, 21 sinais medidos no DOM e no estilo calculado (veja `diretor-de-design/tiques.md`) |
| | FALHAs do verificador (peso 3) | 0 | 5 ou mais | `REGRAS.md`. O que já foi medido no navegador não conta duas vezes |
| | AVISOs do verificador (peso 1) | 0 | 12 ou mais | `REGRAS.md` |

Entre o bom e o ruim, a nota cai em linha reta. Uma verificação sem nada a medir (página sem imagem, sem
formulário) fica fora da conta e não ganha ponto de graça.

O desempenho é medido sem rede lenta, então mostra o melhor caso. Para o número de verdade, rode o Lighthouse no
endereço publicado com rede de celular.

## Travas

Uma trava segura a nota em **69**, por melhor que seja o resto. É o mesmo princípio do piso do Hallmark: um
defeito grave não se compensa com acabamento.

- Rolagem lateral no celular.
- Nenhuma ação na primeira tela do celular.
- Título com contraste abaixo de 3:1.
- Erro de JavaScript na página.
- Cara de IA forte: 4 sinais ou mais no detector. Um sinal escolhido de propósito sai da conta quando o motivo
  está em "Exceções" no `DESIGN.md` e é tirado à mão; o detector não lê o `DESIGN.md`.
- O júri pode acrescentar travas em `juri.json`. Por exemplo: número ou depoimento inventado, ou a palavra
  provável do público é ruim ("terror", "golpe", "barato", "infantil" quando não é infantil).

## Faixas da nota

| Nota | Leitura |
|---|---|
| 93 ou mais | Nível de prêmio |
| 85 a 92 | Pronto para mostrar |
| 75 a 84 | Bom, falta acabamento |
| 60 a 74 | Corrigir antes de mostrar |
| Abaixo de 60 | Refazer |

## Nota final com o júri

A nota final junta as duas metades: **40% da nota medida e 60% da nota do júri**. O peso maior fica com o júri
porque ideia, público e gosto pesam mais que o piso técnico. A medida garante só o piso.

O júri dá de 1 a 5 em 10 eixos (veja `critica/RUBRICA.md`), e cada nota vale 20 pontos: 3 vira 60, 4 vira 80.
A média segue os pesos dos eixos. As travas das duas metades valem para a nota final.

Uma página tecnicamente perfeita (100) que o júri acha sólida e esquecível (3 em tudo) fica com
0,4 × 100 + 0,6 × 60 = **76**: "bom, falta acabamento". É de propósito. O que leva a 85 é ideia, não piso.

## O que a nota medida não vê

Ela não sabe se a página fala com o público, se há uma ideia ou se a foto é boa. Também não sabe se o texto
convence, se o número tem fonte ou se o contraste sobre a foto funciona. Isso é trabalho do júri e do teste com
pessoas (`critica`, seção 1b). Nota medida alta com júri baixo quer dizer página correta e sem alma.

## Fontes

- WCAG 2.2, critérios 1.1.1, 1.3.1, 1.4.3, 1.4.10, 2.3.3, 2.4.7, 2.5.5, 2.5.8, 3.1.1, 3.3.2 e 4.1.2:
  https://www.w3.org/TR/WCAG22/
- Core Web Vitals (LCP até 2,5 s, CLS até 0,1): https://web.dev/articles/vitals
- Tamanho do DOM (Lighthouse): https://developer.chrome.com/docs/lighthouse/performance/dom-size
- Apple Human Interface Guidelines, alvos de 44 pt:
  https://developer.apple.com/design/human-interface-guidelines/accessibility
- Robert Bringhurst, *The Elements of Typographic Style* (medida de 45 a 75 caracteres).
- Matthew Butterick, *Practical Typography* (medida e entrelinha): https://practicaltypography.com
- Hallmark, de Nutlope (MIT): ideia de travas do piso e de juiz com eixos de 1 a 5.
- Sinais de cara de IA: auditoria de 1.590 páginas de Adrian Krebs e as demais fontes de
  `docs/pesquisa/04-cara-de-ia.md`.
