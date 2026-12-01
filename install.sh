#!/usr/bin/env bash
# Instala o diretor de design e as skills que ele usa (rodar no computador do Tiago).
set -e
npx skills add ./ -g                                   # este diretor
npx skills add anthropics/skills --skill frontend-design -g
npx skills add anthropics/skills --skill canvas-design -g
npx skills add Leonxlnx/taste-skill -g                  # design-taste-frontend
# brandkit: está em aiskillstore/marketplace (skills/leonxlnx/brandkit); copiar a pasta para ~/.claude/skills/
npx skills add pbakaus/impeccable -g                    # animate, critique, polish, quieter, bolder
npx skills add remotion-dev/skills --skill remotion-best-practices -g
npx skills add Nutlope/hallmark -g
npx skills add https://github.com/lemonface0309/charles-skills --skill charles-ux-animation -g
npx skills add nextlevelbuilder/ui-ux-pro-max-skill -g
