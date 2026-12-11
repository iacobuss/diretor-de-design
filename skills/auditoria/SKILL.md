---
name: auditoria
description: Auditoria e nota de design de um site ou app - mede a página no navegador e dá nota de 0 a 100 por categoria (primeira tela, celular, contraste, acessibilidade, sistema visual, desempenho, acabamento, cara de IA), roda o verificador de código e devolve achados em arquivo:linha. Use quando pedirem "audita meu site", "dá uma nota", "quão bom está", "confere acessibilidade" ou antes de publicar.
license: MIT
metadata:
  version: "1.3.1"
  argument-hint: <arquivo|pasta>
---

# Auditoria

Revisão do **código** contra as regras do diretor. Complementa a skill `critica` (que olha os prints, o público e
a ideia). Uma auditoria boa é curta, verificável e diz onde corrigir.

## Nota (0 a 100)

Quando pedirem nota ou "quão bom está", rode a nota medida e depois chame o júri:

1. `node scripts/nota.mjs <url|arquivo.html> --saida design/notas/<data>`. O script abre a página em 390, 360 e
   1440 px e com movimento reduzido. Dá nota de 0 a 10 em 8 categorias e grava nota.md, nota.json e os
   prints. Os limites e as fontes (WCAG 2.2, Core Web Vitals) estão em `CRITERIOS.md`.
2. Chame o agente `critico` com os prints e `design/PRODUCT.md`. Ele preenche a rubrica de `critica/RUBRICA.md`
   (10 eixos de 1 a 5) e devolve o juri.json.
3. `node scripts/nota.mjs <alvo> --juri juri.json --saida design/notas/<data>` junta tudo: 40% medida e 60% júri.
   Uma **trava** (rolagem lateral, nenhuma ação na primeira tela, erro de JS, cara de IA forte, número inventado)
   segura a nota em 69.
4. Entregue a nota final e a faixa ("pronto para mostrar" é a partir de 85), as 3 maiores perdas e o que leva a
   nota a subir. Compare com a nota anterior em `design/notas/`, se houver.

Nunca dê nota de cabeça: sem o script e sem os prints, diga que não mediu. `--min 85` faz o script sair com
código 1 abaixo de 85, para usar como portão antes de publicar.

## Achados no código

1. **Verificador automático.** Rode `node scripts/lint.mjs <arquivo|pasta>` (nesta pasta da skill; Node 18+,
   sem dependências). Ele acha sozinho: `transition: all`, animação de propriedades de layout, falta de
   `prefers-reduced-motion`, contorno removido sem foco, `<img>` sem alt, `<div onclick>`, zoom bloqueado, texto em
   gradiente, gradiente roxo-azul, vidro de enfeite, rótulo em caixa alta acima do título, numeração 01/02/03,
   palavra do título destacada, mais de duas famílias de fonte, cores soltas sem variáveis, métricas que parecem
   inventadas, "Saiba mais", palavras vazias, emoji como ícone, setas em todo link e superfícies faltando
   (title, description, og:image, favicon, theme-color). Sai com código 1 se houver FALHA.
2. **Regras que pedem olho.** Leia `REGRAS.md` (todas as regras, com errado e certo) e confira à mão as que o
   verificador não alcança: público, ideia, primeira tela, contraste sobre foto, ritmo, estados, marca.
3. **Navegador.** Se puder abrir a página, rode a checagem da skill `pagina` (`pagina/scripts/checar.mjs`): prints em 390,
   360 e 1440, rolagem lateral, erros de console, alvos pequenos e foco.
4. **Junte e ordene** por gravidade: FALHA (quebra o piso, corrigir antes de publicar) e AVISO (tique ou risco,
   corrigir ou registrar o motivo no `DESIGN.md`).

## Saída

Agrupe por arquivo, no formato clicável `arquivo:linha`, uma linha por achado, sem explicação longa.
O nome da regra liga ao `REGRAS.md`.

```text
## src/index.html

src/index.html:12 - FALHA a11y-zoom: viewport bloqueia o zoom
src/index.html:48 - AVISO layout-sem-rotulo-acima: classe "eyebrow": rótulo acima do título
src/index.html:90 - AVISO verdade-nada-inventado: "+500 clientes": confirme que é real e tem fonte

## src/styles.css

src/styles.css:33 - FALHA movimento-sem-transition-all: transition: all; liste as propriedades

## Olho (não automático)

- primeira tela no celular: a ação está abaixo da dobra em 360×740 (layout-primeira-tela)
- público: não há retrato do público em design/PRODUCT.md (publico-primeiro)

12 arquivos: 2 falhas, 3 avisos. Corrigir primeiro: a11y-zoom, transition-all.
```

Termine com **a ordem de correção** (no máximo 5 itens) e, se o usuário pedir, corrija você mesmo e rode de novo.

## Quando um aviso é intencional

Um tique pode ser escolha (ex.: rótulo em caixa alta numa direção editorial de jornal). Nesse caso, registre no
`DESIGN.md` em "Exceções" com o motivo, e a auditoria seguinte cita a exceção em vez de reclamar de novo.

## Gancho automático (opcional)

Instalado como plugin, o diretor roda o verificador depois de cada `Write`/`Edit` em arquivo de interface e avisa
as FALHAS na hora, sem bloquear (`hooks/hooks.json` na raiz do repositório).

## Problemas comuns

- **Página montada por modelo** (Handlebars, Nunjucks, includes): o `<head>` vem de outro arquivo; o verificador
  pula a checagem do `<head>` nesses arquivos. Audite o parcial do `<head>` também.
- **Muitos avisos de cor solta** em projeto antigo: comece criando as variáveis em `:root` e trocando só as cores
  da marca; o resto pode esperar.
- **Falso positivo**: o verificador é propositalmente simples. Se o achado não procede, diga por quê e siga.

## Arquivos

- `REGRAS.md`: todas as regras compiladas (gerado por `npm run build` na raiz).
- `regras/`: uma regra por arquivo, com `regras/_secoes.md` (grupos e impacto) e `regras/_modelo.md` (para criar regras).
- `scripts/lint.mjs`: o verificador.
- `scripts/nota.mjs`: a nota medida no navegador (Playwright) e a nota final com o júri.
- `scripts/cara-de-ia.mjs`: o detector de cara de IA (21 sinais no DOM; `--json`; sai com 1 a partir de 4 sinais).
- `CRITERIOS.md`: cada verificação da nota, com peso, limite e fonte.
