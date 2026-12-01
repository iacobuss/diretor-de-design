# Avaliações

Dez casos testam se o diretor age como diretor: começa pelo público, faz no máximo 3 perguntas, discute o gosto que
pode falhar com o público, não inventa, entrega direções com argumentos, testa o logo, planeja posts com pilares,
ajuda a vender, critica com régua e conversa sem burocracia.

O formato é o oficial do `claude plugin eval` (Claude Code 2.1.269 ou mais novo):

```
evals/<caso>/prompt.md         o pedido, com max_turns e ferramentas no cabeçalho
evals/<caso>/graders/*.md      um juiz por critério (llm, regex ou tool_used)
evals/<caso>/case.yaml         só quando precisa preparar arquivos (scaffold_script)
```

## Como rodar

```bash
claude plugin eval . --runs 2 -j 8 --scaffold          # todos os casos, com e sem o plugin
claude plugin eval . --tag smoke --runs 1               # três casos rápidos
claude plugin eval . --case posts --ablation none       # um caso, só com o plugin
```

Cada caso roda numa sessão nova e isolada (sem as skills e a memória da sua conta) com o plugin e sem ele, e o
relatório mostra a diferença (Δ). O juiz `skill-acionada` só indica se uma skill do diretor entrou; não conta na
nota quando há comparação. `--scaffold` roda o `preparar.sh` do caso `direcoes`, que cria um `design/PRODUCT.md`.
Os resultados ficam em `evals/results/` (fora do Git); o resumo de cada rodada vai para `resultados/<data>.md`.

Uma mudança de texto em skill só entra se nenhum caso piorar.
