# Avaliações

`casos.json` tem 10 pedidos que testam se o diretor age como diretor: começa pelo público, discute antes de seguir
uma linha, não inventa, apresenta direções completas, testa o logo, planeja posts com estratégia, ajuda a vender,
critica com régua e conversa sem burocracia.

## Como rodar

1. Instale o plugin numa pasta vazia (ou num projeto de teste).
2. Para cada caso, abra uma sessão nova e mande o `pedido`.
3. Marque cada item de `espera` como sim ou não. Anote a resposta em `resultados/<data>.md`.
4. Compare com a rodada anterior. Uma versão nova só sai se nenhum caso piorar.

Com o Claude Code em modo não interativo dá para automatizar a coleta das respostas:

```bash
claude -p "$(jq -r '.casos[0].pedido' evals/casos.json)" > evals/resultados/c1.txt
```

O julgamento continua humano (ou de um agente juiz com os itens de `espera` como rubrica): o que se mede aqui é
comportamento, não texto exato.
