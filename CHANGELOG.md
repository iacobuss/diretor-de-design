# Mudanças

## 1.5.0 (12/12/2026)
- **Instagram do zero** (`redes-sociais` 1.3.0): seção "Conta zerada: os 9 primeiros posts" (3 publicados antes
  de divulgar e fixados, grade desenhada na ordem em que aparece, matriz de fundos com a cor de marca em no
  máximo 2 de 9, foto do perfil conferida a 44 px, identidade do site no perfil).
- **Caso real** `docs/exemplo-instagram-dev/`: perfil, bio, 3 opções de foto, os 9 primeiros posts (gancho,
  pilar, formato, ordem, roteiro), a grade 3×3 e as capas em HTML 1080×1350 com `kit.css`.
- Como gravar a animação de um site em vídeo 1080×1350 (tempo virtual do navegador + ffmpeg).

## 1.4.0 (11/12/2026)
- **Lições de campo** (`pagina/campo.md`): 20 páginas medidas no navegador (12 aprovadas, 5 reprovadas, uma
  neutra e dois sites no ar). As aprovadas têm mediana de 63% de foto na primeira tela do celular, cerca de 40
  palavras, duas famílias de letra e a interação principal igual à ação do negócio; as reprovadas, 37% de foto e
  mais texto. Tabela de reprovações e a regra que cada uma virou, e a lista "Antes de mostrar".
- **4 regras novas** (74 regras): `layout-foto-na-primeira-tela`, `ideia-mecanica-do-negocio`,
  `publico-tom-pelo-valor` e `publico-cena-local`.
- **Nota mede a foto da primeira tela**: item "imagem" em `nota.mjs` (área de foto, vídeo ou canvas no celular;
  cheia a partir de 40%).
- `pagina` e `diretor-de-design` mandam ler `campo.md` no plano e antes de mostrar.

## 1.3.1 (11/12/2026)
- **A fórmula da casa.** Regra `ia-formula-da-casa` (70 regras) e passo "Inventário da casa" no processo contra
  a média: antes de um projeto novo, liste os gestos das últimas entregas (primeira tela, catálogo, galeria,
  fechamento, ordem) e troque pelo menos 4. Veio de uma série de modelos que abriam todos com o nome gigante
  sobre uma foto, abas com pílula, galeria "01 / 04" e balão de mensagem.

## 1.3.0 (01/12/2026)
- **Contra a cara de IA.** Pesquisa com medições (Krebs, 1.590 páginas; Universidade de Washington, 73 sites com
  88% em 6 formatos), opiniões de designers (Collins, Oberman, Pentagram, JKR, Koto) e dados de confiança
  (`docs/pesquisa/04-cara-de-ia.md`).
- **Detector** `auditoria/scripts/cara-de-ia.mjs`: 21 sinais medidos no DOM e no estilo calculado. 0-1 limpa,
  2-3 leve, 4 ou mais forte. Entra na nota (categoria "Cara de IA e tiques", peso 15) e trava em 69 quando forte.
- **20 regras `ia-*`** (fonte e roxo padrão, brilho, vidro, herói centralizado, selo, borda lateral, faixa de
  números, 1-2-3, tudo em cartão, escuro cinza, título em fragmentos, travessão, segunda moda, estrutura pela
  matéria, gesto à mão, logo genérico, imagem gerada, referência e não adjetivo, primeira ideia). O verificador
  ganhou as checagens que dá para fazer no código, e o gancho mostra os avisos de cara de IA.
- **Processo contra a média** (`diretor-de-design/tiques.md`): ficha da média, âncoras reais, escolha por motivo,
  teste da média (diferir em 4 de 5 pontos), gesto à mão e detector antes de mostrar. Entrou na `direcao`, na
  `pagina`, na `marca` e no júri ("compare com a média").
- Nova avaliação `pagina-original`. Com o diretor: 2, 2 e 3 sinais. Sem: 8, 3 e 4.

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
