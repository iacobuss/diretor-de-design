# Padrão "cinematográfico de luxo" (o que o mercado está pagando caro)

Fonte: vídeo enviado pelo Tiago em 03/12/2026, de uma página de lançamento imobiliário de alto padrão
(torre fictícia num bairro nobre), divulgada como "páginas que se vendem caro". Quadros em
`docs/referencias/imobiliario-cinematografico/`. Muita gente acha esse estilo bonito e pagaria bem por ele: trate
como **gosto do público comprador**, não como moda a evitar.

## Para que serve (palavra do Tiago, 03/12/2026)

Os vídeos são a **régua de qualidade de todo site modelo**, não um molde de imobiliária: "pegar uma ideia de como
são os sites bem valorizados hoje". Antes de mostrar qualquer página, compare com eles: ela tem cenas (claro e
escuro), um gesto que a pessoa lembra, imagem grande, pouco texto, movimento lento e caro, e algo que a pessoa
**explora** com o dedo? Se a página parecer um template comum ao lado desses vídeos, ainda não está pronta.

## O que a página faz (em ordem)

1. **Abertura de cinema.** Foto (ou render) do produto inteiro ao entardecer, céu azul profundo, janelas acesas.
   Nome em serifa grande no canto de baixo, uma frase de fato à direita (quantas unidades, metragens) e um botão
   cor de âmbar. Menu fino em caixa alta no topo.
2. **Virada para o claro.** A seguinte é fundo off-white. O título nasce **desfocado e vai ficando nítido**
   (blur → foco, letra ou linha), devagar, enquanto rola.
3. **Fotos que entram em mosaico.** Imagens pequenas em posições soltas, que sobem em velocidades diferentes
   (paralaxe leve), com muito branco em volta.
4. **A janela que vira sala.** Um recorte pequeno (uma janela com árvores) cresce com a rolagem até ocupar a tela
   inteira e revela o ambiente; aí aparece a frase em serifa sobre a foto. É o momento que todo mundo lembra.
5. **Volta ao escuro para o produto.** Tipologias com número grande (metragem), abas, e a planta **se desenhando
   em traço** (linha fina dourada).
6. **Galeria horizontal** das áreas comuns, com contador "01 / 08" e uma barra de progresso fina.
7. **Localização**: foto aérea com o produto no meio do verde; texto sobre o bairro.
8. **Ficha e assinatura**: maquete, números que contam (ano, prêmios, área), ficha técnica em duas colunas.
9. **Convite final**: "Venha conhecer o decorado", formulário curto em fundo escuro, contato ao lado.
10. **Rodapé** com dados legais e o nome gigante cortado na base.

## Por que vende

- **Ritmo de filme**: escuro → claro → escuro. Cada troca é uma "cena". A rolagem conduz.
- **Pouco texto, muita imagem grande**, e o texto que existe é fato (metragem, unidades, endereço).
- **Um gesto memorável** (a janela que cresce) em vez de efeito em tudo.
- **Paleta curta**: azul-noite, off-white, um âmbar/dourado só para ação. Serifa clássica + sem serifa pequena.
- Tudo devagar (600 a 1200 ms, ease-out longo): parece caro porque não tem pressa.

## Como usar sem cair na média

- Copie o **ritmo e os gestos** (cenas claro/escuro, um recorte que cresce, título que entra em foco, galeria com
  contador), nunca o texto, as imagens ou a ordem exata.
- O gesto principal tem de sair do produto do cliente: a janela funciona porque o apartamento vende "vista para as
  copas". Para outro negócio, ache o equivalente (a porta da loja, o prato, o vestido), senão vira truque.
- Esse padrão usa três sinais que o detector conta (palavra em itálico no título, nome gigante no rodapé, números
  que contam). Use **no máximo um**, por motivo escrito no `DESIGN.md`.
- Celular primeiro: o recorte que cresce precisa funcionar em pé (390 px), e o desfoque do título precisa de
  `prefers-reduced-motion` (aparece nítido direto).
- Peso: vídeo e renders pesam. Imagem em webp/avif, vídeo só se tocar no iPhone (o app do Claude no iPhone não toca
  vídeo: use sequência de quadros ou webp animado).

## Onde cabe nos modelos do Tiago

Imobiliária (o mais óbvio), Evento (escuro → claro como abertura de show), Tatuagem (o recorte que cresce sobre
a pele). Não repetir o mesmo gesto em dois modelos (regra `ia-relogio-como-ideia`, mesmo princípio).

## Segundo exemplo: o produto que se explora (03/12/2026)

Outro vídeo do Tiago, também de lançamento imobiliário (`quadros-3-explorar.jpg`), divulgado como "site feito com
um único prompt no Claude Code". Aqui o valor não é o ritmo de filme, é **entrar no produto**:

1. **Fachada que responde.** A foto da torre ao anoitecer; ao passar o mouse (ou tocar) num andar, ele acende e
   aparece um cartão: andar, tipologia, metragem, preço e selo "disponível / reservado".
2. **Zoom até o andar.** Clicou, a câmera aproxima da fachada até aquele andar.
3. **Planta em 3D cortada.** O apartamento aparece em perspectiva isométrica, sem teto, mobiliado, inclinando com
   o mouse. Ao lado, painel escuro: "Apartamento 111", 248 m², suítes, vagas, preço, um parágrafo curto e a lista
   numerada dos ambientes (living, cozinha, suíte, banho, home office, varanda). Botões "Ver fotos" e "Voltar à
   fachada".
4. **Tour por ambiente.** Fotos em tela cheia trocando com fusão lenta, nome do ambiente grande em serifa itálica
   no canto e uma barra de abas embaixo com todos os ambientes.

Por que vende: a pessoa **escolhe** em vez de só rolar. Fachada → andar → planta → sala é a visita ao decorado
feita no sofá, e cada passo mostra um dado que o comprador quer (preço, metragem, disponibilidade).

Como usar:
- A navegação em camadas (todo → parte → detalhe) serve para qualquer produto com partes: loja (arara → peça →
  provador), restaurante (salão → mesa), evento (mapa → setor → lugar), tatuagem (corpo → região → desenho).
- Os renders desse exemplo são imagens geradas. Num site de cliente de verdade, use as imagens do cliente; num
  modelo, marque "imagem ilustrativa". Nada de preço ou disponibilidade inventados sem a marca de fictício.
- Celular: a fachada vira lista de andares tocável sobre a foto; a planta 3D gira com o dedo ou fica parada com
  os ambientes numerados; o tour é um carrossel de tela cheia com as abas roláveis embaixo.
- Camadas com "Voltar" sempre visível e o estado na URL (`#andar-11`), para o link poder ser mandado no WhatsApp.
