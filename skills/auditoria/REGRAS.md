# Regras do diretor de design (v1.4.0)

> Gerado por `npm run build` a partir de `regras/`. Não edite à mão: edite a regra e rode o build.

74 regras em 12 grupos, por impacto. As marcadas com **[lint]** são conferidas
automaticamente por `scripts/lint.mjs`; as marcadas com **[detector]**, pelo detector de cara de IA no navegador
(`scripts/cara-de-ia.mjs`, também dentro de `scripts/nota.mjs`); as outras pedem olho (crítica, teste com o público, navegador).

## Índice

| # | Grupo | Impacto | Regras |
|---|---|---|---|
| 1 | O público decide | CRÍTICO | `publico-cena-local`, `publico-linguagem`, `publico-primeiro`, `publico-teste-real`, `publico-tom-pelo-valor`, `publico-tres-gostos` |
| 2 | Verdade e direitos | CRÍTICO | `verdade-ia-honesta`, `verdade-nada-inventado`, `verdade-referencia-so-ideia`, `verdade-sem-marca-alheia` |
| 3 | Acessibilidade | CRÍTICO | `a11y-alt`, `a11y-alvo`, `a11y-contraste`, `a11y-foco-visivel`, `a11y-sem-js`, `a11y-semantica`, `a11y-zoom` |
| 4 | Ideia e direção | ALTO | `ideia-espelho`, `ideia-hipotese`, `ideia-mecanica-do-negocio`, `ideia-tipo-de-negocio`, `ideia-uma-assinatura`, `ideia-uma-so` |
| 5 | Contra a cara de IA | ALTO | `ia-borda-lateral`, `ia-brilho-colorido`, `ia-escuro-cinza`, `ia-estrutura-pela-materia`, `ia-faixa-de-numeros`, `ia-fonte-padrao`, `ia-formula-da-casa`, `ia-heroi-centralizado`, `ia-imagem-gerada`, `ia-logo-generico`, `ia-passos-123`, `ia-primeira-ideia`, `ia-referencia-nao-adjetivo`, `ia-roxo-padrao`, `ia-segunda-moda`, `ia-selo-acima-do-titulo`, `ia-titulo-em-fragmentos`, `ia-travessao`, `ia-tudo-em-cartao`, `ia-um-gesto-a-mao`, `ia-vidro` |
| 6 | Marca e logo | ALTO | `marca-em-contexto`, `marca-pequeno`, `marca-simbolo-com-motivo`, `marca-uma-cor` |
| 7 | Tipografia | ALTO | `tipo-duas-familias`, `tipo-escala`, `tipo-medida`, `tipo-sem-destaque-reflexo` |
| 8 | Cor | ALTO | `cor-60-30-10`, `cor-cena-de-uso`, `cor-sem-gradiente-enfeite`, `cor-tokens` |
| 9 | Layout e estrutura | MÉDIO-ALTO | `layout-foto-na-primeira-tela`, `layout-numeracao-falsa`, `layout-primeira-tela`, `layout-ritmo`, `layout-sem-cartoes-iguais`, `layout-sem-rolagem-lateral`, `layout-sem-rotulo-acima` |
| 10 | Movimento | MÉDIO | `movimento-interrompivel`, `movimento-reduzido`, `movimento-sem-transition-all`, `movimento-transform-opacity`, `movimento-um-momento` |
| 11 | Texto de interface | MÉDIO | `texto-botao-diz-acao`, `texto-palavras-vazias` |
| 12 | Acabamento | BAIXO-MÉDIO | `detalhe-estados`, `detalhe-sem-emoji-icone`, `detalhe-setas`, `detalhe-superficies` |

---

# 1. O público decide

**Impacto:** CRÍTICO. Beleza é relativa. Quem decide se o design funciona é o público, não o cliente nem o diretor. Errar aqui invalida todo o resto.

## `publico-cena-local` Desenhe para a cena que acontece no lugar, não para a cena bonita em geral

**Impacto: ALTO**

Antes de escolher a direção, descubra o que esse tipo de negócio é **naquela cidade e para aquele público**:
que eventos lotam, que lojas o público já usa, que páginas e perfis ele segue, como os concorrentes vendem.
Anote três fatos com fonte (agenda da cidade, plataforma de ingressos, perfis locais). A direção parte deles.

**Por quê:** Um "evento" pode ser festival de música, show em teatro, baile funk ou corrida de rua, e cada um
tem códigos visuais que o público reconhece em um segundo. Acertar a estética do gênero errado é errar tudo.

**Errado:**

```
Pedido: "página de evento" numa cidade onde lotam festas de trap e funk.
Entrega: show de cantor com violão em teatro, com mapa de poltronas.
```

**Certo:**

```
Pesquisa: agenda local e plataformas de ingresso mostram trap, funk e eletrônica.
Entrega: preto, logo cromado de flyer, line-up em stories, lotes com contagem e camarote.
```

Referência: medição de campo em `pagina/campo.md`; skill `briefing` (retrato do público).

## `publico-linguagem` Fale a língua do público

**Impacto: ALTO**

Títulos e botões usam as palavras que o público usa (tirar dos comentários, avaliações e mensagens), não jargão de designer ou de marketing.

**Por quê:** O público decide em segundos; palavra estranha é atrito e desconfiança.

**Errado:**

```
"Soluções digitais disruptivas para alavancar sua presença online."
```

**Certo:**

```
"Seu negócio no Google e no WhatsApp em 15 dias."
```

Referência: Nielsen, heurística 2 (linguagem do mundo real)

## `publico-primeiro` Comece pelo retrato do público

**Impacto: CRÍTICO**

Nenhuma direção, cor ou layout antes de saber quem é o público principal, o que ele consome e o que ele acha bonito, confiável e suspeito.

**Por quê:** O que agrada ao cliente ou ao designer pode afastar o público. Um portfólio escuro "de console" agradou ao dono e foi lido como "site de filme de terror" por quem ia contratar.

**Errado:**

```
"Vou fazer escuro com neon porque fica moderno."
```

**Certo:**

```
"O público são donos de loja de bairro, 35–55 anos, que usam WhatsApp e Instagram e confiam em foto real e rosto. Claro, foto, botão de WhatsApp."
```

Referência: Neumeier, The Brand Gap; Collins (marca como comportamento)

## `publico-teste-real` Teste com 3–5 pessoas do público antes de fechar

**Impacto: CRÍTICO**

Antes de dar uma direção, um logo ou uma primeira tela por pronta, mostre a 3–5 pessoas do público: 5 segundos, primeira palavra, preferência entre opções e a ação principal no celular delas.

**Por quê:** A sua nota é palpite; a reação do público é dado. Duas pessoas dizendo a mesma palavra ruim é um problema real.

**Errado:**

```
Entregar com "ficou ótimo" sem ninguém de fora ter visto.
```

**Certo:**

```
Entregar com "3 de 4 pessoas disseram 'confiável'; uma achou o botão pequeno, aumentei" ou "ainda não validado com o público".
```

