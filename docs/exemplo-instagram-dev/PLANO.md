# Exemplo: Instagram de um dev freelancer, do zero (caso real)

Planejamento feito pelo diretor (skill `redes-sociais`) para a conta de dev do Tiago Duarte, que estava zerada.
Base: o portfólio (tiago-dev.online) e o site da Segunda Porta (só como referência de texto; a conta da
Segunda Porta fica para depois, decisão de 11/12). Nada foi publicado: publicação só pela API
oficial da Meta e só com o "pode postar" dele.

Prévia visual (perfil, ícones e grade): https://claude.ai/artifact/QNfcXvMjHrTq8V7FSXPhsC

![Grade 3×3 dos 9 primeiros posts](grade.jpg)

## 1. Briefing (resumo)

- **Público principal:** dono de negócio que quer levar o negócio para o online, de qualquer cidade.
  **Secundário:** recrutador e quem contrata dev.
- **Ação do perfil:** conversa no WhatsApp (pelo link) ou no direct.
- **O que vende:** sites, lojas virtuais, apps e marcas. Página a partir de R$ 1.500, site completo a partir de
  R$ 3.500, loja ou sistema a partir de R$ 6.000 (preços do site; no Instagram, desde 12/12: landing page
  R$ 999,90, site completo a partir de R$ 1.999,90, loja ou sistema a partir de R$ 2.999,90).
- **Provas reais:** Quart'z (joalheria, loja com pagamento e painel), Tese3 (plataforma gratuita de educação
  financeira) e os modelos de site (6 ramos, 2 versões cada; nomes fictícios, como o Komé).
- **O que não fazer:** vender por rapidez ou prazo curto, limitar o público a uma cidade, inventar número ou
  depoimento (fica `[A PREENCHER]`), dizer de quem é a Quart'z além do que o site já diz.

## 2. Identidade do perfil

A do site, para quem vem do Instagram reconhecer na hora:

| Papel | Valor |
|---|---|
| Fundo escuro | mata `#0B2A1E` (e `#123829`) |
| Fundo claro | papel `#EFECE4` |
| Cor de marca (uma só) | carmim `#D92B3A`: fundo de no máximo 2 posts em 9, ou detalhe |
| Apoio no escuro | folha `#CFF5B8` |
| Títulos | Anybody 900, largura 55 a 60, caixa alta |
| Texto | Public Sans; código e assinatura em IBM Plex Mono |

Contraste medido: branco sobre carmim 4,8:1 (texto); papel sobre carmim 4,1:1 e carmim sobre papel 4,1:1
(só título grande). Continuidade: a assinatura `tiago-dev.online` com o traço do "CRIAR" do site, sempre no
mesmo canto. Kit: `kit.css` (1080×1350, variáveis). Capas: `capas/capa-N.html`; as telas reais ficam em `img/`,
fora do repositório.

## 3. Perfil

- **Nome (busca):** `Tiago Duarte | Sites e lojas` (28 de 30).
- **@:** `@thiagodev.online` (escolha do Tiago, 11/12). O site é `tiago-dev.online`, sem "h": cuidado ao
  divulgar os dois juntos.
- **Bio (137 caracteres):**
  ```
  Sites, lojas virtuais, apps e marcas.
  Valor fechado antes de começar.
  De Foz do Iguaçu para todo o Brasil.
  Me conta a ideia no WhatsApp ↓
  ```
- **Link:** tiago-dev.online (já tem o WhatsApp). Segundo link opcional: WhatsApp direto `[A PREENCHER]`.
- **Destaques:** Trabalhos, Modelos, Preços, Dúvidas (capas no verde, só a palavra).
- **Fixados:** posts 1, 2 e 3.

### Foto do perfil (3 opções; `capas/icone-*.html`)

| Opção | Leitura a 44 px | Veredito |
|---|---|---|
| A. Rosto recortado no carmim | Rosto reconhecível, cor que separa no feed | **Recomendada**: serviço pessoal pede rosto |
| B. Retrato em caracteres (eco da entrada do site) | Vira textura; ninguém reconhece | Boa como capa de Reels, fraca como foto |
| C. Monograma TD no verde, traço carmim | Legível, mas sem rosto | Perfil pessoal de serviço vende pelo rosto |

## 4. Os 9 primeiros posts (ordem de publicação)

| # | Formato | Pilar | Gancho (capa) | Ação |
|---|---|---|---|---|
| 1 | Carrossel 6 (2 vídeos) | Quem faz | A entrada do portfólio (TIAGO / DUARTE) | WhatsApp do perfil |
| 2 | Carrossel 7 | Trabalho | Do balcão da joalheria para o celular. | Direct com LOJA |
| 3 | Carrossel 6 | Oferta | Quanto custa um site, sem rodeio. | Direct com PREÇO |
| 4 | Reels 23 s | Trabalho | Seis negócios. Nenhum site igual. | Comentar o ramo |
| 5 | Carrossel 6 | Dica | Cardápio em PDF espanta quem tem fome. | Enviar |
| 6 | Carrossel 5 | Processo | Seu site tem que acabar numa conversa. | Salvar |
| 7 | Carrossel 6 | Trabalho | Finanças ensinadas com jogo. | Salvar |
| 8 | Imagem única | Opinião | Domínio e código no seu nome. | Enviar |
| 9 | Carrossel 6 | Quem faz e dúvidas | Preciso entender de tecnologia? Não. | Direct |

Mistura: 3 de trabalho, 2 de quem faz, 1 de oferta, 1 de dica, 1 de processo, 1 de opinião. Um Reels para
descoberta (o 4); carrosséis para salvar e enviar.

### Roteiros (resumo; legenda começa por uma linha diferente da capa)

