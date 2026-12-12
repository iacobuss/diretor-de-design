# Diretor de design

Um diretor de criação para o Claude e outros agentes, que age como **sócio de uma agência de design e marketing**.
Ele começa pelo público, discute antes de seguir uma linha, monta a estratégia de venda, cria marca e logo,
dirige sites, movimento, vídeo e posts para Instagram, e critica com a régua de um júri.

Nasceu do estudo das melhores skills de design públicas (Impeccable, Hallmark, Taste, charles-skills, as da
Anthropic e da Vercel, brandkit, Remotion, UI UX Pro Max) e de como trabalham diretores e estúdios premiados
(Pentagram, Chermayeff & Geismar & Haviv, COLLINS, Koto, &Walsh, Locomotive, Active Theory, basement, darkroom,
Lusion). Escrito em português do Brasil; responde na língua de quem pedir.

## Por que é diferente

- **O público decide.** Beleza é relativa. Antes de qualquer cor, ele monta o retrato do público (o que consome,
  acha bonito, confiável e suspeito) e, antes de fechar, testa com 3 a 5 pessoas dele.
- **Discute, não obedece.** Toda direção vem com o que a sustenta, o argumento contra e uma alternativa.
- **Design que vende.** Estratégia, oferta, funil e redes sociais fazem parte do trabalho, com venda honesta.
- **Nota de 0 a 100.** Metade medida no navegador (celular, contraste, acessibilidade, desempenho, com limites da
  WCAG e do Google), metade dada por um júri independente com rubrica. Defeito grave trava a nota em 69.
- **Contra a cara de IA.** Um detector mede no navegador os 21 sinais de "site feito por IA" (fonte padrão, roxo
  do Tailwind, herói centralizado com selo, cartões de ícone, faixa de números...). Com 4 ou mais, a nota trava.
  Antes de gerar, o diretor escreve a versão que qualquer gerador faria e entrega outra.
- **Verificável.** 74 regras com errado e certo, um verificador que aponta `arquivo:linha` e um gancho que confere
  o código enquanto o agente escreve.
- **Olho de fora.** Um crítico independente, que não viu o trabalho ser feito, dá nota e veredito.

## O que vem dentro

| Skill | Quando entra |
|---|---|
| `diretor-de-design` | Entrada: postura de sócio, regras de ouro, fluxo com portões, roteamento, princípios, tiques de IA, como conversar |
| `briefing` | Começo de projeto: retrato do público, ação única, a "uma ideia", tipo de negócio, modo da página |
| `estrategia` | Posicionamento, oferta em pacotes, mensagem e objeções, funil, canais, metas, plano de 30/90 dias, proposta e venda |
| `referencias` | Galerias premiadas, prints, calibração "gosto / não gosto" do cliente e do público |
| `direcao` | Auditoria da categoria, mundo cultural, três direções completas, manifesto visual, tokens |
| `marca` | Estratégia, nome, logo (7 métodos, 9 testes), sistema de identidade, quadro 3×3 em contexto |
| `pagina` | Estrutura pelo tipo de negócio, primeira tela antes, tipo, cor, layout, piso técnico, checagem no navegador |
| `movimento` | Tese, 6 perguntas, tempos e curvas, escolha da tecnologia (CSS, GSAP, Motion, Three.js/TSL, Rive, Lottie) |
| `video` | Roteiro, quadros, vídeo com código (Remotion, HyperFrames) ou IA, som, vinheta de logo |
| `redes-sociais` | Perfil, pilares, ganchos, carrossel, Reels, Stories, legendas, calendário, anúncios, criativos em PNG |
| `critica` | Teste com pessoas do público, rubrica do júri (10 eixos), Nielsen, leis de UX, 9 passes de polimento |
| `auditoria` | Nota de 0 a 100 medida no navegador, detector de cara de IA, verificador automático + 74 regras, achados em `arquivo:linha` |

| Agente | Para quê |
|---|---|
| `critico` | Olho de fora: nota de júri, palavra provável do público, problemas em ordem, veredito (aprovar, corrigir, refazer) |
| `pesquisador-de-publico` | Pesquisa na web o que o público consome e acha bonito, com fontes, marcando fato e palpite |
| `revisor-de-movimento` | Revisa animações contra a tese, as 6 perguntas, desempenho e movimento reduzido |

**Comandos:** `/diretor`, `/calibrar`, `/direcoes`, `/posts`, `/criticar`, `/nota`, `/auditar`, `/polir`,
`/mais-ousado`, `/mais-quieto`. Toda skill também vira comando (`/briefing`, `/marca`, `/estrategia`...).

**Gancho:** depois de cada arquivo de interface escrito pelo agente, o verificador roda e avisa as falhas do piso
(sem bloquear).

## Instalar

**Claude Code (plugin, recomendado: traz skills, agentes, comandos e gancho)**
```
/plugin marketplace add iacobuss/diretor-de-design
/plugin install diretor-de-design@diretor-de-design
```

**Claude Code (sem plugin)**: `git clone https://github.com/iacobuss/diretor-de-design && cd diretor-de-design && ./install.sh`
(skills, agentes e comandos; o gancho só vem com o plugin).

**claude.ai**: Configurações → Capacidades → Skills; envie cada pasta de `skills/` compactada em .zip
(comece por `diretor-de-design`, `briefing` e `critica`).

**Outros agentes** (Cursor, Codex, Gemini CLI): `npx skills add iacobuss/diretor-de-design`, ou copie `skills/`
para a pasta de skills do agente. Tudo é Markdown e Node sem dependências (Playwright só para prints e criativos).

## Como usar

```
/diretor quero criar a marca de uma padaria de bairro
/briefing loja de roupas femininas em Curitiba, público 25–40
/posts calendário de dezembro com foco em presentes
/criticar http://localhost:3000
/nota http://localhost:3000
/auditar src/
```

Ou só converse: "Qual a diferença entre um logo bom e um ruim?", "Esse site está com cara de IA?".

O diretor guarda a memória de cada projeto na pasta `design/` do projeto: `perfil.md` (gosto do cliente),
`PRODUCT.md` (briefing e retrato do público), `ESTRATEGIA.md`, `DESIGN.md` (tokens e exceções), `REDES.md`,
`LICOES.md` (uma linha por rodada) e `calibracao/` (prints numerados).

## Ferramentas incluídas

```bash
node skills/auditoria/scripts/lint.mjs src/                             # verificador: arquivo:linha, FALHA/AVISO
node skills/auditoria/scripts/nota.mjs index.html --saida notas/        # nota de 0 a 100, prints e relatório
node skills/auditoria/scripts/cara-de-ia.mjs index.html                 # sinais de cara de IA (0-1 limpa, 4+ forte)
node skills/pagina/scripts/checar.mjs http://localhost:3000             # prints 390/360/1440, rolagem lateral, console, foco
node skills/redes-sociais/scripts/render-criativos.mjs posts.html out/  # cada [data-lamina] vira um PNG 1080×1350
```

## Para quem contribui

Leia `AGENTS.md` (estrutura e convenções), `CONTRIBUTING.md` e rode `npm run check` antes de enviar.
A pesquisa que fundamenta tudo está em `docs/pesquisa/`, com fontes; um caso completo em `docs/exemplo-padaria/` e um de Instagram do zero em `docs/exemplo-instagram-dev/`.
As avaliações de comportamento estão em `evals/` e rodam com `claude plugin eval .`.

## Licença e créditos

MIT. Texto original; ideias e métodos estudados estão creditados em `CREDITOS.md`.