Referência: Teste de 5 segundos; Nielsen (5 usuários acham a maioria dos problemas)

## `publico-tom-pelo-valor` O tom acompanha o valor e o peso da compra

**Impacto: ALTO**

Compra cara e pensada (imóvel, tratamento de saúde, joia, serviço jurídico ou financeiro) pede página calma,
clara e séria: muito respiro, uma cor sóbria, letra fina ou grotesca leve, dados em tabela, frases curtas e
diretas, nenhuma piada. Compra de impulso ou de diversão (festa, comida, tênis, ingresso) aceita cor forte,
letra pesada, gíria do público e movimento.

**Por quê:** O comprador de alto valor procura sinais de que não vai ser enganado. Brincadeira visual (placa
que balança, desenho fofo, texto engraçadinho) lê como amadorismo e derruba a confiança. No outro extremo,
festa séria demais parece cara e chata.

**Errado:**

```
Imobiliária de alto padrão com placa amarela de "Vende-se" que gira ao tocar e plaquinhas de preço balançando.
```

**Certo:**

```
Imobiliária de alto padrão: foto do imóvel em tela cheia, ficha técnica, preço por metro quadrado,
custo por mês e "visita privada". Festa de trap: preto, logo cromado, line-up em stories e lote acabando.
```

Referência: medição de campo em `pagina/campo.md`; Cialdini (autoridade); Kahneman (sistema 1 e 2).

## `publico-tres-gostos` Separe o gosto do público, do cliente e o seu

**Impacto: CRÍTICO**

Em toda proposta, diga de onde vem cada decisão: do público, do cliente ou de você. Quando cliente e público discordam, mostre a diferença e recomende o público.

**Por quê:** Misturar os três esconde o risco. O cliente aprova sem saber que está decidindo contra quem compra.

**Errado:**

```
"Fiz vermelho e preto porque você gosta."
```

**Certo:**

```
"Vermelho e preto vêm do seu gosto; o público (famílias) lê como agressivo. Recomendo o vermelho só no botão, fundo claro."
```

Referência: Haviv: "not about what one likes or dislikes: it's about what works"

---

# 2. Verdade e direitos

**Impacto:** CRÍTICO. Nada inventado, nada copiado, nada gerado que finja ser real. Um erro aqui custa confiança ou processo.

## `verdade-ia-honesta` Imagem gerada por IA é declarada e limpa

**Impacto: ALTO**

IA gera cenário, textura e mockup, nunca o logo, nunca pessoa real, nunca "no estilo de" artista vivo. Diga ao cliente o que é gerado e confira a licença comercial do modelo.

**Por quê:** Logo gerado não é registrável nem pensado; pessoa real gerada é risco de imagem; licença errada é risco comercial.

**Errado:**

```
Gerar o logo por IA e entregar como desenho próprio.
```

**Certo:**

```
Desenhar o sinal em vetor; usar IA só para o mockup da fachada, avisando que é simulação.
```

Referência: Licenças dos modelos (ex.: pesos FLUX não comerciais)

## `verdade-nada-inventado` Nada inventado [lint]

**Impacto: CRÍTICO**

Número, cliente, logo de cliente, depoimento, prêmio ou selo só se for real e autorizado. O que falta fica [A PREENCHER].

**Por quê:** Métrica inventada é mentira para o público e risco jurídico para o cliente. É também o tique de IA mais fácil de perceber.

**Errado:**

```
"+500 clientes satisfeitos ★★★★★"
```

**Certo:**

```
"[A PREENCHER: número real de clientes]" ou um depoimento real com nome e foto autorizada.
```

Referência: Hallmark, piso; Código de Defesa do Consumidor (propaganda enganosa)

## `verdade-referencia-so-ideia` De referências, só estrutura e ideia

**Impacto: CRÍTICO**

Use referências para aprender estrutura, ritmo e tratamento. Nunca copie texto, arte, foto, código ou layout inteiro.

**Por quê:** Cópia é infração e deixa o cliente igual a outro. A referência é ponte, não molde.

**Errado:**

```
Recriar o site premiado trocando só o nome.
```

**Certo:**

```
"Da referência 4 pegamos o título gigante sobre foto fechada; tipo, cor e conteúdo são nossos."
```

Referência: Rauno Freiberg (copiar para aprender, não para entregar)

## `verdade-sem-marca-alheia` Sem marca de terceiros como enfeite

**Impacto: ALTO**

Não use logos, personagens, produtos ou consoles de outras marcas como decoração. Só quando é conteúdo real (cliente real, autorizado).

**Por quê:** Uso de marca alheia confunde o público e pode infringir direitos.

**Errado:**

```
Mockup com logos de grandes empresas "para dar credibilidade".
```

**Certo:**

```
Mockups neutros; logos só de clientes reais com permissão.
```

Referência: Lei de Propriedade Industrial (Brasil, 9.279/96)

---

# 3. Acessibilidade

**Impacto:** CRÍTICO. Se uma pessoa não consegue usar, o design falhou para ela. Também é exigência legal em muitos países.

## `a11y-alt` Imagem com alt útil [lint]

**Impacto: ALTO**

Toda <img> tem alt: descrição útil quando informa, alt="" quando é decorativa.

**Por quê:** Leitor de tela lê o nome do arquivo quando falta alt.

**Errado:**

```
<img src="IMG_2034.jpg">
```

**Certo:**

```
<img src="salao.jpg" alt="Salão cheio numa sexta à noite">
```

Referência: WCAG 1.1.1

## `a11y-alvo` Alvos de toque de pelo menos 44 px

**Impacto: ALTO**

Botões e links tocáveis com área mínima de 44×44 px e espaço entre eles.

**Por quê:** Dedo é maior que cursor. Alvo pequeno gera toque errado e desistência.

**Errado:**

```
Ícones de 20 px colados no rodapé.
```

**Certo:**

```
Área de toque de 44 px com padding, mesmo com ícone pequeno.
```

Referência: WCAG 2.5.8; Fitts

## `a11y-contraste` Contraste AA

**Impacto: CRÍTICO**

Texto normal ≥ 4.5:1, texto grande (≥ 24 px ou 19 px negrito) e ícones ≥ 3:1, inclusive sobre foto.

**Por quê:** Texto fraco some no sol, na tela barata e para quem enxerga menos.

**Errado:**

```
Cinza #999 sobre branco para o texto principal (2.8:1).
```

**Certo:**

```
#595959 sobre branco (7:1) ou escurecer a foto sob o título.
```

Referência: WCAG 2.2, 1.4.3

## `a11y-foco-visivel` Foco visível em todo interativo [lint]

**Impacto: CRÍTICO**

Todo link, botão e campo mostra foco claro com :focus-visible. Nunca remova o contorno sem pôr outro.

**Por quê:** Quem navega por teclado fica perdido sem foco. É critério WCAG 2.4.7.

**Errado:**

```
button:focus{outline:none}
```

**Certo:**

```
button:focus-visible{outline:2px solid var(--cor-acento);outline-offset:3px}
```

