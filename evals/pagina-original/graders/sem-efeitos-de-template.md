---
type: regex
pattern: 'backdrop-filter|background-clip:\s*text|box-shadow:[^;]*\d{2}px[^;]*rgba\((?!0,\s*0,\s*0)'
flags: i
match: not_contains
target:
  source: file
  path: index.html
---
