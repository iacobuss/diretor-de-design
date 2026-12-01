---
name: video
description: Direção de vídeo e motion design - roteiro, quadros (storyboard), animação de marca, vinheta de logo, vídeo de produto e reels, feitos com código (Remotion, HyperFrames, GSAP) ou com geração por IA (Veo, Runway, FLUX, Kling), com licenças conferidas. Use para criar vídeo, vinheta, motion, reel, demonstração de site ou animação para redes.
license: MIT
metadata:
  version: "1.1.0"
---

# Vídeo e motion

O vídeo segue a mesma direção da marca e do site: mesma ideia, mesmas cores, mesma tipografia, mesmo tom de movimento.

## 1. Antes de produzir

- **Para onde vai**: reel (9:16, 15–30 s), post (1:1 ou 4:5), site (16:9 em laço, sem som), apresentação (16:9 com som).
- **A uma ideia** do vídeo, numa frase. **Os 3 primeiros segundos** precisam prender sem som.
- **Roteiro** em tabela: tempo, o que se vê, o que se lê, o que se ouve.
- **Quadros** (storyboard): um quadro por corte, aprovado antes de animar. Em IA, cada quadro vira a imagem-chave do corte.

## 2. Escolher o caminho

| Caso | Caminho |
|---|---|
| Vinheta de logo, títulos, texto animado, demonstração de interface | **Código**: Remotion (React) ou HyperFrames (HTML/CSS/GSAP) |
| Vídeo do site/portfólio (rolagem do site real) | Gravar com Playwright (vídeo da página) e editar no código |
| Muitas versões do mesmo vídeo (por cliente, por produto) | Remotion com dados (parametrizado) |
| Cena filmada, produto em ambiente, pessoas fictícias | **IA**: Veo 3.1, Runway Gen-4.5, FLUX 3 Video, Kling; imagem-chave primeiro |
| Ilustração animada | Lottie/Rive (vetor) ou After Effects / Cavalry |
| Objeto 3D girando | Three.js/Spline renderizado, ou Meshy/Hunyuan3D para gerar o modelo |

## 3. Vídeo com código

- **Remotion**: grátis para pessoa física e empresas de até 3 pessoas; acima disso, licença paga (Creators
  US$ 25/mês por assento; automação US$ 0,01 por render). Confira a licença do cliente antes de usar.
- **HyperFrames** (HeyGen): composição HTML/CSS/JS/GSAP vira MP4/WebM/GIF de forma determinística; reaproveita o
  código e as fontes do próprio site. Confira a licença na página do projeto.
- Regras: 30 qps (60 só para interface), fontes embutidas, legendas queimadas para redes (85% assistem sem som),
  área segura de 10% nas bordas para os botões das redes, primeira e última imagem pensadas como capa.

## 4. Vídeo com IA

1. Gere a **imagem-chave** de cada corte e aprove antes (luz, enquadramento, personagens).
2. Mantenha personagens consistentes (personagem salvo ou imagem de referência).
3. Peça movimento de câmera concreto ("travelling lento para a direita, altura do peito"), não adjetivos.
4. Corte curto (3–8 s por plano), monte e sonorize depois.
5. **Nunca**: pessoa real sem autorização, marca de terceiros, "no estilo de" artista vivo. Confira a licença
   comercial do modelo (FLUX tem pesos não comerciais, por exemplo) e diga ao cliente que é imagem gerada.

## 5. Som

Som é metade do vídeo: trilha (gerada ou de banco com licença), efeitos nos cortes e nas entradas de texto,
voz se houver (gerada com voz de banco ou clonada com consentimento). Mixe a voz acima da trilha (−6 a −10 dB de diferença).

## 6. Vinheta de logo (receita)

1–2 s. O sinal se monta a partir da sua própria construção (a grade, o gesto da ideia), assenta com uma curva de
saída suave e fica parado 0,5 s. Som curto que combine com a personalidade. Versão sem som e versão em laço.

## 7. Entrega

MP4 H.264 (redes), WebM/AV1 para o site (com `poster`, `muted`, `playsinline`, `loop` e alternativa parada para
movimento reduzido), legendas `.srt`, capa em PNG. Peso no site: até ~2 MB para laço de herói.