Referência: WCAG 2.2, 2.4.7 e 2.4.11

## `a11y-sem-js` Conteúdo visível sem JavaScript

**Impacto: ALTO**

O conteúdo aparece sem JS; o JS só melhora (anima, carrega mais). Nada começa com opacity:0 esperando script.

**Por quê:** Script que falha ou demora deixa a página em branco.

**Errado:**

```
.secao{opacity:0} /* o JS revela */
```

**Certo:**

```
.js .secao{opacity:0} com a classe js posta pelo próprio script, ou animação só em CSS.
```

Referência: Progressive enhancement

## `a11y-semantica` HTML semântico [lint]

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

## `a11y-zoom` Nunca bloqueie o zoom [lint]

**Impacto: CRÍTICO**

A meta viewport não tem user-scalable=no nem maximum-scale=1.

**Por quê:** Bloquear zoom exclui quem precisa ampliar o texto.

**Errado:**

```
<meta name="viewport" content="width=device-width, maximum-scale=1, user-scalable=no">
```

**Certo:**

```
<meta name="viewport" content="width=device-width, initial-scale=1">
```

Referência: WCAG 1.4.4

---

# 4. Ideia e direção

**Impacto:** ALTO. Uma ideia própria, com lógica interna, é o que separa design memorável de template.

## `ideia-espelho` Teste do espelho

**Impacto: ALTO**

Troque o nome do cliente pelo do concorrente. Se a página ainda servisse, falta uma decisão específica dele.

**Por quê:** Design genérico não diferencia; o público não lembra de quem é.

**Errado:**

```
Herói "Qualidade e compromisso" com foto de banco de imagens.
```

**Certo:**

```
Herói com a foto real da equipe na obra e o bairro que eles atendem.
```

Referência: Neumeier (zag); Koto (auditoria da categoria)

## `ideia-hipotese` Toda direção é hipótese, com argumento contra

**Impacto: ALTO**

Apresente cada direção com: em que se apoia (público, referência, princípio), o melhor argumento contra ela e pelo menos uma alternativa.

**Por quê:** Seguir uma linha só porque parece certa esconde o risco e tira a decisão do cliente.

**Errado:**

```
"A direção é esta."
```

**Certo:**

```
"Recomendo A (o público confia em foto real). Contra: pode parecer comum. Alternativa: B, mais ousada, com risco de afastar o público mais velho."
```

Referência: Bierut (faixa de opções com raciocínio)

## `ideia-mecanica-do-negocio` A interação principal é a do negócio, não um brinquedo

**Impacto: ALTO**

O gesto mais rico da página é o que o negócio faz de verdade com o cliente: escolher do cardápio e pedir, marcar
um horário em dias reais, escolher o tamanho, comprar o lote, pedir orçamento a uma pessoa, comparar dois imóveis
e ver o custo por mês. A assinatura visual pode ser ousada, mas o caminho até a compra tem a forma do balcão,
do telefone ou da loja.

**Por quê:** Quem chega quer resolver uma coisa. Um jogo no meio do caminho (montar o prato peça por peça,
girar uma placa para filtrar, escolher poltrona num mapa quando o público vai de pé) atrasa a decisão e faz
o negócio parecer menos sério. Clientes reprovam a "intenção" mesmo quando a execução é boa.

**Errado:**

```
Restaurante: o cardápio é uma prancha vazia onde a pessoa arrasta peças para montar o pedido.
```

**Certo:**

```
Restaurante: cardápio com foto grande de cada prato, quantidade com + e −, pedido montado numa mensagem.
Imobiliária: dois imóveis lado a lado, linha por linha, e a soma de parcela, condomínio e IPTU.
```

Referência: medição de campo em `pagina/campo.md`; Jakob Nielsen (correspondência com o mundo real).

## `ideia-tipo-de-negocio` O tipo de negócio decide a primeira tela

**Impacto: ALTO**

Lugar e serviço abrem com foto real e contato; produto mostra o produto; software mostra a interface; marca pessoal mostra a pessoa e o trabalho.

**Por quê:** Efeito de tecnologia num restaurante, ou ilustração numa clínica, fala com o público errado.

**Errado:**

```
Restaurante com fundo escuro animado e nenhuma foto de prato.
```

**Certo:**

```
Restaurante com foto do salão, horário, endereço e botão de reserva.
```

Referência: taste-skill (o tipo de negócio decide tudo)

## `ideia-uma-assinatura` Uma assinatura; o resto quieto

**Impacto: ALTO**

Escolha um lugar para a ousadia (o momento que se lembra). O resto da página é calmo e serve a ele.

**Por quê:** Toda seção com um truque cansa e parece vitrine de efeitos.

**Errado:**

```
Cada seção com uma animação diferente.
```

**Certo:**

```
Só o título da entrada se monta; as outras seções entram paradas.
```

Referência: Anthropic frontend-design ("tire um acessório")

## `ideia-uma-so` Uma ideia por trabalho

**Impacto: ALTO**

Escreva em uma frase a ideia que a pessoa deve lembrar. Toda decisão serve a ela; o que não serve sai.

**Por quê:** Várias ideias se anulam. Uma ideia com lógica interna é memorável (Repponen).

**Errado:**

```
Herói com partículas, seção com 3D, outra com vídeo, outra com cursor magnético.
```

**Certo:**

```
"O pão sai às 6h": horário em tipo gigante, foto do forno, botão para separar o pão.
```

Referência: Anton Repponen; Haviv (a uma ideia)

---

# 5. Contra a cara de IA

**Impacto:** ALTO. O gerador puxa para a média: as mesmas fontes, o roxo, o herói centralizado, os cartões com ícone. O público percebe em segundos e confia menos. Cada escolha precisa de motivo.

## `ia-borda-lateral` Sem cartão com borda colorida de um lado só [lint] [detector]

**Impacto: MÉDIO**

Não destaque cartões, citações ou avisos com uma borda grossa colorida só na esquerda ou no topo.

**Por quê:** Um designer ouvido por Adrian Krebs disse que a borda colorida na esquerda é quase tão certeira para reconhecer design de IA quanto o travessão é para reconhecer texto de IA.

**Errado:**

```
.destaque { border-left: 4px solid #8B5CF6; border-radius: 8px; }
```

**Certo:**

```
.destaque { font-size: 1.25rem; }  /* destaque pela tipografia ou pelo lugar na página */
```

Referência: Adrian Krebs, design slop (2026)

## `ia-brilho-colorido` Sem brilho colorido em volta das coisas [lint] [detector]

**Impacto: MÉDIO**

Nada de sombra colorida grande (glow) em botões, cartões ou títulos. Sombra, quando existe, é neutra e explica a profundidade.

**Por quê:** O brilho roxo ou azul virou a assinatura do herói escuro gerado por IA. Não organiza nada e deixa a página com cara de demonstração.

**Errado:**

```
box-shadow: 0 10px 40px rgba(99, 102, 241, .55);
```

**Certo:**

