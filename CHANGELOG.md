# Mudanças

## 1.2.0 (01/12/2026)
- **Nota de 0 a 100.** `auditoria/scripts/nota.mjs` abre a página no navegador (390, 360, 1440 e movimento
  reduzido) e mede 8 categorias com limites da WCAG 2.2 e dos Core Web Vitals (`auditoria/CRITERIOS.md`).
  O júri (`critica/RUBRICA.md`, 10 eixos de 1 a 5, preenchido pelo agente `critico`) vale 60% da nota final.
  Travas seguram a nota em 69. Novo comando `/nota`.
- **Avaliações no formato oficial** do `claude plugin eval`: 10 casos em `evals/<caso>/` com juízes por critério e
  comparação com e sem o plugin.
- **Correções que as avaliações acharam:** os comandos `/briefing`, `/marca` e `/estrategia` tinham o nome das
  skills e escondiam o texto delas (o briefing mandava 9 perguntas). Saíram: as skills já viram comando com `/`.
  O briefing abre com 3 perguntas fixas; pergunta de conversa é respondida direto; gosto do cliente que pode falhar
  com o público é discutido na primeira resposta; a direção não trava sem referências; "não sei o que postar"
  já recebe pilares como palpite.
- Ícone do plugin e descrição do marketplace (`claude plugin validate`).

## 1.1.0 (01/12/2026)
- Regras de ouro: o público decide (retrato do público, três gostos, teste com pessoas, toda direção é hipótese).
- Diretor como dono de agência de criação e marketing; novas skills `estrategia` (marketing e vendas) e
  `redes-sociais` (Instagram: perfil, pilares, carrossel, Reels, Stories, anúncios) com gerador de criativos em PNG.
- Nova skill `auditoria`: 49 regras em arquivos (errado/certo, impacto), `REGRAS.md` compilado e verificador
  `lint.mjs` com saída `arquivo:linha`.
- Agentes independentes: `critico`, `pesquisador-de-publico`, `revisor-de-movimento`.
- 12 comandos e gancho PostToolUse que confere o código escrito.
- Testes (`npm test`), avaliações de comportamento (`evals/`), `AGENTS.md`, `CONTRIBUTING.md`.
- O núcleo não tem mais perfil de cliente: a memória de cada projeto fica em `design/` do próprio projeto.

## 1.0.0 (01/12/2026)
- Nove skills: diretor-de-design, briefing, referencias, direcao, marca, pagina, movimento, video, critica.
- Pesquisa de skills, mestres e tecnologia de 2026; exemplo da padaria; checagem no navegador.
