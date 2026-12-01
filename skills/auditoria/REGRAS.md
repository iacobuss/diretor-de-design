# Regras do diretor de design (v1.1.0)

> Gerado por `npm run build` a partir de `regras/`. Não edite à mão: edite a regra e rode o build.

49 regras em 11 grupos, por impacto. As marcadas com **[lint]** são conferidas
automaticamente por `scripts/lint.mjs` (desta skill); as outras pedem olho (crítica, teste com o público, navegador).

## Índice

| # | Grupo | Impacto | Regras |
|---|---|---|---|
| 1 | O público decide | CRÍTICO | `publico-linguagem`, `publico-primeiro`, `publico-teste-real`, `publico-tres-gostos` |
| 2 | Verdade e direitos | CRÍTICO | `verdade-ia-honesta`, `verdade-nada-inventado`, `verdade-referencia-so-ideia`, `verdade-sem-marca-alheia` |
| 3 | Acessibilidade | CRÍTICO | `a11y-alt`, `a11y-alvo`, `a11y-contraste`, `a11y-foco-visivel`, `a11y-sem-js`, `a11y-semantica`, `a11y-zoom` |
| 4 | Ideia e direção | ALTO | `ideia-espelho`, `ideia-hipotese`, `ideia-tipo-de-negocio`, `ideia-uma-assinatura`, `ideia-uma-so` |
| 5 | Marca e logo | ALTO | `marca-em-contexto`, `marca-pequeno`, `marca-simbolo-com-motivo`, `marca-uma-cor` |
| 6 | Tipografia | ALTO | `tipo-duas-familias`, `tipo-escala`, `tipo-medida`, `tipo-sem-destaque-reflexo` |
| 7 | Cor | ALTO | `cor-60-30-10`, `cor-cena-de-uso`, `cor-sem-gradiente-enfeite`, `cor-tokens` |
| 8 | Layout e estrutura | MÉDIO-ALTO | `layout-numeracao-falsa`, `layout-primeira-tela`, `layout-ritmo`, `layout-sem-cartoes-iguais`, `layout-sem-rolagem-lateral`, `layout-sem-rotulo-acima` |
| 9 | Movimento | MÉDIO | `movimento-interrompivel`, `movimento-reduzido`, `movimento-sem-transition-all`, `movimento-transform-opacity`, `movimento-um-momento` |
| 10 | Texto de interface | MÉDIO | `texto-botao-diz-acao`, `texto-palavras-vazias` |
| 11 | Acabamento | BAIXO-MÉDIO | `detalhe-estados`, `detalhe-sem-emoji-icone`, `detalhe-setas`, `detalhe-superficies` |

---

# 1. O público decide

**Impacto:** CRÍTICO. Beleza é relativa. Quem decide se o design funciona é o público, não o cliente nem o diretor. Errar aqui invalida todo o resto.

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

# 5. Marca e logo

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

# 6. Tipografia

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

## `tipo-sem-destaque-reflexo` Sem palavra destacada por reflexo [lint]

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

# 7. Cor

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

## `cor-sem-gradiente-enfeite` Sem gradiente e texto em gradiente de enfeite [lint]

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

# 8. Layout e estrutura

**Impacto:** MÉDIO-ALTO. A ordem e o espaço decidem o que a pessoa vê primeiro e se ela chega à ação.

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

## `layout-sem-cartoes-iguais` Sem a grade de cartões iguais por padrão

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

## `layout-sem-rotulo-acima` Sem rótulo em caixa alta acima de todo título [lint]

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

# 9. Movimento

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

## `movimento-um-momento` Um momento autoral, o resto calmo [lint]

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

# 10. Texto de interface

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

## `texto-palavras-vazias` Sem palavras vazias [lint]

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

# 11. Acabamento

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

## `detalhe-sem-emoji-icone` Sem emoji como ícone [lint]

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