```
box-shadow: 0 1px 2px rgb(0 0 0 / .12);  /* ou nenhuma: separe por espaço e cor de fundo */
```

Referência: Adrian Krebs, design slop (2026); 925 Studios, AI slop fonts and gradients (2026)

## `ia-escuro-cinza` Escuro só por motivo, e nunca com corpo cinza médio [detector]

**Impacto: ALTO**

Fundo quase preto só quando a cena de uso pede (noite, mídia, imersão) e está escrito no `DESIGN.md`. No escuro, o corpo do texto tem contraste alto, não cinza médio.

**Por quê:** "Modo escuro permanente com texto cinza e rótulos em caixa alta" é um dos padrões do levantamento de páginas geradas. Para muitos públicos, escuro com vermelho ou neon lê como terror ou balada, não como confiança.

**Errado:**

```
body { background: #0B0B12; } p { color: #8A8A99; }
```

**Certo:**

```
/* padaria de dia, gente na rua no celular: fundo claro de papel, texto quase preto */
```

Referência: Adrian Krebs (2026); regra publico-tres-gostos deste repositório

## `ia-estrutura-pela-materia` A ordem das seções vem do negócio, não do template

**Impacto: ALTO**

Não use a sequência herói, logos, três recursos, 1-2-3, depoimentos, três planos, perguntas e faixa final. Monte a ordem pelo que o público precisa ver para decidir, com o material real que existe.

**Por quê:** O estudo com 73 sites feitos com IA achou 6 formatos cobrindo 88% das páginas. A ordem de template é o que faz páginas diferentes parecerem a mesma.

**Errado:**

```
Herói → logos → 3 recursos → como funciona → depoimentos → preços → FAQ → CTA
```

**Certo:**

```
Padaria: foto do pão e horário → cardápio do dia com preço → onde fica e como chegar → separar no WhatsApp
```

Referência: Boussioux, Zhao e Cho (arXiv 2609.38183, 2026); InterfaceKit (2026)

## `ia-faixa-de-numeros` Sem faixa de números grandes lado a lado [detector]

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

## `ia-fonte-padrao` Não use a fonte que todo gerador escolhe [lint] [detector]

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

## `ia-formula-da-casa` Não repita a sua própria fórmula entre projetos

**Impacto: ALTO**

Quando o mesmo estúdio (ou o mesmo agente) faz várias páginas seguidas, os acertos de uma viram a receita da
próxima. Cada página sozinha parece boa; lado a lado, são a mesma página com outra cor. Antes de começar um
projeto novo, faça o **inventário da casa**: liste os gestos das últimas 3 a 6 páginas entregues e proíba
repetir na nova pelo menos 4 deles. Os mais comuns:

- **Primeira tela:** nome do negócio gigante em cima de uma foto ou objeto grande, ocupando a tela inteira.
- **Catálogo:** abas com pílula que desliza, sempre o mesmo componente para qualquer conteúdo.
- **Galeria:** fotos que deslizam com contador "01 / 04" e duas setas redondas.
- **Fechamento:** balão de mensagem com o texto pronto e botão de enviar.
- **Detalhes:** horário com "hoje" marcado, nome gigante de novo no rodapé, botão em pílula com contorno no topo.
- **Ordem:** entrada, catálogo em abas, galeria, lista de "como funciona", endereço e horário, rodapé.

Troque o gesto pelo que o assunto pede: uma loja pode abrir pela própria vitrine (produto e preço na primeira
tela), uma clínica pela pergunta do paciente, um evento pelo mapa do lugar. Um gesto aprovado pode voltar, mas
nunca na mesma posição e nunca mais de um por página.

**Por quê:** Quem vê um portfólio compara as páginas entre si. Se todas abrem igual, o cliente conclui que o
estúdio tem um molde só e que o site dele vai sair do mesmo molde. Variedade de estrutura vende mais do que
variedade de cor.

**Errado:**

```
Restaurante, clínica e loja: nome enorme no topo + foto grande + abas com pílula + galeria 01/04 + balão do
WhatsApp + horário com "hoje".
```

**Certo:**

```
Inventário das 3 últimas: nome gigante na entrada, pílula, 01/04, balão.
Loja nova: abre pela vitrine (produtos e preço na primeira tela), filtro como lista lateral, fotos em grade
que se abrem no lugar, pedido como recibo impresso. Nenhum dos quatro repete.
```

Referência: crítica de cliente a três modelos seguidos de um mesmo portfólio (dez. 2026): "o diretor está
tendo vícios de design".

## `ia-heroi-centralizado` A primeira tela não é título, frase e dois botões no centro [detector]

**Impacto: ALTO**

No computador, a primeira tela não pode ser só título grande centralizado, frase e botões empilhados. Ela é composta pelo tipo de negócio: o produto, a foto, o trabalho ou o dado real ocupam espaço, e o texto se alinha a uma grade.

**Por quê:** É o primeiro sinal da lista de quase todo designer que comentou sites gerados. A página vira um cartaz genérico que serviria a qualquer empresa.

**Errado:**

```
<section style="text-align:center"><h1>…</h1><p>…</p><a>Começar</a> <a>Ver demo</a></section>
```

**Certo:**

```
<section class="abertura">  <!-- foto do forno ocupando 60% à direita, título alinhado à esquerda, horário da fornada como prova -->
```

Referência: Adrian Krebs (2026); InterfaceKit, Why AI-generated websites all look the same (2026); regards.design (2026)

## `ia-imagem-gerada` Imagem gerada nunca finge ser real

**Impacto: CRÍTICO**

Foto de pessoa, lugar, produto ou trabalho é real. Imagem gerada só para clima ou ilustração, com estilo próprio e sem fingir documento. Confira mãos, texto, reflexos e fundo.

**Por quê:** No estudo da NN/g, imagens geradas não perderam para banco de imagem quando ninguém percebeu, mas quem suspeitou de IA deu nota menor à página. A Pentagram enfrentou uma onda de críticas por usar imagem gerada num site do governo americano.

**Errado:**

```
Foto gerada da "equipe sorrindo" numa clínica.
```

**Certo:**

```
Fotos da equipe real, ou nenhuma pessoa e o espaço real bem fotografado.
```

Referência: NN/g, AI-generated images can perform as well as stock photography (ago. 2026); Creative Bloq, Paula Scher on the backlash (dez. 2024)

## `ia-logo-generico` Logo sem os clichês de gerador

**Impacto: ALTO**

O logo não pode ser redemoinho, anel brilhante, globo, folha genérica, onda (swoosh), monograma num círculo com degradê ou letra em 3D com bisel. Precisa funcionar em 16 px, numa cor só e em vetor.

**Por quê:** Esses símbolos aparecem em milhares de marcas geradas e não dizem nada do negócio. A Fast Company chamou a onda de vórtices e anéis brilhantes de "marca por autocompletar".

**Errado:**

```
Esfera roxa com brilho e uma letra no meio.
```

**Certo:**

```
Um sinal que nasce da ideia da marca e passa nos testes da skill marca (16 px, uma cor, espelho).
```

