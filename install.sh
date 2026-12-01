#!/usr/bin/env bash
# Instala as skills do diretor de design no Claude Code (global: ~/.claude/skills).
# Uso: ./install.sh            -> instala as 9 skills deste repositório
#      ./install.sh --extras   -> também instala skills de terceiros que o diretor sabe usar
set -e
DEST="${CLAUDE_SKILLS_DIR:-$HOME/.claude/skills}"
mkdir -p "$DEST"
for s in skills/*/; do
  nome=$(basename "$s"); rm -rf "$DEST/$nome"; cp -R "$s" "$DEST/$nome"; echo "instalada: $nome"
done
if [ "$1" = "--extras" ]; then
  npx skills add anthropics/skills --skill frontend-design -g
  npx skills add anthropics/skills --skill canvas-design -g
  npx skills add pbakaus/impeccable -g
  npx skills add Nutlope/hallmark -g
  npx skills add remotion-dev/skills --skill remotion-best-practices -g
  npx skills add nextlevelbuilder/ui-ux-pro-max-skill -g
fi
echo "Pronto. Abra o Claude Code e peça: 'diretor, quero criar a marca de ...'"
