# Padrão "cinematográfico de luxo" (o que o mercado está pagando caro)

Fonte: vídeo enviado pelo Tiago em 03/12/2026, de uma página de lançamento imobiliário de alto padrão
(torre fictícia num bairro nobre), divulgada como "páginas que se vendem caro". Quadros em
`docs/referencias/imobiliario-cinematografico/`. Muita gente acha esse estilo bonito e pagaria bem por ele: trate
como **gosto do público comprador**, não como moda a evitar.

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