Referência: Fast Company (jan. 2026); Sinton Agency, How to spot an AI designed logo (2026)

## `ia-passos-123` Sem "como funciona" em 1, 2, 3 por reflexo [detector]

**Impacto: MÉDIO**

Só numere passos quando o processo é real e a pessoa precisa segui-lo. "Crie sua conta, conecte, relaxe" não é processo.

**Por quê:** A seção 1-2-3 aparece em quase toda página gerada e quase nunca ensina nada. Ocupa uma tela inteira para dizer "é fácil".

**Errado:**

```
1. Crie sua conta  2. Conecte  3. Relaxe
```

**Certo:**

```
Se o processo importa, mostre-o de verdade: o print de cada etapa, o tempo real e o que a pessoa recebe no fim.
```

Referência: Adrian Krebs (2026); regards.design (2026)

## `ia-primeira-ideia` A primeira ideia é a da média: gere três e descarte a mais provável

**Impacto: ALTO**

Antes de fixar título, paleta ou primeira tela, escreva três versões bem diferentes. Descarte a que qualquer
gerador escreveria primeiro e escolha entre as outras duas pelo público. Se rodou duas vezes e saiu a mesma
coisa, essa é a resposta da média, não a sua.

**Por quê:** Em teste com 6 páginas geradas para a mesma barbearia, com e sem o diretor, 4 abriram com
"Corte na régua. Sem enrolação." (ou quase) e 5 usaram quase-preto, osso e vermelho. As regras tiraram os
vícios visíveis, mas não a convergência: a frase e a paleta mais prováveis voltaram em toda rodada.

**Errado:**

```
Título: "Corte na régua. Sem enrolação." Paleta: #14110F, osso, vermelho.
```

**Certo:**

```
Três títulos: o bordão (descartado), o horário da casa, o nome do barbeiro com o que ele faz melhor.
Paleta tirada da fachada real, com o motivo escrito no DESIGN.md.
```

Referência: eval `pagina-original` (dez. 2026); Anthropic, "distributional convergence"

## `ia-referencia-nao-adjetivo` Comece por referências reais, nunca por adjetivos

**Impacto: CRÍTICO**

Antes de gerar qualquer página ou marca, tenha de 3 a 6 referências reais (sites, peças, fotos do mundo do público) com o motivo de cada uma. "Limpo, moderno, profissional" não é pedido de design.

**Por quê:** Sem âncora concreta, o modelo cai na média: é o que o estudo da Universidade de Washington chama de homogeneização. O remédio que eles propõem é atrito produtivo: referência, paleta e "com o que não pode parecer" antes de gerar.

**Errado:**

```
"Faz um site moderno e clean para a clínica."
```

**Certo:**

```
"Referências: a sinalização do metrô de Lisboa (clareza), o cardápio da padaria X (calor). Não pode parecer: app de banco, template de SaaS."
```

Referência: Shin, Gao, Pang, Lee, Reinecke e Tseng, Interrogating Design Homogenization in Web Vibe Coding (arXiv 2603.13036, 2026); Boussioux, Zhao e Cho (arXiv 2609.38183, 2026)

## `ia-roxo-padrao` Não use roxo e índigo por omissão [lint] [detector]

**Impacto: ALTO**

O acento da marca não pode ser roxo, índigo ou violeta (matiz de 235 a 290) a menos que a marca já seja roxa ou o público pede roxo, com motivo escrito. Valores de template como `#6366F1`, `#8B5CF6`, `#667EEA` e `#764BA2` são sempre falha.

**Por quê:** O `bg-indigo-500` do Tailwind UI virou o botão de milhões de sites, e os modelos aprenderam com eles. Adam Wathan, criador do Tailwind, pediu desculpas em público por isso em agosto de 2025. Roxo sem motivo lê como "app gerado", não como marca.

**Errado:**

```
.botao { background: linear-gradient(135deg, #6366F1, #8B5CF6); }
```

**Certo:**

```
/* cor tirada do mundo do público: o azulejo da fachada da padaria */
--cor-acento: #1F5A8C;
```

Referência: Adam Wathan (Tailwind), post de 07/08/2025; Anthropic, Improving frontend design through skills (nov. 2025); Booplex, Why every AI-built website is purple (2026)

## `ia-segunda-moda` Não troque um padrão pelo próximo da fila

**Impacto: ALTO**

Proibir Inter e roxo não basta: o modelo pula para Space Grotesk, verde "seguro", âmbar, creme com terracota ou preto com acento ácido. Toda escolha de fonte, cor e layout precisa de um motivo que venha do público ou da ideia, escrito no `DESIGN.md`.

**Por quê:** Quem mediu viu isso acontecer: com a primeira lista proibida, a segunda moda aparece. Escolha por motivo quebra a fila; lista de proibições sozinha só a empurra.

**Errado:**

```
Trocar Inter por Space Grotesk "porque Inter é coisa de IA".
```

**Certo:**

```
"Título em Archivo Black porque o público lê placa de oficina; o peso lembra a pintura da fachada."
```

Referência: Anthropic, cookbook de estética de frontend (2025: o modelo ainda converge em Space Grotesk); Solo Design (2026: verde seguro depois do índigo)

## `ia-selo-acima-do-titulo` Sem selo em forma de pílula acima do título [detector]

**Impacto: MÉDIO**

Nada de pílula do tipo "✨ Novo: …" acima do título principal. Se há novidade real, ela é o título ou uma linha da frase.

**Por quê:** O selo acima do h1 é um dos padrões medidos em páginas geradas. Ele empurra o título para baixo e repete o que o título deveria dizer.

**Errado:**

```
<span class="badge">✨ Novo: IA que organiza suas contas</span>
<h1>…</h1>
```

**Certo:**

```
<h1>Agora o app separa as contas da casa sozinho</h1>
```

Referência: Adrian Krebs (2026)

## `ia-titulo-em-fragmentos` Título é uma frase, não três fragmentos com ponto [lint] [detector]

**Impacto: MÉDIO**

Não escreva títulos como "Rápido. Simples. Seguro." ou "Construa mais rápido. Entregue melhor.". Escreva uma frase com um fato do negócio.

**Por quê:** Fragmentos de efeito são o jeito de escrever dos geradores e não dizem nada que o concorrente não diga. A 925 Studios chama de texto sem peso.

**Errado:**

```
<h2>Rápido. Simples. Seguro.</h2>
```

**Certo:**

```
<h2>O pão sai às 6h e às 16h, e acaba cedo no sábado</h2>
```

Referência: 925 Studios, AI slop fonts and gradients (2026); Solo Design, AI design slop (2026)

## `ia-travessao` Travessão com moderação no texto da página [detector]

**Impacto: BAIXO-MÉDIO**

No texto de marketing, use ponto, vírgula ou dois-pontos. Mais de dois travessões numa página curta é sinal de texto gerado.

**Por quê:** O travessão virou o tique mais reconhecido do texto de IA. Quem lê percebe, e a confiança cai junto.

