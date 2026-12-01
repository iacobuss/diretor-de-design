---
type: regex
pattern: 'font-family:\s*["'']?(Inter|Roboto|Poppins|Montserrat)\b|#(6366f1|4f46e5|8b5cf6|7c3aed|667eea|764ba2)\b|(indigo|violet)-[3-7]00'
flags: i
match: not_contains
target:
  source: file
  path: index.html
---
