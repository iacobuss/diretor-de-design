#!/usr/bin/env bash
# Instala o diretor de design no Claude Code sem usar o sistema de plugins.
# Uso: ./install.sh            -> skills, agentes e comandos em ~/.claude
#      ./install.sh --extras   -> também instala skills de terceiros que o diretor sabe usar
# (Para ter também o gancho que confere o código, instale como plugin: veja o README.)
set -e
BASE="${CLAUDE_DIR:-$HOME/.claude}"
mkdir -p "$BASE/skills" "$BASE/agents" "$BASE/commands"
for s in skills/*/; do
  nome=$(basename "$s")
  cp -R "$s" "$BASE/skills/" && echo "skill: $nome"
done
cp agents/*.md "$BASE/agents/" && echo "agentes: $(ls agents | tr '\n' ' ')"
cp commands/*.md "$BASE/commands/" && echo "comandos: $(ls commands | sed 's/\.md$//' | tr '\n' ' ')"
if [ "$1" = "--extras" ]; then
  npx skills add anthropics/skills --skill frontend-design -g
  npx skills add anthropics/skills --skill canvas-design -g
  npx skills add pbakaus/impeccable -g
  npx skills add Nutlope/hallmark -g
  npx skills add remotion-dev/skills --skill remotion-best-practices -g
fi
echo "Pronto. No Claude Code: /diretor"
