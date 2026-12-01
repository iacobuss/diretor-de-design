# Piso (o que nenhuma página entrega sem)

Regras verificáveis. Se uma for quebrada de propósito, o motivo vai para o `DESIGN.md`.

## Técnico
1. Cores, fontes, espaços, raios e tempos em variáveis no `:root`.
2. `overflow-x: clip` no corpo; **nenhuma rolagem lateral** em 360, 390 e 1440 px.
3. Grades de imagem com `minmax(0,1fr)`; imagem nunca estoura o contêiner.
4. Sem `transition: all`; animar só `transform`, `opacity`, `filter`, `clip-path` (nunca width, height, top, left).
5. `:focus-visible` em todo interativo, com contraste.
6. `prefers-reduced-motion`: a página fica **completa**, só sem o movimento.
7. Conteúdo visível sem JavaScript (o JS melhora, não revela).
8. Alvos de toque ≥ 44 px; nada depende de passar o mouse no celular.
9. Imagens com `width`/`height`, `alt` útil (ou vazio se decorativa), formatos modernos.
10. HTML semântico: um `h1`, títulos em ordem, `nav`, `main`, `footer`, botões são `<button>`, links são `<a>`.
11. Desempenho: LCP < 2,5 s no 4G, CLS < 0,1, INP < 200 ms. Fontes: no máximo 2 famílias e 4 arquivos.
12. Sem erro no console; sem imagem quebrada; `lang` no `<html>`; título e descrição da página.

## Ofício
13. Primeira tela: título, uma frase e a ação visíveis sem rolar, no celular e em 1280×800.
14. Cerca de 80 palavras por tela; medida de texto de 60–75 caracteres.
15. Nada inventado: métrica, cliente, logo, depoimento ou prêmio só se for real.
16. Uma assinatura; nenhum tique de IA sem motivo.
17. Estados completos (passar, foco, ativo, carregando, erro, vazio, sucesso).
18. Superfícies do navegador cuidadas (`::selection`, `theme-color`, favicon, og:image).
19. Textos na língua do público, sem jargão de designer; botões dizem o que acontece ("Chamar no WhatsApp", não "Saiba mais").
20. O rodapé tem caráter (é o fim da história, não um depósito de links).
