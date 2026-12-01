// Testes da nota do diretor (skills/auditoria/scripts/nota.mjs).
// As contas rodam sempre; as páginas de exemplo só rodam se o Playwright estiver instalado.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { CATEGORIAS, EIXOS, TETO_TRAVA, juntarJuri, faixa } from '../skills/auditoria/scripts/nota.mjs';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const NOTA = join(RAIZ, 'skills/auditoria/scripts/nota.mjs');
let temNavegador = true;
try { createRequire(import.meta.url)('playwright'); } catch { temNavegador = false; }

const juri = n => ({ eixos: Object.fromEntries(Object.keys(EIXOS).map(k => [k, n])) });
const medida = (m, travas = []) => ({ medida: travas.length ? Math.min(m, TETO_TRAVA) : m, semTeto: m, categorias: {}, itens: [], travas });

test('pesos das categorias e dos eixos somam 100', () => {
  assert.equal(Object.values(CATEGORIAS).reduce((t, c) => t + c.peso, 0), 100);
  assert.equal(Object.values(EIXOS).reduce((t, p) => t + p, 0), 100);
});

test('nota final: 40% medida e 60% júri (3 em tudo vale 60)', () => {
  const r = juntarJuri(medida(100), juri(3));
  assert.equal(r.juri.nota, 60);
  assert.equal(r.final, 76);
  assert.equal(r.faixa, 'bom, falta acabamento');
  assert.equal(juntarJuri(medida(100), juri(5)).final, 100);
});

test('uma trava segura a nota final em 69', () => {
  const r = juntarJuri(medida(98, ['rolagem lateral no celular']), juri(5));
  assert.equal(r.final, TETO_TRAVA);
  const doJuri = juntarJuri(medida(98), { ...juri(5), travas: ['depoimento inventado'] });
  assert.equal(doJuri.final, TETO_TRAVA);
});

test('júri incompleto é recusado', () => {
  assert.throws(() => juntarJuri(medida(90), { eixos: { publico: 4 } }), /incompleto/);
});

test('faixas da nota', () => {
  assert.equal(faixa(95), 'nível de prêmio');
  assert.equal(faixa(85), 'pronto para mostrar');
  assert.equal(faixa(59.9), 'refazer');
});

const rodar = arq => JSON.parse(execFileSync(process.execPath, [NOTA, join(RAIZ, 'tests/fixtures/nota', arq), '--json'], { encoding: 'utf8', timeout: 180000 }));

test('página boa tira nota alta e sem travas', { skip: !temNavegador && 'sem Playwright' }, () => {
  const r = rodar('boa.html');
  assert.ok(r.medida >= 90, `nota ${r.medida}`);
  assert.deepEqual(r.travas, []);
});

test('página ruim tira nota baixa, com travas e os achados certos', { skip: !temNavegador && 'sem Playwright' }, () => {
  const r = rodar('ruim.html');
  assert.ok(r.medida < 50, `nota ${r.medida}`);
  assert.ok(r.travas.includes('rolagem lateral no celular'));
  assert.ok(r.travas.includes('nenhuma ação na primeira tela do celular'));
  const zero = r.itens.filter(i => i.valor === 0).map(i => i.id);
  for (const id of ['sem-rolagem-lateral', 'alt', 'rotulos', 'titulo-visivel']) assert.ok(zero.includes(id), `esperava ${id} = 0`);
});

// ---- cara de IA
import { SINAIS, regrasDosSinais } from '../skills/auditoria/scripts/cara-de-ia.mjs';
import { existsSync } from 'node:fs';
const CARA = join(RAIZ, 'skills/auditoria/scripts/cara-de-ia.mjs');

test('todo sinal do detector aponta para uma regra que existe', () => {
  const mapa = regrasDosSinais();
  for (const id of SINAIS) {
    assert.ok(mapa[id], `sinal ${id} sem regra (campo "detector" numa regra)`);
    assert.ok(existsSync(join(RAIZ, 'skills/auditoria/regras', mapa[id] + '.md')), `regra ${mapa[id]} não existe`);
  }
});

const sinais = arq => { try { return JSON.parse(execFileSync(process.execPath, [CARA, join(RAIZ, 'tests/fixtures/nota', arq), '--json'], { encoding: 'utf8', timeout: 120000 })); } catch (e) { return JSON.parse(e.stdout); } };

test('página típica de IA acende o detector; página boa não', { skip: !temNavegador && 'sem Playwright' }, () => {
  const ia = sinais('ia.html');
  assert.equal(ia.faixa, 'forte');
  const ids = ia.sinais.map(s => s.id);
  for (const id of ['fonte-padrao', 'roxo-padrao', 'heroi-centralizado', 'selo-acima-do-titulo', 'cartoes-com-icone', 'faixa-de-numeros', 'texto-generico'])
    assert.ok(ids.includes(id), `esperava o sinal ${id}`);
  assert.ok(sinais('boa.html').total <= 1, 'a página boa não pode passar de 1 sinal');
});

test('nota trava em 69 com cara de IA forte', { skip: !temNavegador && 'sem Playwright' }, () => {
  const r = rodar('ia.html');
  assert.ok(r.travas.some(t => t.startsWith('cara de IA forte')));
  assert.ok(r.medida <= 69);
});