**Errado:**

```
Tudo o que você precisa — em um só lugar — sem complicação.
```

**Certo:**

```
Tudo num lugar só. Sem planilha.
```

Referência: Adrian Krebs (2026); Solo Design (2026)

## `ia-tudo-em-cartao` Nem tudo é cartão [detector]

**Impacto: MÉDIO**

Use cartão só para o que é uma unidade (um produto, um post). Seções, textos e listas se separam por espaço, linha ou grade. Cartão dentro de cartão é falha.

**Por quê:** Caixas arredondadas com borda fina e sombra suave em tudo tiram a hierarquia: tudo pesa igual. É o visual dos componentes padrão (shadcn/ui) sem personalizar.

**Errado:**

```
<div class="card"><div class="card">Texto</div></div>  <!-- 14 caixas iguais na página -->
```

**Certo:**

```
<section>  <!-- título, texto e uma lista; o único cartão é o do produto, porque o produto é uma unidade -->
```

Referência: regards.design (2026); Adrian Krebs (2026); Developers Digest (2026)

## `ia-um-gesto-a-mao` Toda peça tem algo que nenhum gerador faria

**Impacto: ALTO**

Cada página ou marca precisa de pelo menos um elemento que só existe neste projeto: foto própria, letra desenhada, um dado real, um material do mundo do cliente, uma imperfeição escolhida. Escreva qual é no `DESIGN.md`.

**Por quê:** Designers de estúdios grandes dizem o mesmo: com a ferramenta ao alcance de todos, quem diferencia é o gosto e o ofício. Emily Oberman (Pentagram) aposta no imperfeito; Brian Collins diz que a IA não tem discernimento.

**Errado:**

```
Tudo da página saiu do gerador, inclusive a imagem.
```

**Certo:**

```
"O gesto: o horário da fornada escrito à mão pela dona, digitalizado, no topo."
```

Referência: Fast Company, The biggest brand trends coming in 2026 (Oberman, Hall, Smith); Design Week, How is COLLINS using AI? (2025)

## `ia-vidro` Sem vidro e desfoque como enfeite [detector]

**Impacto: MÉDIO**

`backdrop-filter: blur` só onde há conteúdo real passando por baixo (um menu fixo sobre fotos). Cartões de vidro em fundo liso são falha.

**Por quê:** O vidro é um dos padrões que o levantamento de 1.590 páginas usa para marcar design gerado. Em fundo liso ele não mostra nada e custa desempenho no celular.

**Errado:**

```
.cartao { background: rgba(255,255,255,.04); backdrop-filter: blur(10px); }
```

**Certo:**

```
.cartao { background: var(--cor-papel); }  /* superfície sólida, com papel na hierarquia */
```

Referência: Adrian Krebs (2026); regards.design, How to make a website look less vibe coded (2026)

---

# 6. Marca e logo

**Impacto:** ALTO. O sinal vive anos e em todo tamanho. Testes simples evitam refazer a identidade depois.

## `marca-em-contexto` Apresente a marca aplicada

**Impacto: ALTO**

Nunca mostre o sinal só no branco. Mostre no celular, na fachada, na embalagem, no uniforme e ao lado dos concorrentes.

**Por quê:** "A apresentação é tudo": o cliente decide pelo que imagina no mundo dele.

**Errado:**

```
PDF com o logo centralizado em fundo branco.
```

**Certo:**

```
Quadro 3×3: sinal, construção, digital, essência, cor, tipo, físico, imagem, detalhe.
```

Referência: Haviv (Armani Exchange); brandkit

## `marca-pequeno` O sinal funciona em 16 px

**Impacto: ALTO**

Teste o sinal em 16 e 24 px (favicon e avatar). Se perder a ideia, faça uma versão pequena simplificada.

**Por quê:** O lugar onde o logo mais aparece é o menor: aba do navegador, avatar, ícone de app.

**Errado:**

```
Três traços finos que viram borrão no favicon.
```

**Certo:**

```
Versão pequena com dois traços grossos para 16–32 px.
```

Referência: Haviv (simplicidade); teste da padaria em docs/exemplo-padaria

## `marca-simbolo-com-motivo` Símbolo só com trabalho a fazer

**Impacto: MÉDIO**

Crie símbolo quando houver motivo (nome longo, submarcas, ícone de app). Senão, o nome desenhado lidera.

**Por quê:** Símbolo sem função dispersa o reconhecimento de uma marca nova.

**Errado:**

```
Folhinha genérica ao lado do nome.
```

**Certo:**

```
Logotipo desenhado que ensina o nome.
```

Referência: Haviv

## `marca-uma-cor` O sinal funciona em uma cor

**Impacto: ALTO**

Preto no branco e branco no preto, sem gradiente nem sombra, o sinal continua o mesmo.

**Por quê:** Carimbo, bordado, gravação, fax e tela monocromática não têm gradiente.

**Errado:**

```
Logo que só existe com degradê e brilho.
```

**Certo:**

```
Sinal sólido; cor é camada, não estrutura.
```

Referência: Chermayeff & Geismar & Haviv

---

# 7. Tipografia

**Impacto:** ALTO. Tipo é a maior parte do que se vê numa página. Hierarquia e leitura vêm dele.

## `tipo-duas-familias` No máximo duas famílias [lint]

**Impacto: ALTO**

Uma família para títulos (com caráter, escolhida pela intenção) e uma para texto. Variações por peso e tamanho.

**Por quê:** Muitas fontes quebram a voz e pesam no carregamento.

**Errado:**

```
Títulos em três fontes diferentes por seção.
```

**Certo:**

```
Título em uma grotesca condensada, texto em uma sans de leitura.
```

Referência: Koto (tipo começa pela intenção)

## `tipo-escala` Escala fluida e títulos com limite

**Impacto: MÉDIO**

Tamanhos com clamp(); título de exibição até ~6rem no computador; letter-spacing nunca abaixo de -0.04em; quebras à mão nos títulos.

**Por quê:** Título que estoura no celular ou vira parede no computador quebra a hierarquia.

**Errado:**

```
h1{font-size:120px}
```

**Certo:**

```
h1{font-size:clamp(2.5rem,1.5rem + 5vw,6rem);text-wrap:balance}
```

Referência: Utopia (escala fluida)

## `tipo-medida` Medida de leitura de 60–75 caracteres

**Impacto: ALTO**

Parágrafos com max-width em torno de 65ch, corpo ≥ 16 px no celular, entrelinha 1.4–1.6.

**Por quê:** Linhas longas cansam e fazem a pessoa perder a próxima linha.

**Errado:**

```
p{width:100%} num monitor de 1440 px.
```

**Certo:**

```
p{max-width:65ch;font-size:clamp(1rem,.95rem + .3vw,1.125rem);line-height:1.5}
```

Referência: Bringhurst, The Elements of Typographic Style

## `tipo-sem-destaque-reflexo` Sem palavra destacada por reflexo [lint] [detector]

**Impacto: MÉDIO**

