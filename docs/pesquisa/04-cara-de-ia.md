# Cara de IA: o que designers, estudos e medições dizem (estado em 01/12/2026)

Pesquisa feita em 01/12/2026 para as regras `ia-*`, o detector `cara-de-ia.mjs` e o texto
`skills/diretor-de-design/tiques.md`. Cada fonte diz se mede, opina ou vende algo. Cite com cuidado: só a
auditoria de Krebs e os dois artigos da Universidade de Washington medem; o resto é opinião ou blog de quem vende.

## Conteúdo

- [Resumo](#resumo)
- [Medições](#medições)
- [O que designers renomados dizem](#o-que-designers-renomados-dizem)
- [Catálogos de sinais (blogs)](#catálogos-de-sinais-blogs)
- [Confiança do público](#confiança-do-público)
- [O que o diretor fez com isso](#o-que-o-diretor-fez-com-isso)
- [Teste do próprio diretor](#teste-do-próprio-diretor)
- [Limites](#limites)

## Resumo

1. A cara de IA é **convergência**, não feiura. O modelo escolhe o mais provável, e o mais provável é igual
   para todo mundo.
2. Os sinais são poucos e se repetem: fonte padrão, roxo do Tailwind, degradê, brilho colorido, herói
   centralizado com selo, cartões de ícone, faixa de números, 1-2-3, rótulo em caixa alta, escuro com cinza.
3. Proibir um padrão faz aparecer o próximo da fila ("segunda moda").
4. O que funciona: **atrito antes de gerar** (referência, paleta, "não pode parecer") e **checagem mecânica
   depois**. Texto de orientação sozinho quase não muda nada.
5. Os designers falam de **julgamento, gosto e imperfeição escolhida**. A ferramenta não é o problema; delegar a
   decisão é.

## Medições

### Adrian Krebs, "Design slop" (2026)

https://adriankrebs.ch/blog/design-slop/

- Abriu 1.590 páginas do Show HN num navegador sem tela e leu o DOM e os estilos calculados. Nenhum print julgado
  por modelo: só checagens fixas.
- Sinais: Inter em tudo (sobretudo no herói centralizado); Space Grotesk, Instrument Serif e Geist; palavra em
  itálico com serifa num título em Inter; o "roxo de vibe code"; degradês; brilhos e sombras coloridas; modo
  escuro com corpo cinza e rótulos em caixa alta; selo acima do h1; borda colorida no topo ou à esquerda do
  cartão; cartões iguais com ícone; passos 1-2-3; faixa de números; emoji no menu; shadcn/ui; vidro.
- Faixas: 4 sinais ou mais = alto (22%), 2 ou 3 = médio (32%), 0 ou 1 = baixo (46%). Falso positivo estimado
  de 5% a 10% na conferência à mão.
- Leitura dele: "genérico" e "estéril"; "não é ruim, só sem inspiração". Recomenda desenhar o próprio em vez de
  publicar o padrão do modelo.
- Citação de um designer amigo (sem nome): a borda colorida à esquerda é "quase tão confiável quanto o travessão
  no texto" como sinal de IA.

**Uso no diretor:** o detector segue o mesmo método (DOM e estilo calculado) e as mesmas faixas.

### Boussioux, Zhao e Cho, "One Tool, One Taste?" (arXiv 2609.38183, 2026)

https://arxiv.org/pdf/2609.38183

- 73 páginas iniciais feitas no Lovable por alunos de pós-graduação, cada uma para um negócio real diferente.
  A nota premiava "design criativo e original, que evita a estética genérica de IA".
- 6 formatos de página cobriram 64 das 73 (88%). Mesmo com 73 negócios, o grupo tinha o equivalente a 12
  designs diferentes.
- 48 de 73 heróis escuros. Títulos em Playfair Display (35%) e Cormorant Garamond (17%); corpo em Inter (50%) e
  DM Sans (12%). Ou seja: quem foge do padrão vai para a segunda moda.
- Os pedidos mudaram com o tempo: de "construa" (100% no início) para ajustes de degradê (56% no fim).
- A sensação de autoria não teve relação com a originalidade medida. "Quem constrói não enxerga a própria
  posição numa distribuição que não vê; só a plataforma vê."
- Recomendação: **atrito deliberado** antes de gerar (uma referência visual, uma paleta escolhida, "com o que
  não pode parecer") e mostrar a cada um onde a página cai na distribuição.

**Uso no diretor:** a regra `ia-referencia-nao-adjetivo`, a "ficha da média" e o teste da média na `direcao`.

### Shin, Gao, Pang, Lee, Reinecke e Tseng, "Interrogating Design Homogenization in Web Vibe Coding" (arXiv 2603.13036, 2026)

https://arxiv.org/html/2603.13036v1

- Universidade de Washington e Microsoft Research. Revisão de 63 fontes e uso guiado de seis ferramentas
  (ChatGPT Canvas, Gemini Canvas, Claude Artifacts, Lovable, v0, Replit). Não mede páginas.
- Conclusão: "a busca por geração sem atrito pode piorar a homogeneização e seus danos". Exemplo: o modelo trata
  o layout minimalista como preferência cultural e apaga a densidade de informação comum no design japonês.
- Propostas: perguntas que fazem pensar antes de gerar, âncoras do contexto (tokens, guia de marca, sites
  reais) e aviso quando a saída se afasta delas.

**Uso no diretor:** perguntas de público antes de gerar e o `DESIGN.md` como âncora.

### Tridip Thrizu, Solo Design Studio (jun. 2026)

https://solodesign.cc/blog/ai-design-slop-the-tells/

- Teste do autor, sem revisão: 6 componentes em três versões (sem regra, com orientação escrita, com checagem
  mecânica). A orientação escrita foi igual ou pior em 5 de 6. A checagem mecânica derrubou os vícios para perto
  de zero (exemplo: cabeçalho de 8,3 para 0).
- Catálogo da segunda moda: âmbar quente lavando tudo, brilho escuro atrás do cartão do herói, rótulo em caixa
  alta com ponto e linha, verde "seguro" depois do índigo proibido, mono no corpo, serifa e itálico em tudo,
  bento com seis cores, travessões, entrada em cascata.
- Vende um kit de 50 regras.

**Uso no diretor:** o detector, a nota que trava e o gancho do `lint.mjs`. A seção "segunda moda" do
`tiques.md`.

### Anthropic, "Prompting for frontend aesthetics" (cookbook)

https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics

- Nomeia o problema como "distributional convergence": sem direção, o modelo cai no mais provável (Inter, roxo
  sobre branco, layout previsível).
- Recomenda direção concreta de tipografia, cor, movimento e fundo, e variar entre gerações.

## O que designers renomados dizem

- **Brian Collins** (cofundador da COLLINS), Design Week, 01/09/2025
  (https://www.designweek.co.uk/how-is-collins-using-ai/): a IA "vai deixar o trabalho medíocre ainda mais
  medíocre". "O julgamento, ao contrário da IA, não se pede por prompt." "IA é uma ferramenta. Não é diretor de
  criação." "O maior defeito? Nenhum discernimento." Cita Charles Eames: "Nunca delegue o seu entendimento."
- **Fast Company**, Mark Wilson, 09/01/2026
  (https://www.fastcompany.com/91462141/the-biggest-brand-trends-coming-in-2026), com chefes de estúdio:
  - Emily Oberman (sócia da Pentagram): "O imperfeito vai ficar mais interessante e mais forte." Defende o design
    "exatamente não muito certo", errado de propósito.
  - Lisa Smith (Uncommon): "Inovação em todo lugar. Originalidade em lugar nenhum." Chama a mesmice de
    "problema de confiança".
  - Tosh Hall (JKR): "O trabalho ficou mais fácil de fazer e mais difícil de lembrar."
  - Jowey Roden (Koto): o design virou "o mínimo para entrar no jogo", não o que diferencia.
  - Jason Cieslak (Siegel+Gale): marcas que vencem "não vão soar como escritas pelo algoritmo" e são "estreitas
    de propósito".
  - Talia Cotton (Cotton): ofício é "o trabalho que exige controle sério e atenção ao detalhe".
  - Contraponto, Rion Harmon (Day Job): "Marcas não precisam parecer humanas para agradar."
  - Sinais de marca citados: o "logo de redemoinho" (círculos amorfos e vórtices), anéis brilhantes, degradês
    abstratos, design "achatado pelo algoritmo", "marca por autocompletar".
- **Koto**, 06/01/2026, resumo da mesma matéria: "Quando a ferramenta está ao alcance de todos, executar deixa de
  diferenciar. O gosto diferencia." Os designers respondem "voltando ao ofício, ao detalhe e à imperfeição
  escolhida".

**Uso no diretor:** a regra `ia-um-gesto-a-mao`, a pergunta "o que só este projeto tem" e o eixo `ideia` do júri.

## Catálogos de sinais (blogs)

Fontes de quem vende serviço ou ferramenta. Valem como lista, não como prova.

- **925 Studios**, 14/06/2026 (https://www.925studios.co/blog/ai-slop-design-tells): Inter, degradê de índigo
  para roxo ligado ao `indigo-500` do Tailwind, três cartões arredondados com sombra e ícone de linha fina,
  herói escuro, botão "Get Started" em degradê, título sem peso ("Build faster. Ship smarter."). Cita, de segunda
  mão, a piada de Adam Wathan sobre o `bg-indigo-500` do Tailwind UI.
- **Developers Digest** (https://www.developersdigest.tech/blog/ai-design-slop-and-how-to-spot-it) e
  **Interfacekit** (https://blog.interfacekit.io/why-ai-generated-websites-all-look-the-same): os mesmos sinais e
  a ligação com os padrões do Tailwind e do shadcn/ui.
- **Sinton Agency**, 23/07/2026 (logos): símbolo genérico (redemoinho, folha, globo), detalhe fino demais,
  degradê e bisel 3D, espaçamento torto, arquivo PNG em vez de vetor, some em 16 px, uma versão só. Teste de 10
  minutos: favicon, cinza, zoom de 400%, ao lado dos concorrentes.
- **Venngage**, 12/08/2026 (https://venngage.com/blog/ai-slop-in-design/): tipografia "quase certa" (kerning,
  linha de base, peso do traço), as mesmas faixas, círculos e caixas em peças que não têm relação.

**Uso no diretor:** a tabela de sinais do `tiques.md` e as regras `ia-logo-generico` e `ia-imagem-gerada`.

## Confiança do público

- **Kinsta/Propeller** (2026, 1.008 consumidores dos EUA, citado pelo blog da Humbl Design): 58% confiam menos no
  conteúdo quando acham que foi feito por IA.
- **NN/g**, Rachel Banawa, 21/08/2026 (https://www.nngroup.com/articles/ai-generated-images/): 77 pessoas, seis
  versões de uma página que só mudavam a foto do herói. As fotos de IA foram tão bem quanto as de banco de imagem.
  Mas quem **suspeitou** de IA deu nota menor ao site. Conferir: texto, mãos, telas, reflexos e fundo.
- **MDPI, Data 2025** (223 pessoas, loja feita com ChatGPT e DALL-E): saber que era IA não derrubou a avaliação.
  Ou seja: o problema não é a IA em si, é **parecer** genérico ou falso.

**Uso no diretor:** foto de gente, lugar e trabalho é sempre real (`ia-imagem-gerada`), e a trava "cara de IA
forte" no júri.

## O que o diretor fez com isso

| Achado | Onde virou regra |
|---|---|
| Os sinais se medem no DOM | `skills/auditoria/scripts/cara-de-ia.mjs` (21 sinais) e a categoria "Cara de IA e tiques" da nota |
| 4 sinais ou mais = alto | A nota trava em 69 com 4 sinais ou mais |
| Orientação escrita sozinha falha | Detector antes de mostrar, gancho do `lint.mjs` com os avisos `ia-*` |
| Segunda moda | `ia-segunda-moda` e o sinal `fonte-da-moda` |
| Atrito antes de gerar | `ia-referencia-nao-adjetivo`, ficha da média e teste da média na `direcao` |
| Gosto, julgamento e imperfeição | `ia-um-gesto-a-mao` e a regra 4 do juiz ("compare com a média") |
| Logo de redemoinho | `ia-logo-generico` e a linha "Cara de IA" na `marca` |
| Desconfiança de imagem gerada | `ia-imagem-gerada` |
| Convergência entre rodadas (teste abaixo) | `ia-primeira-ideia` |

## Teste do próprio diretor

Eval `evals/pagina-original/`: uma barbearia em Curitiba, um `index.html`, sem perguntas. Três rodadas com o
diretor e três sem, todas com o mesmo modelo. O detector contou:

| | Rodada 1 | Rodada 2 | Rodada 3 |
|---|---|---|---|
| Com o diretor | 2 (leve) | 2 (leve) | 3 (leve) |
| Sem o diretor | 8 (forte) | 3 (leve) | 4 (forte) |

O que voltou nas seis, com e sem o diretor: o bordão "Corte na régua. Sem enrolação." (4 de 6), a última
palavra do título em caixa alta na cor de acento e a paleta quase-preto, osso e vermelho (5 de 6). As regras
tiram os vícios visíveis; a convergência da primeira ideia precisa de processo (`ia-primeira-ideia`).

## Limites

- As faixas de Krebs contam heurísticas; não provam autoria de IA. Um site feito à mão pode acender 4 sinais.
- O estudo do Lovable não tem grupo de comparação feito sem IA, e a semelhança foi medida por modelo de visão,
  não por pessoas.
- O teste da Solo Design é do próprio autor, sem tamanho de amostra por célula.
- Os números de confiança são de pesquisas nos EUA.
- O teste do diretor tem três rodadas por lado: mostra direção, não prova.
