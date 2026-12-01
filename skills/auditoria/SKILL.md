---
name: auditoria
description: Auditoria de design no código de um site ou app - roda o verificador automático (tiques de IA, acessibilidade, movimento, cor, tipo, verdade), confere as regras do diretor e devolve achados no formato arquivo:linha, por gravidade. Use quando pedirem "audita meu site", "revisa o código do design", "confere acessibilidade" ou antes de publicar.
license: MIT
metadata:
  version: "1.1.0"
  argument-hint: <arquivo|pasta>
---

# Auditoria

Revisão do **código** contra as regras do diretor. Complementa a skill `critica` (que olha os prints, o público e
a ideia). Uma auditoria boa é curta, verificável e diz onde corrigir.

## Como funciona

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
