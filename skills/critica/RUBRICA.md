# Rubrica do júri

Esta rubrica é a metade da nota que só um olho dá: público, ideia e gosto. A outra metade é medida no navegador
por `auditoria/scripts/nota.mjs`, com os critérios de `auditoria/CRITERIOS.md`. A nota final usa 40% da medida e
60% do júri.

Quem julga é o agente `critico`, sem o contexto de quem fez. Ele olha os prints de 390, 360 e 1440 px e lê o
`design/PRODUCT.md`.

## Regras do juiz (contra a nota inflada)

1. **Olhe os prints antes de ler o briefing.** Escreva em 3 linhas o que entendeu. Depois compare.
2. **3 é o padrão, não o mínimo.** Uma página correta e esquecível ganha 3 em quase tudo. Para dar 4, diga o que
   ela tem que a categoria não tem. Para dar 5, cite um site real do mesmo nível.
3. **Compare com 2 referências da mesma categoria** (Awwwards, Site of the Day, ou as do `design/calibracao/`).
   Sem comparação, toda nota sobe.
4. **Compare com a média.** Imagine a página que qualquer gerador faria para este negócio. Quanto mais parecida,
   menor `ideia` e `composicao`. Igual à média é 2, por mais bem-feita que seja.
5. **Cada nota vem com um motivo de uma linha**, apontando onde: "título some no 360", nunca "boa tipografia".
6. **Não dê 5 em mais de 3 eixos.** Se tudo merece 5, você não está comparando.
7. **Na dúvida entre duas notas, dê a menor** e escreva o que levaria à maior.
8. **Em decisões que importam** (entrega ao cliente, lançamento), rode o crítico 3 vezes e use a mediana de cada
   eixo. Um juiz só varia.

## Os 10 eixos (de 1 a 5)

| Eixo | Peso | 1 | 3 | 5 |
|---|---|---|---|---|
| `publico` | 15 | Fala com outro público. A palavra provável é ruim ("terror", "barato", "golpe"). | Não ofende o público, mas não é dele: serviria a qualquer um. | O público se reconhece. Fala o que ele consome e acha bonito e confiável, e a palavra provável é a desejada. |
| `ideia` | 15 | Sem ideia: soma de seções e efeitos. | Uma ideia nomeável, mas tímida ou que um concorrente usaria igual. | Uma ideia só, com lógica interna e uma torção que se lembra. Passa no teste do espelho. |
| `hierarquia` | 10 | Tudo tem o mesmo peso e o olho não sabe onde começar. | Ordem de leitura clara, mas sem contraste decidido. | Em 5 s se lê quem, o quê e a ação. Uma coisa mais alta por tela. |
| `tipografia` | 10 | Fontes brigando, quebras ruins, corpo pequeno. | Correta e neutra: dá para ler, não dá para lembrar. | A letra é voz da marca. Escala firme, quebras à mão, medida e entrelinha certas. |
| `cor` | 10 | Cores sem sistema, ou paleta que contradiz o público (neon numa clínica de bebês). | Paleta coerente, mas de template. | Paleta própria, que vem da cena de uso, em 60/30/10. Passa no teste em cinza. |
| `composicao` | 10 | Formato de IA: herói centrado com selo, três cartões com ícone, faixa de números, 1-2-3, tudo da mesma largura e no mesmo ritmo. | Arrumada, com algum ritmo, mas previsível. | Ritmo com mudança de tempo. Espaço com intenção e uma estrutura que só serve a esta marca. |
| `imagem` | 10 | Banco de imagem, ícone no lugar da foto, ou caixa vazia de degradê. | Fotos reais, mas sem direção (luz, corte e cor soltos). | Imagem com direção. Mostra o produto ou o trabalho, e é dele, não de qualquer um. |
| `texto` | 10 | Palavras vazias ("soluções inovadoras"), botão "Saiba mais", nada sobre o cliente. | Claro, mas genérico: diz o que é, não por que escolher. | Na língua do público. Responde a objeção certa, o botão diz o que acontece e não há uma palavra sobrando. |
| `movimento` | 5 | Atrapalha: tudo sobe e aparece, trava a leitura, some com movimento reduzido. | Discreto e correto, sem tese. | Um momento autoral que serve à ideia, rápido no resto e completo com movimento reduzido. |
| `acabamento` | 5 | Cortado, desalinhado, estados faltando. | Sem defeito visível, mas sem cuidado de detalhe. | Alinhamento ótico, estados, favicon, imagem de compartilhamento e 404 pensados. Parece feito à mão. |

Sem movimento na página, `movimento` = 3 (neutro), a não ser que a ideia peça movimento e ele falte.

## Travas do júri

Uma trava segura a nota final em 69. Use só quando for verdade e explique em uma linha:

- Número, depoimento, cliente ou logo que parece inventado.
- A palavra provável do público é ruim para o negócio.
- A primeira tela não diz o que é nem para quem.
- Marca de terceiros usada como enfeite.
- Cara de IA forte: o detector achou 4 sinais ou mais (a nota medida já trava sozinha), ou, numa peça que não é
  página, você reconhece o molde de gerador (logo de redemoinho, post de template, imagem gerada fingindo foto).

## Formato do `juri.json`

```json
{
  "leitura": "Padaria de bairro, forno a lenha, separar pelo WhatsApp.",
  "palavra": "acolhedor",
  "referencias": ["site A (Awwwards, 2025)", "site B"],
  "eixos": {
    "publico": 4, "ideia": 3, "hierarquia": 4, "tipografia": 3, "cor": 4,
    "composicao": 3, "imagem": 2, "texto": 4, "movimento": 3, "acabamento": 3
  },
  "motivos": {
    "imagem": "No 390, a foto do forno está escura e cortada no meio do pão.",
    "ideia": "O horário como ideia é bom, mas só aparece no título."
  },
  "travas": [],
  "subir": "Foto do pão saindo do forno, de perto e com luz quente, na primeira tela."
}
```

Depois rode: `node skills/auditoria/scripts/nota.mjs <página> --juri juri.json --saida design/notas/<data>`.
O relatório junta as duas metades e mostra onde a nota cai. Grave em `LICOES.md` uma linha com a nota e o que a
fez subir ou cair.
