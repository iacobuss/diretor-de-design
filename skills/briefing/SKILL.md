---
name: briefing
description: Entrevista de abertura de um projeto de design (site, marca, landing, app) - descobre público, ação, material real, tom, tipo de negócio e modo da página, e grava PRODUCT.md. Use no começo de qualquer projeto visual ou quando o pedido estiver vago.
---

# Briefing

Objetivo: em **uma rodada curta**, sair com o que muda decisões de design. Tudo o que não muda decisão, não pergunte.

## 0. Pré-voo (sem perguntar)

Leia o que já existe: site atual, repositório, a pasta `design/` do projeto, `perfis/<cliente>/`, memória, redes sociais que ele mandou.
Anote em duas colunas: **fatos** (projetos reais, fotos, números com fonte, depoimentos com nome) e **lacunas**.

## 1. As perguntas (no máximo 3 por vez, cada uma com a sua sugestão)

1. **Público principal.** Quem é, em que situação chega (celular na rua? computador no trabalho?), o que precisa
   decidir. Se houver vários, peça **um principal**: a página serve primeiro a ele.
2. **Ação única.** O que a pessoa deve fazer ao sair: chamar no WhatsApp, reservar, comprar, pedir orçamento,
   baixar o currículo. Uma. As outras são secundárias.
3. **A uma ideia.** "Se a pessoa lembrar de uma coisa, qual é?" e "por que você e não o concorrente?"
4. **Material real.** Fotos, vídeos, prints, logos de clientes com permissão, números com fonte, depoimentos com
   nome. O que não existe fica `[A PREENCHER]` e entra numa lista de pendências.
5. **Tom em extremo.** Peça uma imagem, não um adjetivo: "revista de moda", "oficina", "painel de avião",
   "festa de bairro". Recuse "limpo e moderno".
6. **Gosto.** "Mande 3 sites que você acha bonitos e 1 que acha feio" (ou calibre com a skill `referencias`).

## 2. Classifique (você decide, depois conta)

**Tipo de negócio** (decide a primeira tela e o tratamento):

| Tipo | Abre com | Evite |
|---|---|---|
| Lugar (restaurante, hotel, clínica, loja física) | Foto real do lugar e das pessoas; endereço e horário cedo; 12–20 fotos na página | Escuro com efeito, ilustração no lugar de foto |
| Serviço local (faxina, advogado, oficina) | Quem faz (rosto), o que faz, para quem, botão de contato; prova real | Jargão, cartões genéricos de "nossos valores" |
| Produto físico / loja | O produto grande, em uso; preço e compra fáceis | Cena 3D que esconde o produto |
| Software / tecnologia | O produto funcionando (interface real ou demo); pode usar cena, escuro, efeito | Mockup falso, números inventados |
| Marca pessoal / portfólio | A pessoa e o trabalho na primeira tela; contato sempre à mão | Abertura longa antes de mostrar trabalho |
| Criativo / cultural (estúdio, banda, evento) | A obra e a atitude; aqui cabe a ousadia máxima | Template seguro |
| Institucional / público | Clareza, busca, acessibilidade acima de tudo | Efeito que atrapalha leitura |

**Modo da página** (pelo que o visitante precisa conseguir):
- **Persuadir** (landing, serviços, preço): oferta clara na primeira tela, ação visível, prova única.
- **Experiência** (portfólio, campanha, vitrine): o trabalho aparece desde o início; a interface some.
- **Operar** (painel, app, sistema): padrões conhecidos e leitura rápida valem mais que expressão.
- **Ler** (artigo, documentação, cardápio longo): estrutura e tipografia de leitura.

**Cena de uso** decide claro ou escuro: de dia, na rua, lendo muito → claro. À noite, mídia, imersão → pode ser escuro.

## 3. Grave `PRODUCT.md`

```markdown
# <Projeto>
- Público principal: ... (situação: ...)
- Ação única: ...
- A uma ideia: ...
- Por que ele e não o concorrente: ...
- Tipo de negócio: ...   Modo: ...   Cena: ... (claro/escuro)
- Tom (imagem): ...
- Material real: ... | Pendências: [A PREENCHER] ...
- Compromissos de marca (o que nunca muda): ...
- Restrições (prazo, tecnologia, hospedagem, acessibilidade, idioma): ...
```

**Portão:** mostre o resumo em 6 linhas e peça confirmação. Depois, crie ou atualize `design/perfil.md` (modelo em `diretor-de-design/perfil-modelo.md`).
