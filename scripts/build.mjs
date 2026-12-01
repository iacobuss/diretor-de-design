#!/usr/bin/env node
// Junta as regras (skills/auditoria/regras/*.md) num documento só, REGRAS.md, na ordem das seções.
// Rodar depois de criar ou mudar uma regra: npm run build
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const pasta = join(raiz, 'skills/auditoria/regras');
const versao = JSON.parse(readFileSync(join(raiz, '.claude-plugin/plugin.json'), 'utf8')).version;

// lê as seções: "## 1. Título (prefixo)" + impacto + descrição
const secoesTxt = readFileSync(join(pasta, '_secoes.md'), 'utf8');
const secoes = [...secoesTxt.matchAll(/## (\d+)\. (.+?) \((\w+)\)\s+\*\*Impacto:\*\* (.+?)\s+\*\*Descrição:\*\* (.+)/g)]
  .map(m => ({ n: +m[1], titulo: m[2], prefixo: m[3], impacto: m[4].trim(), descricao: m[5].trim() }));

export function lerRegra(arquivo) {
  const txt = readFileSync(join(pasta, arquivo), 'utf8');
  const fm = txt.match(/^---\n([\s\S]*?)\n---\n/);
  if (!fm) throw new Error(`${arquivo}: sem frontmatter`);
  const meta = Object.fromEntries(fm[1].split('\n').map(l => l.split(/:\s(.*)/s).slice(0, 2)));
  return { id: arquivo.replace(/\.md$/, ''), meta, corpo: txt.slice(fm[0].length).trim() };
}

const regras = readdirSync(pasta).filter(f => f.endsWith('.md') && !f.startsWith('_')).sort().map(lerRegra);

let saida = `# Regras do diretor de design (v${versao})

> Gerado por \`npm run build\` a partir de \`regras/\`. Não edite à mão: edite a regra e rode o build.

${regras.length} regras em ${secoes.length} grupos, por impacto. As marcadas com **[lint]** são conferidas
automaticamente por \`scripts/lint.mjs\`; as marcadas com **[detector]**, pelo detector de cara de IA no navegador
(\`scripts/cara-de-ia.mjs\`, também dentro de \`scripts/nota.mjs\`); as outras pedem olho (crítica, teste com o público, navegador).

## Índice

| # | Grupo | Impacto | Regras |
|---|---|---|---|
`;
for (const s of secoes) {
  const do_grupo = regras.filter(r => r.id.startsWith(s.prefixo + '-'));
  saida += `| ${s.n} | ${s.titulo} | ${s.impacto} | ${do_grupo.map(r => '`' + r.id + '`').join(', ')} |\n`;
}
for (const s of secoes) {
  saida += `\n---\n\n# ${s.n}. ${s.titulo}\n\n**Impacto:** ${s.impacto}. ${s.descricao}\n`;
  for (const r of regras.filter(r => r.id.startsWith(s.prefixo + '-'))) {
    const corpo = r.corpo.replace(/^## (.+)$/m, (_, t) => `## \`${r.id}\` ${t}${r.meta.lint ? ' [lint]' : ''}${r.meta.detector ? ' [detector]' : ''}`);
    saida += `\n${corpo}\n`;
  }
}
const orfas = regras.filter(r => !secoes.some(s => r.id.startsWith(s.prefixo + '-')));
if (orfas.length) { console.error('Regras sem seção:', orfas.map(r => r.id).join(', ')); process.exit(1); }

writeFileSync(join(raiz, 'skills/auditoria/REGRAS.md'), saida);
console.log(`REGRAS.md: ${regras.length} regras, ${secoes.length} grupos.`);
