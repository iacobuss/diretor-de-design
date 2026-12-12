# AGENTS.md

Guia para agentes de IA (Claude Code, Cursor, Codex, Copilot) e pessoas que trabalham **neste repositório**.
Para usar o diretor num projeto, veja o `README.md`.

## O que é

Um diretor de design e marketing empacotado como skills: 12 skills, 3 agentes independentes, 10 comandos, um
gancho que confere o código escrito, 74 regras verificáveis, um detector de cara de IA e uma nota de 0 a 100. Texto em português do Brasil; o diretor responde
na língua de quem pede. Serve a **qualquer** projeto: nada aqui pode depender de um cliente específico.

## Estrutura

```
skills/<nome>/            uma skill por pasta (kebab-case, sem acento)
  SKILL.md                obrigatório: frontmatter (name = pasta, description, license, metadata.version)
  scripts/                opcional: Node 18+, sem dependências (Playwright só onde precisa de navegador)
  regras/ modelos/ *.md   opcional: material lido sob demanda, citado no SKILL.md
agents/<nome>.md          agentes independentes (crítico, pesquisador de público, revisor de movimento)
commands/<nome>.md        comandos /barra do plugin (nunca com o nome de uma skill: o comando esconde a skill)
hooks/hooks.json          gancho PostToolUse que roda o verificador (sem bloquear)
.claude-plugin/           manifesto do plugin e do marketplace
scripts/build.mjs         compila skills/auditoria/regras/ em REGRAS.md
tests/                    testes (node --test) e páginas de exemplo
evals/<caso>/              avaliações no formato do `claude plugin eval` (prompt.md + graders/)
docs/pesquisa/            a pesquisa que fundamenta tudo, com fontes
docs/exemplo-padaria/     um caso de ponta a ponta
docs/exemplo-instagram-dev/ Instagram do zero: perfil, 9 primeiros posts e grade (caso real)
```

## Convenções

- **SKILL.md com menos de 500 linhas.** O detalhe vai em arquivos ao lado, citados um nível abaixo (divulgação
  progressiva: o agente só lê quando precisa).
- **description** diz o que faz e **quando usar**, com palavras que a pessoa diria ("cria posts", "audita meu site").
- **Regras** (`skills/auditoria/regras/`): uma por arquivo, prefixo do grupo (`publico-`, `verdade-`, `a11y-`,
  `ideia-`, `marca-`, `tipo-`, `cor-`, `layout-`, `movimento-`, `texto-`, `detalhe-`), frontmatter com `titulo`,
  `impacto`, `tags` e `lint` (se o verificador confere). Corpo: regra, por quê (efeito no público), errado,
  certo, referência. Modelo em `regras/_modelo.md`. Depois de mudar, `npm run build`.
- **Verificador** (`skills/auditoria/scripts/lint.mjs`): cada verificação nova ganha um id no mapa `REGRA`, uma
  regra com `lint: <id>`, um caso em `tests/fixtures/ruim.html` e um teste. Prefira avisar a errar: falso positivo
  vira AVISO, nunca FALHA.
- **Nada específico de cliente** no núcleo. Perfis de clientes vivem na pasta `design/` de cada projeto.
- **Nada inventado**: fatos com fonte (`docs/pesquisa`), versões de ferramentas com data.
- **Texto original.** Ideias de outras skills e pessoas são reescritas e creditadas em `CREDITOS.md`.
- **Comentários e textos** em português simples, frases curtas.

## Antes de enviar

```bash
npm run check                 # build das regras + testes (estrutura, links, verificador, nota, versões)
claude plugin validate .      # manifesto, skills, agentes, gancho
claude plugin eval . --runs 2 -j 8 --scaffold   # comportamento, com e sem o plugin (custa uso)
```

Uma mudança de comportamento (texto de skill) só entra se nenhum caso das avaliações piorar.

Suba a versão em `package.json`, `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json` e no
`metadata.version` das skills que mudaram, e escreva no `CHANGELOG.md`.
