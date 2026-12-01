---
name: critica
description: Crítica de design com a régua de um júri - nota com os pesos do Awwwards, heurísticas de Nielsen, leis de UX, análise de cor e tipo, personas, tiques de IA, piso técnico e passes de polimento até chegar ao nível de premiação. Use para revisar site, página, marca, logo, animação ou vídeo, ou quando perguntarem "o que acha?" ou "está bom?".
license: MIT
metadata:
  version: "1.2.0"
---

# Crítica e polimento

A barra: **Site do Dia do Awwwards** para web e **sinal que passa nos testes de Haviv** para marca.
Critique antes de mostrar ao cliente, não depois.

## 1. Como olhar

- Olhe **os prints**, não o código: celular (390 e 360) primeiro, computador (1440) depois. Role a página inteira.
- Melhor ainda: chame o agente **`critico`** (sem o seu contexto) com só os prints e o `PRODUCT.md`. Quem
  fez não vê os próprios defeitos.
- Compare com 2 vencedores reais da mesma categoria (calibração); sem comparação, toda nota infla.

## 1b. Teste com pessoas do público (antes de dar por pronto)

A sua nota é palpite; a reação do público é dado. Com 3–5 pessoas do público (não amigos designers, não o cliente):
1. **Cinco segundos**: mostre a primeira tela por 5 s, esconda e pergunte "o que é isso? para quem é? o que você
   faria?". Se não souberem, a primeira tela falhou.
2. **Primeira palavra**: "que palavra vem à cabeça?". Anote as palavras exatas ("terror", "caro", "infantil",
   "confiável"). Duas pessoas dizendo a mesma palavra ruim = problema real.
3. **Preferência**: mostre 2–3 direções lado a lado, sem dizer qual é a sua: "qual você confiaria mais para
   contratar/comprar? por quê?".
4. **Tarefa**: peça para fazer a ação única no celular dela (chamar no WhatsApp, reservar). Observe onde trava; não ajude.
Perguntas neutras sempre: nunca "achou bonito?", nunca explique antes. Se não der para testar, entregue dizendo
"ainda não validado com o público". Grave as palavras em `LICOES.md`.

## 2. Nota (0 a 100) e júri

Para dar nota a uma página, siga a seção "Nota" da skill `auditoria`. A nota medida no navegador vale 40%, e
a rubrica do júri (`RUBRICA.md`, 10 eixos de 1 a 5) vale 60%. Os eixos são público, ideia, hierarquia,
tipografia, cor, composição, imagem, texto, movimento e acabamento. Quem preenche a rubrica é o agente `critico`,
que não viu o trabalho ser feito. Faixas: 85 é "pronto para mostrar"; 93 é nível de prêmio.

Para uma conversa rápida, sem script, use a régua abaixo e diga que é uma leitura, não uma nota medida.

| Critério | Peso | Pergunta |
|---|---|---|
| Design | 40% | Tem uma ideia? Tipo, cor, espaço e imagem servem a ela? Acabamento? |
| Usabilidade | 30% | O público principal faz a ação única sem pensar, no celular? |
| Criatividade | 20% | Passa no teste do espelho? Tem uma torção que se lembra? |
| Conteúdo | 10% | Textos claros, na língua do público, reais, sem enchimento? |

Escala: 5 = genérico; **7 = sólido e esquecível**; 8 = bom, com uma ideia; 9 = premiável; 10 = referência.
Entregue a nota ponderada e o que falta para subir **um ponto**.

## 3. Lentes (use as que cabem)

- **Nielsen** (0–4 cada): estado visível, linguagem do mundo real, controle e saída, consistência, prevenção de
  erro, reconhecer em vez de lembrar, flexibilidade, estética e mínimo, ajudar com erros, ajuda.
- **Leis de UX**: Hick (menos opções), Fitts (alvo grande e perto), Miller/carga (mais de 4 opções visíveis é
  alerta), Jakob (padrões conhecidos), Prägnanz (forma simples), proximidade e região comum, Tesler (a complexidade
  fica com o sistema, não com a pessoa), padrões bons por omissão, revelação progressiva, pico e fim.
- **Cor**: teste em cinza, 60/30/10, uma coisa mais alta por tela, contraste AA.
- **Tipo**: hierarquia em 3 níveis no máximo, medida, quebras, viúvas, entrelinha.
- **Personas**: percorra a ação única como 3 pessoas reais do público (ex.: a pessoa apressada no celular, a que
  não entende de tecnologia, a que desconfia). Onde cada uma trava?
- **Tiques de IA** (`diretor-de-design/tiques.md`) e **piso** (`pagina/piso.md`).
- **Movimento**: as 6 perguntas (`movimento`).
- **Marca**: os testes do sinal (`marca`, seção 5).

## 4. Entrega da crítica

1. Nota do júri (uma linha).
2. **2–3 pontos fortes** (para não perder na correção).
3. **3–5 problemas em ordem de gravidade**, cada um com onde, por que e a correção.
4. **Uma recomendação** de próximo passo.

## 5. Sinais de que você está se acomodando

| Você pensa | A verdade |
|---|---|
| "Está bom o suficiente" | Está em 7. Ache o que leva a 8. |
| "O cliente não vai notar" | O cliente sente, mesmo sem saber dizer. |
| "Depois eu ajusto" | Ajuste agora ou anote em pendências. |
| "Adiciono um efeito para ficar mais rico" | Falta ideia, não efeito. Tire algo. |
| "Todo mundo faz assim" | Por isso parece de todo mundo. |
| "Não tenho a foto, uso um ícone" | Peça a foto ou deixe `[A PREENCHER]`. |

## 6. Passes de polimento (um de cada vez)

1. **Subtrair**: tire divisórias, subtítulos, molduras, aninhamentos e mecanismos duplicados.
2. **Espaço**: ritmo vertical numa escala, mais espaço acima dos títulos, alinhamentos óticos.
3. **Tipo**: quebras à mão, viúvas, aspas e travessões certos, números tabulares onde há dados.
4. **Cor**: uma coisa mais alta; neutros na temperatura da marca.
5. **Texto**: cortar 30%; botões dizem o que acontece.
6. **Estados**: foco, carregando, vazio, erro, sucesso.
7. **Detalhes**: favicon, seleção, barra de rolagem, og:image, 404, impressão.
8. **Momento**: o momento autoral está perfeito quadro a quadro? Grave e veja em câmera lenta.
9. **Passada final sem erro**: cada tela em 360, 390 e 1440; console limpo; links funcionando.

Ao terminar, uma linha em `LICOES.md`: o que subiu a nota.
