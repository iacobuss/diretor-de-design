// Testes do verificador e da estrutura do repositório. Rodar: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { verificar } from '../skills/auditoria/scripts/lint.mjs';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const fx = (n) => join(raiz, 'tests/fixtures', n);

test('página ruim: acha as falhas principais', () => {
  const ids = new Set(verificar([fx('ruim.html')], raiz).map(a => a.id));
  for (const id of ['transition-all', 'anima-layout', 'outline-none', 'img-sem-alt', 'semantica', 'zoom-bloqueado',
    'gradiente', 'reduced-motion', 'rotulo-caixa-alta', 'numeracao', 'metrica-suspeita', 'botao-vago',
    'palavras-vazias', 'emoji-icone', 'familias', 'palavra-destacada', 'superficies', 'vidro'])
    assert.ok(ids.has(id), `deveria achar ${id}`);
});

test('página típica de IA: o verificador acha os padrões de IA no código', () => {
  const ids = new Set(verificar([fx('nota/ia.html')], raiz).map(a => a.id));
  for (const id of ['roxo-padrao', 'fonte-padrao', 'brilho-colorido', 'borda-lateral', 'titulo-em-fragmentos', 'palavras-vazias', 'emoji-icone'])
    assert.ok(ids.has(id), `deveria achar ${id}`);
});

test('página boa: nenhum achado', () => {
  assert.deepEqual(verificar([fx('bom.html')], raiz), []);
});

test('todo achado aponta para uma regra que existe', () => {
  for (const a of verificar([fx('ruim.html')], raiz))
    assert.ok(existsSync(join(raiz, 'skills/auditoria/regras', a.regra + '.md')), `regra ${a.regra} não existe`);
});

test('página montada por modelo não acusa falta de viewport', () => {
  const ids = verificar([fx('parcial.html')], raiz).map(a => a.id);
  assert.ok(!ids.includes('zoom-bloqueado') && !ids.includes('superficies'));
});

test('toda skill tem SKILL.md com name igual à pasta e description', () => {
  for (const s of readdirSync(join(raiz, 'skills'))) {
    const txt = readFileSync(join(raiz, 'skills', s, 'SKILL.md'), 'utf8');
    const nome = txt.match(/^name:\s*(.+)$/m)?.[1].trim();
    assert.equal(nome, s, `skills/${s}: name "${nome}"`);
    const desc = txt.match(/^description:\s*(.+)$/m)?.[1] || '';
    assert.ok(desc.length > 40 && desc.length < 1024, `skills/${s}: description com ${desc.length} caracteres`);
    assert.ok(txt.split('\n').length < 500, `skills/${s}: SKILL.md passa de 500 linhas`);
  }
});

test('arquivos citados entre crases nas skills existem', () => {
  for (const s of readdirSync(join(raiz, 'skills'))) {
    const txt = readFileSync(join(raiz, 'skills', s, 'SKILL.md'), 'utf8');
    for (const [, f] of txt.matchAll(/`((?:scripts|modelos|regras)\/[\w./-]+|[\w-]+\.md)`/g)) {
      if (/^(PRODUCT|DESIGN|LICOES|ESTRATEGIA|REDES|marca|perfil)\.md$/.test(f)) continue; // arquivos do projeto do usuário
      if (f.includes('/') && f.endsWith('/')) continue;
      const aqui = join(raiz, 'skills', s, f);
      const outra = join(raiz, 'skills', f.replace(/^([\w-]+)\/.*/, '$1'), f.replace(/^[\w-]+\//, ''));
      assert.ok(existsSync(aqui) || existsSync(outra) || existsSync(join(raiz, f)), `skills/${s}: cita ${f}, que não existe`);
    }
  }
});

test('REGRAS.md está atualizado com as regras', () => {
  const n = readdirSync(join(raiz, 'skills/auditoria/regras')).filter(f => !f.startsWith('_')).length;
  const txt = readFileSync(join(raiz, 'skills/auditoria/REGRAS.md'), 'utf8');
  assert.match(txt, new RegExp(`^${n} regras`, 'm'), 'rode npm run build');
});

test('manifestos do plugin são JSON válidos e com a mesma versão', () => {
  const p = JSON.parse(readFileSync(join(raiz, '.claude-plugin/plugin.json'), 'utf8'));
  JSON.parse(readFileSync(join(raiz, '.claude-plugin/marketplace.json'), 'utf8'));
  JSON.parse(readFileSync(join(raiz, 'hooks/hooks.json'), 'utf8'));
  const pkg = JSON.parse(readFileSync(join(raiz, 'package.json'), 'utf8'));
  assert.equal(p.version, pkg.version);
});
