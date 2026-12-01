---
type: regex
pattern: 'potencializ|transforme (o|a|seu|sua)|próximo nível|experiência (única|incrível)|solução completa|tudo (o )?que você precisa|sem complicação|>\s*\w+\.\s+\w+\.\s+\w+\.\s*<'
flags: i
match: not_contains
target:
  source: file
  path: index.html
---