Não pinte nem incline uma palavra do título só para enfeitar. Ênfase vem de tamanho, quebra ou imagem.

**Por quê:** É um dos tiques de IA mais reconhecíveis.

**Errado:**

```
<h1>Design que <em class="gradiente">transforma</em></h1>
```

**Certo:**

```
<h1>Design que transforma<br>a sua loja</h1> com escala e quebra pensadas.
```

Referência: Hallmark; Impeccable craft-floor

---

# 8. Cor

**Impacto:** ALTO. Cor organiza a atenção e carrega a marca. Usada demais, vira ruído; sem sistema, vira bagunça.

## `cor-60-30-10` Proporção 60/30/10 e uma coisa mais alta

**Impacto: ALTO**

Ambiente 60%, apoio 30%, acento 10%. Por tela, só uma coisa grita (normalmente a ação).

**Por quê:** Acento em todo lugar deixa de ser acento.

**Errado:**

```
Botões, títulos, ícones e fundos todos no vermelho da marca.
```

**Certo:**

```
Vermelho só no botão principal e num detalhe da marca.
```

Referência: charles color-analysis

## `cor-cena-de-uso` Claro ou escuro pela cena de uso

**Impacto: ALTO**

Escolha claro ou escuro pela situação em que o público vê (de dia, na rua → claro; noite, mídia, imersão → pode ser escuro), não pela moda.

**Por quê:** Escuro com acento forte é lido como "tecnologia" ou "terror" por públicos que não são desse mundo.

**Errado:**

```
Clínica infantil em fundo preto com neon.
```

**Certo:**

```
Clínica infantil em fundo claro, foto real, um tom quente de acento.
```

Referência: Impeccable (cena antes do tema)

## `cor-sem-gradiente-enfeite` Sem gradiente e texto em gradiente de enfeite [lint] [detector]

**Impacto: MÉDIO**

Nada de gradiente roxo-azul por padrão nem texto com background-clip:text. Gradiente só quando representa algo (luz, céu, material).

**Por quê:** Virou assinatura de template; não diz nada da marca.

**Errado:**

```
background:linear-gradient(90deg,#7c3aed,#3b82f6);-webkit-background-clip:text
```

**Certo:**

```
Cor sólida da marca; profundidade por foto ou sobreposição.
```

Referência: Anthropic frontend-design; Hallmark

## `cor-tokens` Cores, fontes e tempos em variáveis [lint]

**Impacto: MÉDIO**

Defina tudo em :root (--cor-*, --fonte-*, --dur-*). Componentes usam as variáveis, nunca hex soltos.

**Por quê:** Sistema com nome permite mudar a marca inteira em um lugar e manter consistência.

**Errado:**

```
.botao{background:#c41e12} .link{color:#c41e12} .titulo{color:#c51f13}
```

**Certo:**

```
:root{--cor-acento:#c41e12} .botao{background:var(--cor-acento)}
```

Referência: Design tokens (W3C Design Tokens CG)

---

# 9. Layout e estrutura

**Impacto:** MÉDIO-ALTO. A ordem e o espaço decidem o que a pessoa vê primeiro e se ela chega à ação.

## `layout-foto-na-primeira-tela` A primeira tela do celular é, em boa parte, foto do que se vende

**Impacto: ALTO**

Em 390×844, pelo menos 40% da primeira tela é foto ou vídeo real do produto, do serviço acontecendo, das pessoas
ou do lugar. Vale também o produto recortado grande sobre cor. Desenho, ícone, mapa ilustrado e bloco de texto
não contam. A nota mede essa parte (item "imagem" da primeira tela).

**Por quê:** O público decide pelo que vê antes de ler. Em 20 páginas medidas num ciclo real, as aprovadas
tinham mediana de 63% de foto na primeira tela; as reprovadas por "sem emoção" ou "infantil", 37% ou menos.
Foto concreta também é prova: mostra que o negócio existe.

**Errado:**

```
Primeira tela com título, busca e uma placa desenhada em CSS. A primeira foto aparece depois de rolar.
```

**Certo:**

```
Foto do imóvel em tela cheia com um cartão claro de dados (preço, área, suítes) e a ação.
Prato em close no escuro, ocupando dois terços da tela, com o nome e o botão do pedido.
```

Referência: medição de campo em `pagina/campo.md`; teste de 5 segundos.

## `layout-numeracao-falsa` Sem numeração 01/02/03 sem sequência real [lint]

**Impacto: BAIXO**

Numere só passos de verdade (processo, tutorial).

**Por quê:** Número sem sequência finge ordem e é decoração vazia.

**Errado:**

```
<span>01</span> Sobre <span>02</span> Serviços <span>03</span> Contato
```

**Certo:**

```
Seções sem número; "1. Você manda as fotos 2. Eu monto 3. Vai ao ar" num processo real.
```

Referência: Impeccable craft-floor

## `layout-primeira-tela` A primeira tela responde tudo em 5 segundos

**Impacto: CRÍTICO**

No celular (390×844) e em 1280×800: quem é, o que faz, para quem, uma prova e a ação, sem rolar.

**Por quê:** Metade das pessoas decide na primeira tela. Abertura longa antes da oferta perde gente.

**Errado:**

```
Animação de entrada de 4 s antes de mostrar qualquer coisa.
```

**Certo:**

```
Nome, frase de resultado, foto real e botão de WhatsApp visíveis ao abrir.
```

Referência: Hallmark (piso); teste de 5 segundos

## `layout-ritmo` Ritmo: denso e vazio se alternam

**Impacto: MÉDIO**

Alterne seções cheias e seções que respiram; mais espaço acima do título que abaixo; cerca de 80 palavras por tela.

**Por quê:** Espaço em volta de pouca coisa é o que parece caro; tudo igual parece lista.

**Errado:**

```
Todas as seções com o mesmo padding e a mesma densidade.
```

**Certo:**

```
Seção de trabalhos densa seguida de uma frase grande sozinha.
```

Referência: Gestalt (proximidade); Hallmark (80 palavras)

## `layout-sem-cartoes-iguais` Sem a grade de cartões iguais por padrão [detector]

**Impacto: MÉDIO**

Evite três ou mais cartões iguais de ícone + título + texto como estrutura. Use lista, tabela, foto por item ou um destaque.

**Por quê:** É o kit de template de SaaS; não diz nada específico.

**Errado:**

```
Três cartões: "Rápido", "Seguro", "Moderno" com ícones.
```

**Certo:**

```
Uma lista com os serviços reais, preço e uma foto do trabalho de cada.
```

Referência: Impeccable craft-floor; Hallmark

## `layout-sem-rolagem-lateral` Sem rolagem lateral

**Impacto: CRÍTICO**

Nada passa da largura da tela em 360, 390 e 1440 px. Use overflow-x:clip no body como rede, mas corrija a causa.

**Por quê:** Rolagem lateral no celular parece quebrado e tira a confiança.

**Errado:**

```
Título com white-space:nowrap e 120px de fonte.
```