1. **Apresentação (carrossel com vídeos, pedido do Tiago).** Vídeo de 6 s da entrada do portfólio (só a montagem: o trecho em que o site desmonta a foto foi cortado) (o código
   monta a foto do aquário entre TIAGO e DUARTE; gravado do site com tempo virtual, botão de WhatsApp escondido
   porque no post ele não funcionaria) → foto do aquário, "Prazer, Tiago." → Sites. Lojas virtuais. Apps. Marcas.
   → vídeo de 12 s com telas reais no celular (Quart'z, Komé, Marfim, Corvo) → foto do Templo (jardim, céu azul), "Sem agência no
   meio." → "Me conta a ideia." A apresentação por escrito vai na legenda, que abre com uma pergunta ao dono ("Seu negócio é bom no
   balcão. E no celular?") em vez de narrar o carrossel. Reprovado pelo Tiago: a foto de óculos e braços
   cruzados ("muito feia") e a primeira legenda, que listava o que havia nas lâminas.
2. **Quart'z (pronto, 12/12).** Capa com a tela da loja → vitrine do shopping, "Uma loja de shopping" (quem
   visitava Foz só comprava depois pelo direct) → a marca (logo e 4 cores da loja) → vídeo de 8 s com a loja no
   celular (entrada, coleções, peça, guia das pedras) → Pix, cartão, frete por CEP e 12 e-mails → painel do dono
   (dados de teste, marcado na lâmina) → "Tem loja física?" + direct com LOJA. Sem "23 dias" (regra: não vender
   por prazo). Resultado em número só se a Quart'z autorizar. Reprovado pelo Tiago: celular girado e cortado no canto da
   capa (agora dois celulares inteiros, retos) e o quadro de logo com amostras de cor (agora o logo sobre a foto
   da loja).
3. **Preço (pronto, 12/12).** Capa verde-escura em tabela (Landing page por R$ 999,90; Site completo a partir
   de R$ 1.999,90; Loja ou sistema a partir de R$ 2.999,90), escolhida entre duas. Reprovadas antes: capa carmim
   com números gigantes ("muito agressiva") e três celulares pequenos com preço ("feia"). → "O preço segue o que
   o site faz" → uma lâmina por faixa, preço grande à esquerda e celular inteiro e reto à direita (Komé, Tese3,
   Quart'z) → "Manda PREÇO no direct". Preços novos do Tiago em 12/12 (o site ainda mostra os antigos).
4. **Modelos (pronto, 12/12).** Reels 9:16 de 23 s: abertura "Seis negócios. Nenhum site igual." → seis
   rolagens reais no celular (Komé, Marfim, Arara, Corvo, Noite de Verão, Mirante), cada uma com o ramo e
   "0N/06" numa faixa verde-escura EM CIMA da tela, nunca por cima do texto do site (a primeira prova, com o
   rótulo sobre a tela, cobria o nome do negócio) → "Nomes fictícios. O seu sai com a sua marca." + "Comenta o
   seu ramo". Capa com dois celulares retos (Marfim e Corvo; o Komé fica para a capa do post 5). Legenda conta
   o que cada negócio precisa que o site faça, não lista recursos.
5. **Cardápio.** PDF: pinça, demora, sem botão → foto de cada prato e abas → aberto agora e tempo de entrega →
   pedido no WhatsApp sem taxa de aplicativo → "manda para o dono do restaurante que você mais pede".
6. **Conversa.** O visitante gosta e sai → um botão só, sempre à vista → a mensagem já vai escrita → salvar.
7. **Tese3.** Educação financeira costuma ser texto difícil → E-Book em 5 níveis → simulador e jogos no Arcade →
   ensina, nunca recomenda compra ou venda → o que o Tiago fez `[A PREENCHER]` → salvar. Sem nomes da equipe.
8. **Domínio.** Uma lâmina. Legenda: quando o domínio fica no nome de quem fez, trocar de fornecedor vira um
   problema seu.
9. **Dúvidas.** Retrato → você conta, eu cuido e te ensino a usar → prazo por escrito na proposta (sem prometer
   rapidez) → mudar depois `[A PREENCHER: o que cada pacote inclui]` → atende qualquer cidade, por chamada e
   WhatsApp → direct.

## 5. Grade 3×3

No perfil o mais novo fica no topo à esquerda: o post 9 abre a grade e o 1 fecha embaixo à direita.

```
 9 papel + retrato  | 8 carmim, só texto | 7 mata-2 + tela
 6 papel + terminal | 5 mata + tela      | 4 papel + 3 telas
 3 carmim, números  | 2 papel + tela     | 1 mata, entrada do portfólio
```

- Carmim em 2 de 9, nunca lado a lado. Nenhuma linha ou coluna com três fundos iguais.
- Uma tela real nunca aparece duas vezes na grade (o Komé saiu do post 4 por isso).
- O Instagram mostra a grade em 3:4: o texto da capa fica a 80 px das bordas, fora do recorte.

## 6. Ritmo e medida

- Posts 1 a 3 no mesmo dia, antes de divulgar o perfil (quem chega já vê quem é, a prova e o preço).
- Depois, 3 por semana (posts 4 a 9 em duas semanas) e Stories nos dias úteis.
- Toda semana: alcance de não seguidores, envios, salvamentos e conversas iniciadas, por pilar. O que trouxe
  conversa vira o próximo post do mesmo pilar. Gravar em `LICOES.md`.

## 7. Próximos passos

1. O Tiago aprova perfil, foto e ganchos (portão).
2. Roteiro lâmina a lâmina dos posts aprovados e render com checagem de estouro e contraste.
3. Fase 2 (só se ele pedir): publicação pela API oficial da Meta, com conta profissional, mídia em URL pública e
   um "pode postar" dele no texto final.
