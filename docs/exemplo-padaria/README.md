# Exemplo: marca de uma padaria de bairro (teste do diretor)

Caso fictício usado para testar o fluxo de ponta a ponta. "Forno da Vila" é um nome inventado para o teste.

## 1. Briefing (resumo que iria ao cliente)
- Público principal: vizinhos que passam a pé de manhã, no celular, decidindo se vale desviar o caminho.
- Ação única: ver o que sai do forno hoje e chamar no WhatsApp para separar.
- A uma ideia: **"o pão sai do forno a lenha às 6h"** (o mecanismo único: forno a lenha e horário fixo).
- Tipo de negócio: **lugar**. Modo: Persuadir. Cena: manhã, na rua → **claro**.
- Tom em imagem: "saco de papel pardo com carimbo", não "café gourmet".

## 2. Auditoria da categoria
Todo mundo faz: marrom + creme, trigo desenhado, script cursivo, "artesanal" no texto.
O oposto previsível (preto minimalista com dourado) também é clichê. **Zague escolhido:** tipografia pesada de
cartaz + o horário como mensagem, e o forno (não o trigo) como símbolo.

## 3. Mundo cultural (7 sistemas visuais da padaria de bairro)
Saco pardo com carimbo · quadro de giz com preços · letreiro pintado à mão · etiqueta de balança ·
boca do forno a lenha · toldo listrado · cesta de vime.

## 4. Três direções
| | Saco pardo (recomendada) | Letreiro pintado | Padaria clássica (porta segura) |
|---|---|---|---|
| Ideia | O carimbo do forno em tudo que sai da loja | O letreiro da fachada vira o site | Tradição bem feita |
| Cor | Kraft, tinta quase-preta, mel `#E9A23B` | Vermelho de toldo, branco, verde garrafa | Creme, marrom, dourado |
| Tipo | Grotesca pesada condensada | Letra pintada (desenhada) + grotesca | Serifa clássica + sans |
| Assinatura | "Pão saindo às 6h" como cartaz | Fachada ilustrada no topo | Foto do pão na primeira tela |
| Risco | Pode parecer frio sem fotos quentes | Letra à mão cara de fazer bem | Igual às outras padarias |

## 5. Marca (direção "Saco pardo")
- Precisa de símbolo? **Sim**: vai em carimbo, saco, avatar do WhatsApp e ícone pequeno.
- Método: **uma ideia, um gesto** + **mundo cultural** — a boca do forno com o pão e os cortes dentro.
- Testes (`quadro.png`):
  - Simplicidade, uma cor, invertido, contexto (saco pardo): **passou**.
  - **Pequeno: reprovou.** Os três cortes finos viram borrão em 16 px. Correção: `sinal-pequeno.svg` com pão
    maior e dois cortes grossos para 16–32 px. É o tipo de ajuste que só aparece testando.
  - Distinção: nenhum concorrente local usa o forno; todos usam trigo. Passou (conferir INPI antes de registrar).

## 6. O que o teste ensinou ao diretor
- O passo "testar em 16 px" pegou um defeito real; ficou obrigatório na skill `marca`.
- O quadro em contexto (saco, cartaz, invertido) convence mais que o sinal sozinho, como diz Haviv.

Arquivos: `sinal.svg`, `sinal-pequeno.svg`, `sinal-preto.svg`, `sinal-branco.svg`, `quadro.html`, `quadro.png`.