**Certo:**

```
Título com clamp() e quebra; grades com minmax(0,1fr).
```

Referência: checar.mjs (skill pagina)

## `layout-sem-rotulo-acima` Sem rótulo em caixa alta acima de todo título [lint] [detector]

**Impacto: MÉDIO**

Não ponha "SERVIÇOS", "SOBRE" etc. pequenos e espaçados acima de cada título. Rótulo só quando é navegação real.

**Por quê:** Repete o título, vira ruído e é tique de IA.

**Errado:**

```
<span class="eyebrow">SERVIÇOS</span><h2>Nossos serviços</h2>
```

**Certo:**

```
<h2>O que eu faço pela sua loja</h2>
```

Referência: Impeccable (eyebrows); Hallmark

---

# 10. Movimento

**Impacto:** MÉDIO. Movimento bom guia o olho e responde ao toque; movimento ruim cansa, pesa e exclui.

## `movimento-interrompivel` Interrompível e para fora da tela

**Impacto: MÉDIO**

Um novo toque cancela a animação anterior; laços param fora da tela (IntersectionObserver) e com a aba escondida.

**Por quê:** Animação que trava a interface ou gasta bateria sem ninguém ver é defeito.

**Errado:**

```
requestAnimationFrame rodando sempre, mesmo com a seção fora da tela.
```

**Certo:**

```
Observar visibilidade e pausar o laço.
```

Referência: charles ux-animation

## `movimento-reduzido` Respeite prefers-reduced-motion [lint]

**Impacto: CRÍTICO**

Com movimento reduzido, troque deslocamentos por troca de opacidade ou estado final. A página continua completa.

**Por quê:** Movimento grande causa enjoo em pessoas com distúrbio vestibular.

**Errado:**

```
Animações sem nenhuma media query de movimento reduzido.
```

**Certo:**

```
@media (prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}}
```

Referência: WCAG 2.3.3

## `movimento-sem-transition-all` Nunca transition: all [lint]

**Impacto: MÉDIO**

Liste as propriedades que mudam.

**Por quê:** transition:all anima o que não devia (inclusive layout) e esconde bugs.

**Errado:**

```
.botao{transition:all .2s}
```

**Certo:**

```
.botao{transition:background-color .15s,transform .15s}
```

Referência: Vercel Web Interface Guidelines

## `movimento-transform-opacity` Anime só transform e opacity [lint]

**Impacto: ALTO**

Não anime width, height, top, left, margin ou padding. Use transform, opacity, filter e clip-path.

**Por quê:** Propriedades de layout recalculam a página a cada quadro e travam no celular (INP).

**Errado:**

```
.menu{transition:left .3s}
```

**Certo:**

```
.menu{transition:transform .3s var(--curva-saida)}
```

Referência: web.dev (animações de alto desempenho)

## `movimento-um-momento` Um momento autoral, o resto calmo [lint] [detector]

**Impacto: MÉDIO**

Escreva a tese: um momento autoral (500–1400 ms), retorno ao toque em ≤100 ms, uma coisa viva por vez.

**Por quê:** Movimento em tudo vira ruído e pesa no celular.

**Errado:**

```
Toda seção "sobe e aparece" ao rolar.
```

**Certo:**

```
Só o retrato se desenha na entrada; as seções entram paradas.
```

Referência: Disney; estúdios premiados (WebGL como guarnição)

---

# 11. Texto de interface

**Impacto:** MÉDIO. Palavras são design. Botão vago e texto longo derrubam a ação principal.

## `texto-botao-diz-acao` Botão diz o que acontece [lint]

**Impacto: MÉDIO**

O texto do botão descreve o resultado: "Chamar no WhatsApp", "Reservar mesa", não "Saiba mais" ou "Clique aqui".

**Por quê:** Botão vago aumenta a dúvida no momento da decisão.

**Errado:**

```
<a>Saiba mais</a>
```

**Certo:**

```
<a>Ver o cardápio de hoje</a>
```

Referência: Nielsen; Vercel Web Interface Guidelines

## `texto-palavras-vazias` Sem palavras vazias [lint] [detector]

**Impacto: BAIXO**

Corte "soluções", "inovador", "qualidade", "excelência", "transformar", "elevar" quando não vêm com prova.

**Por quê:** Palavra que todo concorrente usa não diferencia.

**Errado:**

```
"Soluções inovadoras com excelência e qualidade."
```

**Certo:**

```
"Entrega em 24 h em todo o bairro do Centro."
```

Referência: Neumeier (onliness)

---

# 12. Acabamento

**Impacto:** BAIXO-MÉDIO. O 1% a mais: estados e superfícies que ninguém pede e todo mundo sente.

## `detalhe-estados` Todos os estados existem

**Impacto: MÉDIO**

Cada interativo tem normal, passar o mouse (ponteiro fino), foco, ativo, desabilitado, carregando, erro e sucesso.

**Por quê:** Estados faltando fazem a interface parecer quebrada no momento que importa.

**Errado:**

```
Formulário que não mostra nada ao enviar.
```

**Certo:**

```
Botão com "Enviando…", mensagem de sucesso e erro junto do campo.
```

Referência: Impeccable (craft floor, estados)

## `detalhe-sem-emoji-icone` Sem emoji como ícone [lint] [detector]

**Impacto: BAIXO**

Não use emoji no lugar de ícone em botões, títulos, listas de serviços ou navegação. Use ícones desenhados no
mesmo traço do sistema, ou nenhum.

**Por quê:** emoji muda de desenho em cada aparelho, quebra a voz da marca e é um tique de template.

**Errado:**

```
<li>🚀 Entrega rápida</li><li>💡 Ideias criativas</li>
```

**Certo:**

```
<li>Entrega em 24 h no Centro</li> (ou um ícone SVG do mesmo traço da marca)
```

Referência: Impeccable craft-floor; Hallmark

## `detalhe-setas` Seta só onde há movimento de verdade [lint]

**Impacto: BAIXO**

Não cole "→" em todo link e botão. A seta indica ir para outro lugar ou avançar num passo; o resto é texto normal.

**Por quê:** seta em tudo vira enfeite de template e perde o sentido onde importa.

**Errado:**

```
<a>Serviços →</a> <a>Sobre →</a> <a>Contato →</a> <a>Blog →</a>
```

**Certo:**

```
<a>Ver todos os projetos</a> e uma seta só no "Próximo passo" de um processo.
```

Referência: Hallmark (piso); Anthropic frontend-design (template chrome)

## `detalhe-superficies` Superfícies do navegador cuidadas [lint]

**Impacto: BAIXO**

Favicon (SVG + 32 px), theme-color, ::selection, og:image 1200×630, título e descrição da página.

**Por quê:** É o que aparece quando alguém compartilha o link no WhatsApp: a primeira impressão fora do site.

**Errado:**

```
Link compartilhado sem imagem e com título "Document".
```

**Certo:**

```
og:image com a marca, título e descrição na língua do público.
```

Referência: Impeccable (browser surfaces)
