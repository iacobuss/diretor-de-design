# Cara de IA: os vícios e o processo contra a média

Um site "com cara de IA" não é feio. Adrian Krebs mediu 1.590 páginas e chamou o resultado de genérico e estéril:
"não é ruim, só sem inspiração". O problema é que ele some. Quem vê reconhece o padrão em segundos e confia menos:
em pesquisas com consumidores, 58% dizem confiar menos no que acham que foi feito por IA. Em sites, isso pesa no
contato que não acontece.

Fontes e números: `docs/pesquisa/04-cara-de-ia.md`.

## Conteúdo

- [Por que acontece](#por-que-acontece)
- [Os sinais que o detector mede](#os-sinais-que-o-detector-mede)
- [A segunda moda](#a-segunda-moda-o-que-aparece-quando-você-proíbe-a-primeira)
- [O que volta mesmo com as regras](#o-que-volta-mesmo-com-as-regras)
- [Outros tiques](#outros-tiques-pedem-olho)
- [Logo, imagem e texto](#logo-imagem-e-texto)
- [O processo contra a média](#o-processo-contra-a-média-antes-de-gerar)
- [Palavras proibidas na direção](#palavras-proibidas-na-direção)

## Por que acontece

- **Convergência para a média.** O modelo escolhe o que é mais provável, e o mais provável é o que mais apareceu
  nos dados. A Anthropic chama isso de "distributional convergence".
- **Padrões de ferramenta viraram estética.** O `bg-indigo-500` do Tailwind UI e os componentes do shadcn/ui sem
  personalizar estão em milhões de sites, e os modelos aprenderam com eles. Adam Wathan, criador do Tailwind,
  pediu desculpas em público em 2025.
- **Pedido por adjetivo.** "Limpo, moderno, profissional" não diz nada, e o modelo preenche com a média. O estudo
  da Universidade de Washington (2026) propõe **atrito produtivo**: referência, paleta e "com o que não pode
  parecer" antes de gerar.
- **Ninguém vê a média de onde está.** Num estudo com 73 sites feitos com IA por pessoas instruídas a "evitar a
  estética genérica de IA", 6 formatos cobriram 88% das páginas. Mesmo assim, quem fez sentia o próprio site como
  original. "Quem constrói não enxerga a própria posição numa distribuição que não vê."
- **Proibir não basta.** Com Inter proibida, vem Space Grotesk. Com índigo proibido, vem um verde "seguro". O que
  quebra a fila é **escolher por motivo**, não proibir.
- **Instrução escrita sozinha falha.** Num teste com e sem regras, o texto de orientação não diminuiu os vícios em
  5 de 6 componentes. Uma checagem mecânica derrubou os vícios para perto de zero. Por isso o diretor tem o
  detector, a nota e o gancho, além deste texto.

## Os sinais que o detector mede

`node skills/auditoria/scripts/cara-de-ia.mjs <página>` abre a página no navegador e conta os sinais. A
`nota.mjs` também conta. **0 ou 1 sinal: limpa. 2 ou 3: leve. 4 ou mais: forte, e a nota trava em 69.**
Um sinal pode ser escolha: registre o motivo no `DESIGN.md` em "Exceções".

| Sinal | O que é | No lugar |
|---|---|---|
| `fonte-padrao` | Inter, Roboto, Arial, Poppins, Montserrat ou a do sistema no título e no corpo | Uma fonte de título com voz, escolhida pelo público e pela ideia |
| `fonte-da-moda` | Space Grotesk, Geist, Instrument Serif, Playfair com Cormorant, DM Sans, Satoshi, Manrope | Idem: o motivo vem do mundo do público, não da moda |
| `roxo-padrao` | Acento roxo, índigo ou violeta (`#6366F1`, `#8B5CF6`, `#667EEA`) | Cor tirada do mundo do público (fachada, embalagem, uniforme) |
| `degrade` | Degradê colorido em fundo, botão ou texto | Cor sólida com intenção; profundidade por foto ou tipo |
| `brilho-colorido` | Sombra colorida grande, o "glow" | Sombra neutra pequena, ou nenhuma |
| `vidro` | `backdrop-filter: blur` em cartões sobre fundo liso | Superfície sólida; vidro só sobre conteúdo real |
| `heroi-centralizado` | Título, frase e dois botões empilhados no centro | Primeira tela composta pelo tipo de negócio (foto, produto, trabalho) |
| `selo-acima-do-titulo` | Pílula "✨ Novo: …" acima do h1 | A novidade é o título |
| `rotulo-acima` | Rótulo pequeno em caixa alta acima de cada título | Título bom sozinho |
| `borda-lateral` | Cartão com borda grossa colorida só na esquerda ou no topo | Destaque por tipo ou lugar |
| `cartoes-com-icone` | Três ou mais cartões iguais de ícone, título e texto | Lista, tabela, foto por item ou um destaque |
| `faixa-de-numeros` | "10k+ · 99% · 24/7" lado a lado | Um número real, com fonte, junto do que prova |
| `passos-123` | "Como funciona" em 1, 2, 3 sem processo de verdade | Mostrar o processo real, ou cortar |
| `tudo-em-cartao` | Caixas arredondadas com borda e sombra em tudo, cartão dentro de cartão | Espaço, linha e grade; cartão só para unidade |
| `escuro-cinza` | Fundo quase preto com texto cinza médio | Escuro só pela cena de uso, com corpo de contraste alto |
| `emoji-icone` | Emoji no lugar de ícone | Ícone desenhado no mesmo traço, ou nada |
| `palavra-destacada` | Uma palavra do título em itálico, outra fonte ou outra cor | Ênfase por tamanho, quebra de linha ou imagem |
| `texto-generico` | "Potencialize", "solução completa", "tudo o que você precisa", "next level" | Um fato do negócio |
| `titulo-em-fragmentos` | "Rápido. Simples. Seguro." | Uma frase com fato |
| `travessao` | Travessões demais no texto | Ponto, vírgula, dois-pontos |
| `aparece-em-tudo` | Toda seção escondida esperando "subir e aparecer" | Um momento autoral; o resto entra quieto |

## A segunda moda (o que aparece quando você proíbe a primeira)

Trocar um padrão pelo seguinte da fila também é cara de IA. Fique atento a:

- **Fontes:** Space Grotesk, Geist, Instrument Serif, Playfair Display com Cormorant Garamond, DM Sans, Satoshi,
  Clash Display, e mono no corpo para parecer "técnico".
- **Cor:** verde "seguro", âmbar quente lavando tudo, creme com serifa e terracota, quase-preto com um acento
  ácido ou vermelho, bento com seis cores de acento.
- **Layout:** bento com cartões de tamanhos variados por reflexo, herói escuro com cartão brilhando atrás,
  linhas finas de jornal em tudo.
- **Movimento:** entrada em cascata (stagger) em toda a página.

Nenhuma é proibida. Todas precisam de motivo escrito.

## O que volta mesmo com as regras

No teste com 6 páginas para a mesma barbearia (3 com o diretor, 3 sem), as regras derrubaram os sinais de 3 a 8
para 2 ou 3. Mas três coisas voltaram em quase toda rodada, com e sem o diretor:

- **O mesmo bordão.** "Corte na régua. Sem enrolação." em 4 das 6. "Sem enrolação", "sem frescura" e "sem
  complicação" agora contam como texto de template.
- **A última palavra do título em caixa alta e na cor de acento** ("RÉGUA.", "FEITO."). É a `palavra-destacada`
  de novo, com outra roupa.
- **A mesma paleta:** quase-preto `#14110F`, osso e um vermelho, em 5 das 6.

O remédio não é proibir mais uma frase: é a regra `ia-primeira-ideia`. Gere três versões, descarte a mais
provável e escolha pelo público.

## A fórmula da casa (entre projetos)

Proibir os vícios de todo mundo não basta: o diretor cria os próprios. Numa série de modelos para o mesmo
portfólio, três páginas seguidas abriram com o nome do negócio gigante sobre uma foto, usaram abas com pílula,
galeria "01 / 04" e balão do WhatsApp. Cada uma foi aprovada; juntas, pareciam a mesma página. Antes de cada
projeto novo, faça o inventário dos gestos das últimas entregas e troque pelo menos 4 (regra
`ia-formula-da-casa`).

## Outros tiques (pedem olho)

| Tique | Por que parece barato | No lugar |
|---|---|---|
| Numeração 01 / 02 / 03 sem sequência real | Finge ordem | Numerar só passos de verdade |
| Fonte mono para parecer técnico | Fantasia | Mono só para código e dados |
| "A · B · C" e "→" em todo link | Metadado de template | Frase normal; seta só onde há movimento |
| Janela de navegador desenhada em volta do print | Moldura falsa | Print limpo, grande, no aparelho real |
| Sombra dura deslocada (neo-brutalismo por reflexo) | Moda | Só se a direção é brutalista de verdade |
| Máscara geométrica em foto (círculo, blob) | Enfeite | Foto inteira, recortada pelo assunto |
| Mesmo raio e sombra em tudo | Sem hierarquia | Raio e elevação com papel |
| Sequência herói, logos, 3 recursos, 1-2-3, depoimentos, 3 planos, FAQ, faixa final | É o molde | Ordem pelo que o público precisa para decidir (regra `ia-estrutura-pela-materia`) |
| Gráfico decorativo sem dado | Finge produto | Print real ou nada |
| Só o caminho feliz (sem vazio, erro, carregando) | Demonstração, não produto | Todos os estados |

## Logo, imagem e texto

- **Logo:** redemoinho, anel brilhante, globo, folha genérica, onda, monograma em círculo com degradê, letra 3D
  com bisel. Reprova também se não funciona em 16 px, numa cor só e em vetor (regra `ia-logo-generico`).
- **Imagem:** pessoas perfeitas demais, mãos e texto errados, reflexo impossível, fundo derretido, ilustração 3D
  de massinha genérica, blobs. Foto de gente, lugar e trabalho é sempre real (regra `ia-imagem-gerada`).
- **Texto:** verbos de palco ("eleve", "transforme", "potencialize", "desbloqueie"), "solução completa",
  "experiência única", "sem complicação", fragmentos com ponto, travessão a cada frase, três adjetivos em fila,
  "não é só X, é Y". Troque cada um por um fato: horário, preço, nome, número com fonte.

## O processo contra a média (antes de gerar)

Faça isto em toda página, marca ou peça, nesta ordem:

1. **Ficha da média.** Escreva em 5 linhas a versão que qualquer gerador faria para este pedido: fonte, cor,
   primeira tela, ordem das seções, frase do título. É o que você **não** vai entregar. Inclua a primeira
   frase e a primeira paleta que vieram à sua cabeça: elas são a média (regra `ia-primeira-ideia`).
2. **Âncoras reais.** Tenha de 3 a 6 referências concretas (sites, peças, objetos do mundo do público), cada uma
   com o motivo. Escreva também "não pode parecer: …" (regra `ia-referencia-nao-adjetivo`).
3. **Escolha por motivo.** Cada fonte, cor e estrutura ganha uma frase no `DESIGN.md` que liga a escolha ao
   público ou à ideia. "Porque é bonita" ou "porque não é Inter" não são motivos (regra `ia-segunda-moda`).
4. **Teste da média.** Compare cada direção com a ficha da média: ela precisa diferir em pelo menos 4 dos 5
   pontos. Se não difere, troque decisões até diferir.
5. **Um gesto à mão.** Nomeie o elemento que só este projeto tem: foto própria, letra desenhada, dado real,
   material do mundo do cliente, imperfeição escolhida (regra `ia-um-gesto-a-mao`).
6. **Inventário da casa.** Liste os gestos das últimas 3 a 6 entregas (primeira tela, catálogo, galeria,
   fechamento, ordem) e troque pelo menos 4 nesta (regra `ia-formula-da-casa`).
7. **Detector antes de mostrar.** Rode `cara-de-ia.mjs` (ou `nota.mjs`). Com 2 sinais ou mais, corrija ou
   registre o motivo antes de mostrar a qualquer pessoa.

## Palavras proibidas na direção

"Limpo", "moderno", "elegante", "minimalista", "premium", "clean", "sleek", "profissional". Não descrevem nada.
Peça um extremo com imagem: "editorial de revista de moda", "oficina de marcenaria", "painel de avião",
"cartaz de show punk", "bula de remédio suíça", "loja de discos dos anos 70".
