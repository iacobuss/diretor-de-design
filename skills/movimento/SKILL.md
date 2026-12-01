---
name: movimento
description: Direção de movimento para web - tese de animação, as 6 perguntas, tempos e curvas, princípios da animação, rolagem, transições entre páginas, 3D e WebGPU, e a escolha da tecnologia certa em 2026 (CSS, GSAP, Motion, Lenis, Three.js/TSL, Rive, Lottie, Spline). Use para animar site, pôr animação em tudo, criar interação, efeito de rolagem, cena 3D ou revisar animação.
license: MIT
metadata:
  version: "1.2.0"
---

# Movimento

Movimento é direção, não enfeite. Os estúdios premiados usam WebGL como **guarnição**: um momento de herói;
o resto é HTML rápido e calmo.

## 1. Tese (escreva antes de animar)

Quatro linhas:
- **Momento autoral** (um só): onde a página "respira fundo". Ex.: o retrato se desenha em linhas na entrada.
- **Continuidade**: o que liga uma tela à outra (o elemento tocado vira a próxima tela).
- **Retorno**: como cada toque responde (≤ 100 ms).
- **Orçamento**: quantas coisas se mexem ao mesmo tempo (uma) e o peso aceitável (KB, quadros).

## 2. As 6 perguntas (em ordem; uma resposta ruim não é salva pelas seguintes)

1. **Deveria se mexer?** O que se usa muitas vezes por dia não anima; a entrada da página, uma vez só.
2. **Responde em até 100 ms?** Toque e clique dão retorno imediato, mesmo que o resultado demore.
3. **Para onde vai o olho?** Uma coisa por vez; o resto espera.
4. **Como se mexe?** Origem no que foi tocado; saída mais rápida que entrada; sem quique por reflexo.
5. **Dá para achar e tocar?** Alvos de 44 px; nada foge do dedo.
6. **Dá para terminar a ação?** Nenhuma animação bloqueia o caminho principal.

## 3. Tempos e curvas (em variáveis com nome)

| Uso | Duração | Curva |
|---|---|---|
| Retorno de toque, passar o mouse | 100–150 ms | `cubic-bezier(.2,0,0,1)` |
| Mudança de estado (abrir, trocar aba) | 150–300 ms | `cubic-bezier(.16,1,.3,1)` (saída suave) |
| Painel, modal, transição de página | 300–500 ms | mesma, ou mola amortecida |
| Momento autoral (entrada, herói) | 500–1400 ms | escrita à mão para a cena |
| Saída | ~70% da entrada | `cubic-bezier(.4,0,1,1)` |

Interrompível sempre (um novo toque cancela a animação anterior). Laço fora da tela para.
Passar o mouse nunca empurra o vizinho.

## 4. Princípios da animação (Disney, para interface)

Antecipação (um recuo antes do pulo, só no momento autoral), seguir e sobrepor (as partes chegam em tempos
diferentes), entrar e sair devagar, arcos (nada se move em linha reta no mundo), escalonar (escalonamento de
30–60 ms entre itens, no máximo 6 itens), comprimir e esticar com moderação, peso coerente (coisa grande é lenta).

## 5. Padrões que funcionam

- **Elemento compartilhado**: o cartão tocado cresce e vira a página (View Transitions ou Flip do GSAP).
- **Revelar com a rolagem**, uma vez, sem esconder o conteúdo de quem não tem JS.
- **Texto que se monta** (SplitText): só no título do momento autoral.
- **Rolagem ligada a cena**: um trecho fixo (`position: sticky`) onde a rolagem conduz uma sequência.
- **Cursor e ímã**: só no computador, só em poucos alvos, nunca escondendo o cursor real.
- **Microinterações**: confirmação de envio, copiar, favoritar; curtas e com som opcional.

## 6. Escolher a tecnologia (2026)

Comece pelo mais leve que resolve. Detalhes e versões: `tecnologias.md`.

| Precisa de | Use |
|---|---|
| Passar o mouse, foco, abrir/fechar | CSS (`transition`, `@starting-style`) |
| Revelar ou mover com a rolagem, sem JS | CSS `animation-timeline: view()/scroll()` (Interop 2026) com reserva para quem não tem |
| Transição entre páginas ou estados | View Transitions (mesma página: todos os grandes; entre páginas: Chrome/Edge/Safari, Firefox parcial) |
| Linha do tempo, sequência na rolagem, SVG, texto | GSAP 3.15 (grátis, todos os plugins, uso comercial) |
| Interface em React (layout, gestos, molas) | Motion |
| Rolagem suave | Lenis **só no computador**; no toque, rolagem nativa (os autores do Lenis fazem assim em 2026) |
| Um sombreador no herói | OGL ou Three.js com TSL; Unicorn Studio se for sem código |
| Cena 3D | Three.js r187 (`three/webgpu`, volta para WebGL 2 sozinho) ou React Three Fiber 9 |
| Ilustração animada feita por designer | Lottie (dotLottie) |
| Interface vetorial com estados (botão vivo, mascote) | Rive |
| Objeto 3D montado visualmente | Spline |

## 7. Movimento reduzido e desempenho

- `prefers-reduced-motion: reduce`: troque deslocamento por troca de opacidade ou estado final direto. A página
  continua completa. No GSAP, use `gsap.matchMedia()`.
- Anime só `transform` e `opacity` (INP). Pause tudo fora da tela (`IntersectionObserver`) e no `visibilitychange`.
- 3D: limite `devicePixelRatio` a 2, carregue a cena depois da primeira tela, tenha uma imagem parada no lugar
  enquanto carrega e no celular fraco.

## 8. Revisão de movimento (entregue uma tabela)

| Onde | Problema | Gravidade (quebrado / atrapalha / acabamento) | Correção |
|---|---|---|---|

## Arquivo desta skill

- `tecnologias.md`: versões, licenças e quando usar cada ferramenta (atualizado em 01/12/2026).
