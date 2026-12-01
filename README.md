# Diretor de design

Um diretor de design para o Claude (e outros agentes) que **age como sócio**: conversa, opina, diz não com motivo,
calibra o seu gosto com referências reais e conduz o trabalho do briefing até a crítica final, em marca, logo,
sites, movimento, 3D e vídeo.

Feito a partir do estudo das melhores skills de design públicas (Impeccable, Hallmark, Taste, charles-skills,
frontend-design e canvas-design da Anthropic, brandkit, Remotion, UI UX Pro Max) e de como trabalham diretores e
estúdios premiados (Pentagram, Chermayeff & Geismar & Haviv, COLLINS, Koto, &Walsh, Locomotive, Active Theory,
basement, darkroom, Lusion). Escrito em português do Brasil; responde na língua de quem pedir.

## O que ele faz

| Skill | Quando entra |
|---|---|
| `diretor-de-design` | Ponto de entrada: postura de sócio, fluxo com portões, roteamento, princípios, tiques de IA, como conversar |
| `briefing` | Começo de projeto: público, ação única, a "uma ideia", material real, tipo de negócio, modo da página |
| `referencias` | Pesquisa em galerias premiadas, prints, calibração "gosto / não gosto", mural por direção |
| `direcao` | Auditoria da categoria, mundo cultural, três direções completas, manifesto visual, tokens |
| `marca` | Estratégia, nome, logo (7 métodos, 9 testes), sistema de identidade, quadro 3×3, entrega |
| `pagina` | Estrutura pelo tipo de negócio, primeira tela antes, tipo, cor, layout, piso técnico, checagem no navegador |
| `movimento` | Tese, 6 perguntas, tempos e curvas, padrões, escolha da tecnologia (CSS, GSAP, Motion, Three.js/TSL, Rive...) |
| `video` | Roteiro, quadros, vídeo com código (Remotion, HyperFrames) ou IA (Veo, Runway, FLUX), som, vinheta de logo |
| `critica` | Júri com pesos do Awwwards, Nielsen, leis de UX, personas, sinais de acomodação, 9 passes de polimento |

Fluxo de um projeto novo: **briefing → referências → direção → marca → primeira tela → página e movimento →
crítica → registro**. Em cada portão você escolhe; o resto ele decide e conta.

## Instalar

**Claude Code (plugin)**
```
/plugin marketplace add iacobuss/diretor-de-design
/plugin install diretor-de-design@diretor-de-design
```

**Claude Code (cópia simples)**: `git clone https://github.com/iacobuss/diretor-de-design && cd diretor-de-design && ./install.sh`
(`./install.sh --extras` também instala as skills de terceiros que ele sabe usar).

**claude.ai**: em Configurações → Capacidades → Skills, envie a pasta de cada skill compactada em .zip
(comece por `skills/diretor-de-design`).

**Outros agentes** (Cursor, Codex, Gemini CLI): `npx skills add iacobuss/diretor-de-design`, ou copie `skills/`
para a pasta de skills do agente. Os arquivos são Markdown comum.

## Como usar

- "Diretor, quero criar a marca de uma padaria de bairro em Curitiba."
- "Olha meu site e me diz o que está fraco." (crítica com nota e próximos passos)
- "Me dá três caminhos para o portfólio de uma fotógrafa."
- "Qual a melhor forma de animar essa entrada sem pesar no celular?"

Ele guarda a memória de cada projeto em `design/` (perfil do cliente, lições, briefing, tokens e prints de calibração).

## Organização

```
skills/            as 9 skills (cada pasta funciona sozinha)
perfis/            modelo de perfil e um exemplo real (tiago/)
scripts/checar.mjs checagem no navegador: prints 390/360/1440, rolagem lateral, console, foco, og:image
docs/exemplo-padaria/ um caso de teste completo (briefing, direções, logo e testes)
docs/pesquisa/     o estudo que deu origem a tudo: skills, mestres e tecnologia de 2026, com fontes
```

## Princípios em uma linha cada

- O público decide: beleza é relativa, então primeiro o retrato do público e, antes de fechar, teste com pessoas dele.
- Toda direção é hipótese: discutir, mostrar alternativa e o argumento contra.
- Uma ideia por trabalho.
- Conhecido + uma torção.
- Faça o zague da categoria.
- Uma assinatura; o resto quieto.
- O tipo de negócio decide a primeira tela.
- O conteúdo é a imagem.
- Pico e fim.
- Movimento a serviço da leitura.
- Teste do espelho.
- Apresentar em contexto.
- O 1% a mais.
- Nada inventado.

## Licença e créditos

MIT. Texto original; ideias e métodos estudados estão creditados em `CREDITOS.md`.
